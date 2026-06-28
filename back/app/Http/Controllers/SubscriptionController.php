<?php

namespace App\Http\Controllers;

use App\Models\Plan;
use App\Models\Subscription;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use App\Models\Video;
use App\Models\Purchase;
use App\Models\CourseFile;
class SubscriptionController extends Controller
{
    public function renew(Request $request)
{
    $user = $request->user();
    $activeSub = $user->subscriptions()->where('status', 'active')->first();

    if (!$activeSub) {
        return response()->json(['message' => 'لا يوجد اشتراك نشط لتجديده'], 404);
    }

    // المنطق: نقوم بتمديد تاريخ الانتهاء الحالي
    $newExpiresAt = \Carbon\Carbon::parse($activeSub->expires_at)
                     ->addDays($activeSub->plan->duration_in_days);

    $activeSub->update([
        'expires_at' => $newExpiresAt,
        'downloads_used' => 0, // تصفير الرصيد للاشتراك الجديد
        'views_used' => 0,
    ]);

    return response()->json(['message' => 'تم تجديد الاشتراك بنجاح']);
}
public function index()
{
    // جلب الاشتراكات مع بيانات المستخدم والباقة
    return Subscription::with(['user', 'plan'])->orderBy('created_at', 'desc')->get();
}

public function checkout(Request $request)
{
    $request->validate([
        'type' => 'required|in:plan,video,file,course',
        'id' => 'required|integer'
    ]);

    $user = auth()->user();
    $amount = 0;
    $description = '';

    // توليد رقم عملية فريد فرعي (Unique Transaction ID) للحسابات
    $transactionId = 'TXN_' . time() . '_' . Str::upper(Str::random(6));

    // 1. تحديد السعر والنوع
    if ($request->type === 'plan') {
        $plan = Plan::findOrFail($request->id);
        $amount = $plan->price;
        $description = 'اشتراك باقة: ' . $plan->name;

        $record = Subscription::create([
            'user_id' => $user->id,
            'plan_id' => $plan->id,
            'status' => 'pending',
            'transaction_id' => $transactionId, // حفظ رقم العملية للتأكيد لاحقاً
        ]);
    } else {
        $mapping = [
            'video'  => \App\Models\Video::class,
            'course' => \App\Models\Course::class,
            'file'   => \App\Models\CourseFile::class,
        ];

        $modelClass = $mapping[$request->type] ?? null;
        if (!$modelClass) {
            return response()->json(['message' => 'نوع غير معروف'], 400);
        }

        $item = $modelClass::findOrFail($request->id);
        $amount = $item->price;
        $description = 'شراء ' . $request->type . ': ' . $item->title;

        $record = Purchase::create([
            'user_id' => $user->id,
            'purchasable_type' => $modelClass,
            'purchasable_id' => $item->id,
            'price' => $amount,
            'status' => 'pending',
            'transaction_id' => $transactionId, // حفظ رقم العملية
        ]);
    }

    try {
        // 2. إرسال الطلب إلى شام كاش مع رقم العملية الفريد
        $response = Http::post('https://api.chamcash.com/v1/payments/create', [
            'merchant_id' => env('CHAM_CASH_MERCHANT_ID'),
            'secret_key'  => env('CHAM_CASH_SECRET_KEY'),
            'amount'      => $amount,
            'order_id'    => $transactionId, // نرسل رقم العملية الفريد كمعرف للطلب
            'currency'    => 'SYP',
            'callback_url'=> route('payment.callback'),
            'description' => $description,
        ]);

        if ($response->successful() && $response->json('success')) {
            return response()->json([
                'success' => true,
                'payment_url' => $response->json('data.payment_url')
            ]);
        }
        return response()->json(['message' => 'فشل في الاتصال ببوابة الدفع'], 500);

    } catch (\Exception $e) {
        return response()->json(['message' => 'خطأ تقني', 'error' => $e->getMessage()], 500);
    }
}

public function callback(Request $request)
{
    // استقبال رقم العملية المرسل من شام كاش (الذي هو الـ order_id الذي أرسلناه لهم)
    $transactionId = $request->input('order_id');
    $status = $request->input('status');
    $paymentChannel = $request->input('payment_method'); // الحساب المالي المستخدم (سيريتل كاش مثلاً - حسب توثيق شام كاش)

    // الخطوة الأمنية المحاسبية: طلب التحقق والتأكيد من بوابة الدفع مباشرة
    $verifyResponse = Http::post('https://api.chamcash.com/v1/payments/verify', [
        'merchant_id' => env('CHAM_CASH_MERCHANT_ID'),
        'secret_key'  => env('CHAM_CASH_SECRET_KEY'),
        'order_id'    => $transactionId,
    ]);

    // إذا فشل التأكيد السيرفري، نرفض العملية فوراً لحماية الحسابات من التلاعب
    if (!$verifyResponse->successful() || $verifyResponse->json('status') !== 'success') {
         Log::warning("محاولة تلاعب بالدفع لرقم العملية: " . $transactionId);
         return redirect(env('FRONTEND_URL') . '/payment-failed');
    }

    if ($status === 'success') {
        // البحث عن العملية في جدول الاشتراكات بناءً على رقم العملية الفريد
        $subscription = Subscription::where('transaction_id', $transactionId)->first();

        if ($subscription) {
            $subscription->update([
                'status' => 'active',
                'starts_at' => now(),
                'expires_at' => now()->addDays($subscription->plan->duration_in_days),
                'payment_channel' => $paymentChannel, // توثيق الحساب/الطريقة
                'confirmed_at' => now(), // تأكيد العملية وقتياً
            ]);
                    // داخل دالة callback عند النجاح:
        return redirect(env('FRONTEND_URL') . '/payment-success?transaction_id=' . $transactionId);

// عند الفشل:
        }

        // إذا لم يكن اشتراكاً، نبحث عنه في جدول المشتريات (فيديوهات/ملفات/دورات)
        $purchase = Purchase::where('transaction_id', $transactionId)->first();
        if ($purchase) {
            $purchase->update([
                'status' => 'completed',
                'payment_channel' => $paymentChannel, // توثيق الحساب/الطريقة
                'confirmed_at' => now(), // تأكيد العملية وقتياً
         ]);
        return redirect(env('FRONTEND_URL') . '/payment-failed?transaction_id=' . $transactionId);

        }
    }

    return redirect(env('FRONTEND_URL') . '/payment-failed');
}
// Route: Route::get('/api/payment/status/{transaction_id}', [SubscriptionController::class, 'getPaymentStatus']);

public function getPaymentStatus($transactionId)
{
    // البحث في الاشتراكات
    $subscription = Subscription::with('plan')->where('transaction_id', $transactionId)->first();
    if ($subscription) {
        return response()->json([
            'success' => true,
            'status' => $subscription->status, // active, pending, expired
            'type' => 'plan',
            'details' => [
                'name' => $subscription->plan->name,
                'amount' => $subscription->plan->price,
                'confirmed_at' => $subscription->confirmed_at,
                'channel' => $subscription->payment_channel
            ]
        ]);
    }

    // البحث في المشتريات الفردية
    $purchase = Purchase::where('transaction_id', $transactionId)->first();
    if ($purchase) {
        // جلب اسم المادة المشتراة ديناميكياً (فيديو أو ملف)
        $itemName = $purchase->purchasable ? $purchase->purchasable->title : 'مادة تعليمية';

        return response()->json([
            'success' => true,
            'status' => $purchase->status, // completed, pending
            'type' => 'item',
            'details' => [
                'name' => $itemName,
                'amount' => $purchase->price,
                'confirmed_at' => $purchase->confirmed_at,
                'channel' => $purchase->payment_channel
            ]
        ]);
    }

    return response()->json(['success' => false, 'message' => 'العملية غير موجودة'], 404);
}
    // 3. فحص حالة الاشتراك الحالي للطالب (الدالة الجديدة)
        public function currentSubscription(Request $request)
    {
        $user = $request->user();

        // جلب أحدث اشتراك نشط لم ينتهِ تاريخه بعد مع بيانات الباقة
        $subscription = $user->subscriptions()
            ->with('plan')
            ->where('status', 'active')
            ->where('expires_at', '>', now())
            ->latest()
            ->first();

        // إذا كان الطالب يملك اشتراكاً فعالاً
        if ($subscription) {
            $plan = $subscription->plan;

            // 1. حساب رصيد التحميلات المتبقي
            // إذا كانت الحصة null تعني لامحدود، وإلا نطرح المستهلك من الإجمالي (مع التأكد ألا يقل عن 0)
            $remainingDownloads = is_null($plan->downloads_quota)
                ? 'unlimited'
                : max(0, $plan->downloads_quota - $subscription->downloads_used);

            // 2. حساب رصيد المشاهدات المتبقي
            $remainingViews = is_null($plan->views_quota)
                ? 'unlimited'
                : max(0, $plan->views_quota - $subscription->views_used);

            return response()->json([
                'has_active_subscription' => true,
                'subscription' => $subscription,
                // الـ stats الجديدة المجهزة خصيصاً للـ Frontend
                'quota_stats' => [
                    'downloads' => [
                        'total'     => $plan->downloads_quota, // إجمالي المسموح (أو null)
                        'used'      => $subscription->downloads_used, // المستهلك
                        'remaining' => $remainingDownloads, // المتبقي (رقم أو 'unlimited')
                    ],
                    'views' => [
                        'total'     => $plan->views_quota,
                        'used'      => $subscription->views_used,
                        'remaining' => $remainingViews,
                    ]
                ]
            ]);
        }

        // إذا لم يكن يملك اشتراكاً، أو اشتراكه منتهي
        return response()->json([
            'has_active_subscription' => false,
            'subscription' => null,
            'quota_stats' => null
        ]);
    }
}
