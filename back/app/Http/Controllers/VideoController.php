<?php
namespace App\Http\Controllers;

use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
class VideoController extends Controller
{
   // جلب فيديوهات المعلم
    public function index()
    {
        $videos = Video::where('instructor_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'videos' => $videos,
            'stats' => [
                'total_videos' => $videos->count(),
                'total_views' => $videos->sum('views'),
            ]
        ]);
    }

    public function getInstructorVideos($instructorId)
    {
        $userId = auth('sanctum')->id();

        // تحسين الأداء: جلب جميع الفيديوهات المشتراة مسبقاً لهذا المستخدم باستعلام واحد (حل مشكلة N+1)
        $purchasedVideoIds = [];
        if ($userId) {
            $purchasedVideoIds = Purchase::where('user_id', $userId)
                ->where('purchasable_type', Video::class)
                ->where('status', 'completed')
                ->pluck('purchasable_id')
                ->toArray();
        }

        $videos = Video::where('instructor_id', $instructorId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($video) use ($userId, $purchasedVideoIds) {
                // إذا كان مجانياً، فهو غير مشترى بطبيعة الحال (أو يمكن تخطي الشراء)
                $video->is_purchased = $userId && !$video->is_free ? in_array($video->id, $purchasedVideoIds) : false;
                return $video;
            });

        return response()->json([
            'success' => true,
            'videos' => $videos,
            'stats' => [
                'total_videos' => $videos->count(),
                'total_views' => $videos->sum('views'),
            ]
        ]);
    }

    // رفع فيديو جديد
    public function store(Request $request)
    {
        if ($request->hasFile('video_file') && !$request->file('video_file')->isValid()) {
            return response()->json([
                'message' => 'PHP منع رفع الملف',
                'php_error_message' => $request->file('video_file')->getErrorMessage(),
                'php_error_code' => $request->file('video_file')->getError(),
            ], 422);
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'video_file' => 'required|mimes:mp4,mov,avi|max:102400',
            'duration' => 'nullable|string',
            'is_free' => 'boolean',
            'price' => 'nullable|numeric|min:0',
        ]);

        try {
            if ($request->hasFile('video_file')) {
                $file = $request->file('video_file');
                $fileName = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('uploads/videos', $fileName, 'public');

                $newVideo = Video::create([
                    'instructor_id' => auth()->id(),
                    'title' => $request->title,
                    'video_path' => $path,
                    'duration' => $request->duration,
                    'is_free' => $request->is_free ?? false,
                    'price' => ($request->is_free ?? false) ? null : $request->price,
                    'views' => 0,
                ]);

                return response()->json(['message' => 'تم رفع الفيديو بنجاح', 'video' => $newVideo], 201);
            }
        } catch (\Exception $e) {
            return response()->json(['message' => 'حدث خطأ تقني', 'error' => $e->getMessage()], 500);
        }
    }

    // مشاهدة الفيديو (للطالب) مع نظام الحماية وحصص الباقات
    public function watch($id)
    {
        $video = Video::findOrFail($id);
        $user = auth()->user();

        // 1. إذا لم يكن الفيديو مجانياً، نحتاج للتحقق من الصلاحيات
        if (!$video->is_free) {
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'يرجى تسجيل الدخول أولاً'], 401);
            }

            // 2. التحقق من الشراء الفردي
            $hasPurchased = Purchase::where('user_id', $user->id)
                ->where('purchasable_type', Video::class)
                ->where('purchasable_id', $video->id)
                ->where('status', 'completed')
                ->exists();

            // 3. إذا لم يشتره فردياً، نتحقق من الباقة
            if (!$hasPurchased) {
                $subscription = $user->subscriptions()
                    ->with('plan')
                    ->where('status', 'active')
                    ->where('expires_at', '>', now())
                    ->latest()
                    ->first();

                if (!$subscription) {
                    return response()->json(['success' => false, 'message' => 'هذا الفيديو مدفوع. يرجى الاشتراك أو شراء الفيديو.'], 403);
                }

                $plan = $subscription->plan;
                $userViewKey = 'user_' . $user->id . '_viewed_video_' . $id;

                // إذا لم يكن قد شاهده خلال 24 ساعة، نخصم من الرصيد
                if (!cache()->has($userViewKey)) {
                    // التحقق من أن الباقة ليست لامحدودة، وأن الرصيد لم ينتهِ
                    if ($plan->views_quota !== null && $subscription->views_used >= $plan->views_quota) {
                        return response()->json(['success' => false, 'message' => 'لقد استنفدت رصيد المشاهدات المتاح في باقتك.'], 403);
                    }

                    // خصم المشاهدة وتسجيلها في الكاش لمنع الخصم المزدوج
                    $subscription->increment('views_used');
                    cache()->put($userViewKey, true, now()->addHours(24));
                }
            }
        }

        // زيادة عدد مشاهدات الفيديو العامة (مرة واحدة لكل مستخدم/IP لتجنب التلاعب)
        $identifier = $user ? $user->id : request()->ip();
        $videoViewKeyGen = 'video_view_' . $id . '_by_' . $identifier;
        if (!cache()->has($videoViewKeyGen)) {
            $video->increment('views');
            cache()->put($videoViewKeyGen, true, now()->addHours(24));
        }

        // إنشاء رابط صالح لـ 3 ساعات يبدأ تدفق الفيديو (Streaming)
        $streamUrl = URL::temporarySignedRoute(
            'video.stream', now()->addHours(3), ['id' => $video->id]
        );

        return response()->json([
            'success' => true,
            'video_url' => $streamUrl
        ]);
    }

    public function stream(Request $request, $id)
    {
        if (!$request->hasValidSignature()) {
            abort(403, 'الرابط منتهي الصلاحية أو غير مصرح لك بالمشاهدة');
        }

        $video = Video::findOrFail($id);
        $path = storage_path('app/public/' . $video->video_path);

        return response()->file($path);
    }

    // تعديل بيانات الفيديو
  public function update(Request $request, $id)
    {
        $videoRecord = Video::where('instructor_id', auth()->id())->findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'video_file' => 'nullable|mimes:mp4,mov,avi|max:102400',
            'duration' => 'nullable|string',
            'is_free' => 'boolean',
            'price' => 'nullable|numeric',
        ]);

        try {
            $isFree = $request->boolean('is_free');

            $data = [
                'title' => $request->title,
                'duration' => $request->duration,
                'is_free' => $isFree,
                'price' => $isFree ? 0 : $request->price,
            ];

            if ($request->hasFile('video_file')) {
                if (Storage::disk('public')->exists($videoRecord->video_path)) {
                    Storage::disk('public')->delete($videoRecord->video_path);
                }

                $file = $request->file('video_file');
                $fileName = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('uploads/videos', $fileName, 'public');

                $data['video_path'] = $path;
            }

            $videoRecord->update($data);

            return response()->json(['message' => 'تم التحديث بنجاح', 'video' => $videoRecord]);

        } catch (\Exception $e) {
            return response()->json(['message' => 'حدث خطأ أثناء التحديث', 'error' => $e->getMessage()], 500);
        }
    }

    // حذف الفيديو
    public function destroy($id)
    {
        $video = Video::where('instructor_id', auth()->id())->findOrFail($id);

        if (Storage::disk('public')->exists($video->video_path)) {
            Storage::disk('public')->delete($video->video_path);
        }

        $video->delete();
        return response()->json(['message' => 'تم حذف الفيديو بنجاح']);
    }
}
