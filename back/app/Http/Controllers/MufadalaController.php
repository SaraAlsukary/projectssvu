<?php

namespace App\Http\Controllers;

use App\Models\Mufadala;
use App\Models\Setting;
use Illuminate\Http\Request;
use App\Models\Application;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
class MufadalaController extends Controller
{
        public function mystatus(Request $request)
    {
        $user = $request->user();

        // جلب الطلب المرتبط بهذا المستخدم
        $application = clone $user->application; // نجلب العلاقة مباشرة

        // إرجاع استجابة واضحة لتسهيل قراءتها في React
        return response()->json([
            'application' => $application // سيكون null إذا لم يقدم طلب، أو سيحتوي على بيانات الطلب
        ]);
    }
// جلب كل طلبات المفاضلة (لوحة تحكم الإدارة)
   public function index(Request $request)
    {
        try {
            // 1. نبدأ الاستعلام ونستخدم with('user') لجلب بيانات المستخدم المرتبط
            $query = \App\Models\Application::with('user');

            // 2. نتحقق من وجود فلتر الحالة، وإذا لم يكن 'all' نقوم بتطبيقه
            if ($request->has('status') && $request->status !== 'all') {
                $query->where('status', $request->status);
            }

            // (اختياري) يمكنك أيضاً إضافة فلتر التخصص إذا أردت تفعيله لاحقاً
            if ($request->has('program_name') && $request->program_name !== 'all') {
                $query->where('program_name', $request->program_name);
            }

            // 3. ننفذ الاستعلام مع التقسيم (Pagination)
            $applications = $query->paginate(15);

            return response()->json([
                'success' => true,
                'data' => $applications
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في السيرفر',
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine()
            ], 500);
        }
    }
// التحقق من حالة المفاضلة (تُستدعى في الواجهة الأمامية قبل عرض الفورم)
    public function status()
    {
        $setting = Setting::where('key', 'mufadala_is_open')->first();
        $isOpen = $setting ? filter_var($setting->value, FILTER_VALIDATE_BOOLEAN) : false;

        return response()->json(['is_open' => $isOpen]);
    }

    // تغيير حالة المفاضلة من لوحة تحكم الإدمن
    public function toggleStatus(Request $request)
    {
        // يجب إضافة Middleware للتحقق من صلاحيات الأدمن هنا
        $setting = Setting::firstOrCreate(
            ['key' => 'mufadala_is_open'],
            ['value' => '0'] // القيمة الافتراضية إذا لم تكن موجودة
        );

        // جلب القيمة الحالية كقيمة منطقية (Boolean)
        $currentStatus = filter_var($setting->value, FILTER_VALIDATE_BOOLEAN);

        // عكس القيمة (إذا كانت 1 تصبح 0، وإذا كانت 0 تصبح 1)
        $setting->value = $currentStatus ? '0' : '1';
        $setting->save();

        return response()->json([
            'message' => 'تم تحديث حالة المفاضلة بنجاح',
            'is_open' => filter_var($setting->value, FILTER_VALIDATE_BOOLEAN)
        ]);
    }
        public function store(Request $request)
        {
            // 1. التحقق من أن الطالب لم يقدم طلباً مسبقاً
            if (Application::where('user_id', $request->user()->id)->exists()) {
                return response()->json([
                    'success' => false,
                    'message' => 'لقد قمت بتقديم طلب مفاضلة مسبقاً.'
                ], 400);
            }

            // 2. التحقق من صحة البيانات مع رفع حجم الملفات والسماح بالـ PDF للهوية
            $request->validate([
                'program_name' => 'required|string|max:255',
                'high_school_score' => 'required|numeric|min:50|max:240',
                'high_school_branch' => 'required|string|in:علمي,أدبي,مهني',
                'id_photo' => 'required|mimes:jpeg,png,jpg,pdf|max:5120', // تم التعديل هنا لـ 5MB وقبول PDF
                'personal_photo' => 'required|image|mimes:jpeg,png,jpg|max:5120', // تم رفع الحجم لـ 5MB
                'certificate_photo' => 'required|mimes:jpeg,png,jpg,pdf|max:5120', // تم رفع الحجم لـ 5MB
            ]);

            // 3. تخزين الملفات وإرجاع مساراتها
            $idPath = $request->file('id_photo')->store('applications/ids', 'public');
            $personalPath = $request->file('personal_photo')->store('applications/personal', 'public');
            $certPath = $request->file('certificate_photo')->store('applications/certificates', 'public');

            // 4. إنشاء الطلب
            $application = Application::create([
                'user_id' => $request->user()->id,
                'program_name' => $request->program_name,
                'high_school_score' => $request->high_school_score,
                'high_school_branch' => $request->high_school_branch,
                'status' => 'pending',
                'id_photo' => $idPath,
                'personal_photo' => $personalPath,
                'certificate_photo' => $certPath,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'تم تقديم طلب المفاضلة مع المرفقات بنجاح!',
                'data' => $application
            ], 201);
        }
// ----------------------------------------------------
    // قبول طلب المفاضلة وإرسال إيميل
    // ----------------------------------------------------
    public function accept($id)
    {
        // جلب الطلب مع بيانات المستخدم (للحصول على الإيميل)
        $application = Application::with('user')->find($id);

        if (!$application) {
            return response()->json([
                'success' => false,
                'message' => 'طلب المفاضلة غير موجود'
            ], 404);
        }

        // تحديث الحالة
        $application->status = 'accepted';
        $application->save();

        // إرسال الإيميل للطالب
        if ($application->user && $application->user->email) {
            try {
                $userName = $application->user->name ?? 'طالبنا العزيز';
                $text = "مرحباً {$userName}،\n\nيسعدنا إخبارك بأنه تم قبول طلب المفاضلة الخاص بك بنجاح.\nنتمنى لك التوفيق في مسيرتك التعليمية.";

                Mail::raw($text, function ($message) use ($application) {
                    $message->to($application->user->email)
                            ->subject('نتيجة طلب المفاضلة - تم القبول 🎉');
                });
            } catch (\Exception $e) {
                // يمكنك تسجيل الخطأ هنا، ولكن لا نوقف العملية إذا فشل الإيميل
                \Log::error('فشل إرسال إيميل القبول: ' . $e->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'تم قبول طلب المفاضلة بنجاح وإرسال إشعار للطالب'
        ]);
    }

    // ----------------------------------------------------
    // رفض طلب المفاضلة وإرسال إيميل بالسبب
    // ----------------------------------------------------
    public function reject(Request $request, $id)
    {
        // التحقق من وجود سبب للرفض مُرسل من الواجهة
        $request->validate([
            'reason' => 'required|string|max:500'
        ]);

        $application = Application::with('user')->find($id);

        if (!$application) {
            return response()->json([
                'success' => false,
                'message' => 'طلب المفاضلة غير موجود'
            ], 404);
        }

        // تحديث الحالة
        $application->status = 'rejected';
        $application->save();

        // إرسال الإيميل للطالب
        if ($application->user && $application->user->email) {
            try {
                $userName = $application->user->name ?? 'طالبنا العزيز';
                $reason = $request->reason;
                $text = "مرحباً {$userName}،\n\nنأسف لإخبارك بأنه تم رفض طلب المفاضلة الخاص بك.\n\nسبب الرفض: {$reason}\n\nنتمنى لك التوفيق في فرص أخرى.";

                Mail::raw($text, function ($message) use ($application) {
                    $message->to($application->user->email)
                            ->subject('نتيجة طلب المفاضلة - نعتذر منك');
                });
            } catch (\Exception $e) {
                \Log::error('فشل إرسال إيميل الرفض: ' . $e->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'تم رفض طلب المفاضلة بنجاح وإرسال إشعار للطالب'
        ]);
    }
}
