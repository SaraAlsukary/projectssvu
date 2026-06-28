<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Broadcast;

// Controllers القديمة
use App\Http\Controllers\CourseFileController;
use App\Http\Controllers\MufadalaController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\InstructorController;
use App\Http\Controllers\AIController;

// --- Controllers الجديدة التي أضفناها ---
use App\Http\Controllers\VideoController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\PlanController; // سنحتاجه لإدارة الباقات

Route::get('/user', function (Request $request) {
    return $request->user();
    })->middleware('auth:sanctum');
    Route::get('/courses', [CourseController::class, 'indexStudent']);
    Route::post('/courses/{id}/purchase', [CourseController::class, 'purchase'])->middleware('auth:sanctum');
    Route::get('/instructors/{id}/files', [CourseFileController::class, 'getInstructorFiles']);
    Route::get('/instructors/{instructorId}/videos', [VideoController::class, 'getInstructorVideos']); // جلب فيديوهات معلم محدد للطالب
    // مسارات المصادقة
    Route::post('/register',[AuthController::class,'register']);
    Route::post('/verify-otp',[AuthController::class,'verifyOtp']);
    Route::post('/login',[AuthController::class,'login']);
    Route::post('/resend-otp',[AuthController::class,'resendOtp']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/verify-reset-otp', [AuthController::class, 'verifyResetOtp']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// مسار عام لمعرفة حالة المفاضلة
Route::get('/mufadala/status', [MufadalaController::class, 'status']);

// مسار عام لعرض الباقات المتاحة للطلاب (لا يحتاج تسجيل دخول لرؤيتها)
Route::get('/plans', [PlanController::class, 'index']);

// مسار الرد الخاص بشام كاش (يجب أن يكون متاحاً للعامة للسماح لسيرفر شام كاش بالوصول إليه)
Route::post('/payment/callback', [SubscriptionController::class, 'callback'])->name('payment.callback');
// جلب المعلمين (عام أو محمي حسب رغبتك)
Route::get('/instructors', [InstructorController::class, 'index']);
// =========================================================
// مسارات المستخدمين المسجلين (طلاب ومعلمين)
// =========================================================
Route::get('/stream-video/{id}', [VideoController::class, 'stream'])->name('video.stream');
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout',[AuthController::class,'logout']);
    Route::post('/update-avatar',[AuthController::class,'updateAvatar']);
    Route::post('/verify-password', [AuthController::class, 'verifyPassword']);
    Route::post('/change-password', [AuthController::class, 'changePassword']);
// مسار فحص حالة الدفع والتأكيد المحاسبي (لواجهات React)
    Route::get('/payment/status/{transaction_id}', [SubscriptionController::class, 'getPaymentStatus']);
    Route::get('/course-videos/{id}/watch', [VideoController::class, 'watch']); // المشاهدة

    // مسار تجديد الاشتراك الحالي
    Route::post('/subscription/renew', [SubscriptionController::class, 'renew']);
    // الذكاء الاصطناعي
    Route::post('/ai/consult', [AIController::class, 'consult']);

    // قسم المفاضلة (للطلاب)
    Route::post('/mufadala/apply', [MufadalaController::class, 'store']);
    Route::get('/mufadalas/student', [MufadalaController::class, 'mystatus']);
    Route::get('/mufadalas/status', [MufadalaController::class, 'status']);
// subscription for students
// مسار بدء الاشتراك
    Route::post('/payment/checkout', [SubscriptionController::class, 'checkout']);

    // مسار فحص الاشتراك الحالي للطالب
    Route::get('/user/subscription', [SubscriptionController::class, 'currentSubscription']);


// مسار جلب ملفات المدرس (يضاف بجانب مسار الفيديوهات)

// مسار تدفق الفيديو (يجب أن يكون خارج حماية auth:sanctum لأنه سيعمل عبر رابط موقع Signed URL)



    // تقييم المعلمين
    Route::post('/instructors/rate', [InstructorController::class, 'rate']);
    Route::get('/course-files', [CourseFileController::class, 'index']);


    // --- قسم الملفات (Course Files) ---
    Route::post('/course-files', [CourseFileController::class, 'store']); // رفع ملف (للمعلم)
    Route::patch('/course-files/{id}', [CourseFileController::class, 'update']);
    Route::delete('/course-files/{id}', [CourseFileController::class, 'destroy']);
    // تحميل ملف (تم وضعه هنا لكي نتحقق من اشتراك الطالب في الـ Controller)
    Route::get('/course-files/{id}/download', [CourseFileController::class, 'download']);

    // --- قسم الفيديوهات (Course Videos) ---
    Route::get('/course-videos', [VideoController::class, 'index']);
    Route::post('/course-videos', [VideoController::class, 'store']); // رفع فيديو (للمعلم)
    Route::put('/course-videos/{id}', [VideoController::class, 'update']);
    Route::delete('/course-videos/{id}', [VideoController::class, 'destroy']);
    // مشاهدة فيديو (للطالب - للتحقق من الاشتراك)


    // --- قسم محادثات الطالب ---
    Route::prefix('chat')->group(function () {
        Route::get('/messages', [ChatController::class, 'getStudentMessages']);
        Route::post('/send', [ChatController::class, 'sendMessage']);
    });

    Route::get('/broadcast', [AdminController::class, 'getActiveBroadcast']);
});

// =========================================================
// مسارات الآدمن (Admin Only)
// =========================================================
Route::middleware(['auth:sanctum', 'isAdmin'])->group(function () {
    // إدارة المستخدمين والصلاحيات
    Route::post('/admin/make-admin/{id}', [AdminController::class, 'makeAdmin']);
    Route::post('/admin/demote/{id}', [AdminController::class, 'demoteAdmin']);
    Route::put('/admin/users/{id}/toggle', [AdminController::class, 'toggleUser']);

    Route::get('/admin/instructors', [AdminController::class, 'getInstructors']);
    Route::get('/admin/students', [AdminController::class, 'getStudents']);
    Route::get('/admin/users', [AdminController::class, 'getUsers']);
    Route::get('/admin/list', [AdminController::class, 'getAdmins']);
   Route::get('/admin/subscriptions', [SubscriptionController::class, 'index']);
    // إدارة طلبات المعلمين
    Route::get('/admin/pending-instructors', [AdminController::class, 'getPendingInstructors']);
    Route::post('/admin/approve-instructor/{id}', [AdminController::class, 'approveInstructor']);
    Route::post('/admin/reject-instructor/{id}', [AdminController::class, 'rejectInstructor']);
    Route::post('/admin/reject-student/{id}', [AdminController::class, 'rejectStudent']);
    Route::post('/admin/reject-instructor-accepted/{id}', [AdminController::class, 'rejectInstructorAccepted']);

    // إرسال إشعارات عامة
    Route::post('/admin/broadcast', [AdminController::class, 'broadcast']);

    // --- قسم المفاضلة (الآدمن) ---
    Route::post('/admin/mufadala/toggle', [MufadalaController::class, 'toggleStatus']);
    Route::get('/admin/mufadalas', [MufadalaController::class, 'index']);
    Route::get('/admin/mufadalas/status', [MufadalaController::class, 'status']);
    Route::post('/admin/mufadala/accept/{id}', [MufadalaController::class, 'accept']);
    Route::post('/admin/mufadala/reject/{id}', [MufadalaController::class, 'reject']);

    // --- إدارة الباقات (الآدمن) ---
    Route::post('/admin/plans', [PlanController::class, 'store']); // إنشاء باقة جديدة
    Route::put('/admin/plans/{id}', [PlanController::class, 'update']); // تعديل باقة
    Route::delete('/admin/plans/{id}', [PlanController::class, 'destroy']); // حذف باقة
    Route::post('/admin/subscriptions', [SubscriptionController::class, 'index']);
    Route::apiResource('/admin/courses', \App\Http\Controllers\CourseController::class);

    // --- قسم محادثات الآدمن ---
    Route::prefix('admin/chat')->group(function () {
        Route::get('/students', [ChatController::class, 'getChattingStudents']);
        Route::get('/messages/{studentId}', [ChatController::class, 'getMessagesForAdmin']);
        Route::post('/reply/{studentId}', [ChatController::class, 'adminReply']);
        Route::post('/read/{studentId}', [ChatController::class, 'markAsRead']);
    });
});

// مسار توثيق القنوات الخاصة لـ Reverb/Echo
Route::middleware('auth:sanctum')->post('/broadcasting/auth', function (Request $request) {
    return Broadcast::auth($request);
});
Route::middleware('auth:sanctum')->get('/notifications', function (Request $request) {
    return $request->user()->unreadNotifications; // جلب كل الإشعارات
});

Route::middleware('auth:sanctum')->patch('/notifications/{id}/read', function ($id, Request $request) {
    $notification = $request->user()->notifications()->findOrFail($id);
    $notification->markAsRead(); // هذه دالة جاهزة في لارافيل لتمييز الإشعار كمقروء
    return response()->json(['message' => 'تم وضع الإشعار كمقروء']);
});
use App\Http\Controllers\SupportController;

// مسار استقبال طلبات الدعم الفني
Route::post('/support', [SupportController::class, 'sendTicket']);
