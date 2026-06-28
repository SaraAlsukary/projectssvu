<?php
namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\CourseFile;
use App\Models\Purchase; // ✅ إضافة الاستيراد الناقص هنا
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CourseFileController extends Controller {

    // جلب ملفات المعلم لنفسه (في لوحة التحكم)
    public function index()
    {
        $files = CourseFile::where('instructor_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($file) {
                // ✅ إضافة الرابط الكامل للملف حتى تعمل المعاينة في لوحة التحكم أيضاً
                $file->setAttribute('link', asset('storage/' . $file->file_path));
                return $file;
            });

        return response()->json([
            'files' => $files,
            'stats' => [
                'total_files' => $files->count(),
                'total_downloads' => $files->sum('downloads'),
            ]
        ]);
    }

    // جلب ملفات المعلم للطلاب
    public function getInstructorFiles($instructorId)
    {
        $userId = auth('sanctum')->id();

        // تحسين الأداء: جلب جميع الملفات المشتراة باستعلام واحد (حل N+1)
        $purchasedFileIds = [];
        if ($userId) {
            $purchasedFileIds = Purchase::where('user_id', $userId)
                ->where('purchasable_type', CourseFile::class)
                ->where('status', 'completed')
                ->pluck('purchasable_id')
                ->toArray();
        }

        $files = CourseFile::where('instructor_id', $instructorId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($file) use ($userId, $purchasedFileIds) {
                // ✅ استخدام setAttribute لضمان دمج الحقول الجديدة مع الموديل عند تحويله لـ JSON
                $file->setAttribute('is_purchased', $userId && !$file->is_free ? in_array($file->id, $purchasedFileIds) : false);

                // ✅ إضافة الرابط الكامل للملف لكي تعمل المعاينة (iframe) في الواجهة الأمامية
                $file->setAttribute('link', asset('storage/' . $file->file_path));

                return $file;
            });

        return response()->json([
            'success' => true,
            'files' => $files,
            'stats' => [
                'total_files' => $files->count(),
                'total_downloads' => $files->sum('downloads'),
            ]
        ]);
    }

    // دالة التحميل
    public function download($id)
    {
        $file = CourseFile::findOrFail($id);
        $user = auth('sanctum')->user(); // ✅ الأفضل استخدام sanctum هنا إذا كان الطلب يأتي من API

        // 1. إذا لم يكن الملف مجانياً، نتحقق من الصلاحيات
        if (!$file->is_free) {
            if (!$user) {
                return response()->json(['success' => false, 'message' => 'يرجى تسجيل الدخول أولاً'], 401);
            }

            // 2. التحقق من الشراء الفردي
            $hasPurchased = Purchase::where('user_id', $user->id)
                ->where('purchasable_type', CourseFile::class)
                ->where('purchasable_id', $file->id)
                ->where('status', 'completed')
                ->exists();

            // 3. التحقق من الباقة إذا لم يكن مشتراة فردياً
            if (!$hasPurchased) {
                $subscription = $user->subscriptions()
                    ->with('plan')
                    ->where('status', 'active')
                    ->where('expires_at', '>', now())
                    ->latest()
                    ->first();

                if (!$subscription) {
                    return response()->json(['success' => false, 'message' => 'هذا الملف مدفوع، يتطلب اشتراكاً فعالاً أو شراءً مستقلاً.'], 403);
                }

                $plan = $subscription->plan;
                $userDownloadKey = 'user_' . $user->id . '_downloaded_file_' . $id;

                // إذا لم يحمله خلال 24 ساعة، نخصم من الرصيد
                if (!cache()->has($userDownloadKey)) {
                    if ($plan->downloads_quota !== null && $subscription->downloads_used >= $plan->downloads_quota) {
                        return response()->json(['success' => false, 'message' => 'لقد استنفدت رصيد التحميلات المتاح في باقتك.'], 403);
                    }

                    $subscription->increment('downloads_used');
                    cache()->put($userDownloadKey, true, now()->addHours(24));
                }
            }
        }

        // زيادة عداد التحميلات للملف (مرة كل 60 ثانية لنفس الـ IP لتجنب السبام)
        $key = 'file_downloaded_' . $id . '_' . request()->ip();
        if (!cache()->has($key)) {
            $file->increment('downloads');
            cache()->put($key, true, 60);
        }

        return response()->download(storage_path('app/public/' . $file->file_path));
    }

    // رفع ملف جديد
    public function store(Request $request) {
        $request->validate([
            'title' => 'required|string|max:100',
            'department' => 'required|string',
            'file_type' => 'required|string',
            'course_file' => 'required|file|mimes:pdf,zip,rar|max:20480',
            'description' => 'nullable|string',
            'is_free' => 'boolean',
            'price' => 'nullable|numeric|min:0',
        ]);

        try {
            if ($request->hasFile('course_file')) {
                $file = $request->file('course_file');
                $fileName = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('uploads/courses', $fileName, 'public');

                $newFile = CourseFile::create([
                    'instructor_id' => auth()->id(),
                    'title' => $request->title,
                    'department' => $request->department,
                    'file_type' => $request->file_type,
                    'file_path' => $path,
                    'downloads' => 0,
                    'description' => $request->description,
                    'is_free' => $request->is_free ?? false,
                    'price' => $request->is_free ? null : $request->price,
                ]);

                // ✅ إعادة الرابط الكامل مع الملف الجديد المرفوع
                $newFile->setAttribute('link', asset('storage/' . $newFile->file_path));

                return response()->json(['message' => 'تم الرفع بنجاح!', 'file' => $newFile], 201);
            }
        }  catch (\Exception $e) {
            return response()->json([
                'message' => 'حدث خطأ تقني',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    // التعديل على الملف
    public function update(Request $request, $id) {
        $fileRecord = CourseFile::where('instructor_id', auth()->id())->findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:100',
            'department' => 'required|string',
            'file_type' => 'required|string',
            'course_file' => 'nullable|file|mimes:pdf,zip,rar|max:20480',
            'description' => 'nullable|string',
            'is_free' => 'boolean',
            'price' => 'nullable|numeric|min:0',
        ]);

        try {
            $data = [
                'title' => $request->title,
                'department' => $request->department,
                'file_type' => $request->file_type,
                'description' => $request->description,
                'is_free' => $request->is_free ?? false,
                'price' => ($request->is_free ?? false) ? null : $request->price,
            ];

            if ($request->hasFile('course_file')) {
                if (Storage::disk('public')->exists($fileRecord->file_path)) {
                    Storage::disk('public')->delete($fileRecord->file_path);
                }

                $file = $request->file('course_file');
                $fileName = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('uploads/courses', $fileName, 'public');

                $data['file_path'] = $path;
            }

            $fileRecord->update($data);

            // ✅ تحديث الرابط ليعود بشكل صحيح بعد التعديل
            $fileRecord->setAttribute('link', asset('storage/' . $fileRecord->file_path));

            return response()->json(['message' => 'تم تحديث البيانات بنجاح', 'file' => $fileRecord]);

        } catch (\Exception $e) {
            return response()->json(['message' => 'حدث خطأ أثناء التحديث', 'error' => $e->getMessage()], 500);
        }
    }

    // حذف ملف
    public function destroy($id) {
        $file = CourseFile::where('instructor_id', auth()->id())->findOrFail($id);

        if (Storage::disk('public')->exists($file->file_path)) {
            Storage::disk('public')->delete($file->file_path);
        }

        $file->delete();
        return response()->json(['message' => 'تم حذف الملف بنجاح']);
    }
}
