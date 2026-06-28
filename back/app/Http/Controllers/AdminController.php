<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Broadcast;
use Illuminate\Support\Facades\Mail;
use App\Mail\InstructorApprovedMail;
use App\Mail\InstructorRejected;
use App\Mail\RejectStudent;
use App\Mail\RejectStudentAccepted;

class AdminController extends Controller
{

// جلب جميع المعلمين
    public function getInstructors()
    {
        // استرجاع المستخدمين الذين نوع حسابهم "معلم"
        $instructors = User::where('account_type', 'instructor')
                           ->latest()
                           ->get();

        return response()->json($instructors);
    }

    // جلب جميع الطلاب
    public function getStudents()
    {
        // استرجاع المستخدمين الذين نوع حسابهم "طالب"
        $students = User::where('account_type', 'student')
                        ->latest()
                        ->get();

        return response()->json($students);
    }

     public function rejectStudent(Request $request, $id)
    {
        // 1. التحقق من وجود المدخلات
        $request->validate([
            'reason' => 'required|string|min:10'
        ]);

        // 2. البحث عن المستخدم
        $student = User::where('id', $id)
                          ->where('account_type', 'student')
                          ->firstOrFail();

        try {
            // 3. إرسال الإيميل (قبل الحذف)
            Mail::to($student->email)->send(new RejectStudent($student->full_name, $request->reason));

            // 4. حذف الحساب (أو يمكنك تغيير حالة status بدلاً من الحذف)
            $student->delete();

            return response()->json([
                'message' => 'تم حظر الحساب  بنجاح وإرسال البريد الإلكتروني للطالب.'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'حدث خطأ أثناء معالجة الطلب: ' . $e->getMessage()
            ], 500);
        }
    }
        // جلب جميع الأدمنز
    public function getAdmins()
    {
        $admins = User::where('account_type', 'admin')->whereNot('id',auth()->id())->get();
        return response()->json($admins);
    }

    // إعادة تعيين رتبة المستخدم (إلغاء صلاحية الأدمن)
    public function demoteAdmin(Request $request, $id)
    {
        $request->validate([
            'new_role' => 'required|in:student,instructor'
        ]);

        $user = User::findOrFail($id);

        // تأكد أن المستخدم ليس هو نفسه الأدمن الحالي (اختياري للحماية)
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'لا يمكنك تغيير صلاحيات نفسك.'], 403);
        }

        $user->update(['account_type' => $request->new_role]);

        return response()->json(['message' => 'تم تغيير صلاحيات المستخدم بنجاح.']);
    }
    public function makeAdmin($id)
    {
        // 1. البحث عن المستخدم (سواء كان طالباً أو معلماً)
        $user = User::findOrFail($id);

        // 2. تحديث نوع الحساب إلى 'admin'
        $user->update([
            'account_type' => 'admin'
        ]);

        return response()->json([
            'message' => 'تم ترقية المستخدم إلى مدير (Admin) بنجاح.'
        ], 200);
    }
    public function rejectInstructorAccepted(Request $request, $id)
    {
        // 1. التحقق من وجود المدخلات
        $request->validate([
            'reason' => 'required|string|min:10'
        ]);

        // 2. البحث عن المستخدم
        $instructor = User::where('id', $id)
                          ->where('account_type', 'instructor')
                          ->firstOrFail();

        try {
            // 3. إرسال الإيميل (قبل الحذف)
            Mail::to($instructor->email)->send(new RejectInstructorAccepted($instructor->full_name, $request->reason));

            // 4. حذف الحساب (أو يمكنك تغيير حالة status بدلاً من الحذف)
            $instructor->delete();

            return response()->json([
                'message' => 'تم حظر الحساب  بنجاح وإرسال البريد الإلكتروني للمعلم.'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'حدث خطأ أثناء معالجة الطلب: ' . $e->getMessage()
            ], 500);
        }
    }
     public function rejectInstructor(Request $request, $id)
    {
        // 1. التحقق من وجود المدخلات
        $request->validate([
            'reason' => 'required|string|min:10'
        ]);

        // 2. البحث عن المستخدم
        $instructor = User::where('id', $id)
                          ->where('account_type', 'instructor')
                          ->firstOrFail();

        try {
            // 3. إرسال الإيميل (قبل الحذف)
            Mail::to($instructor->email)->send(new InstructorRejected($instructor->full_name, $request->reason));

            // 4. حذف الحساب (أو يمكنك تغيير حالة status بدلاً من الحذف)
            $instructor->delete();

            return response()->json([
                'message' => 'تم رفض الطلب بنجاح وإرسال البريد الإلكتروني للمعلم.'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'حدث خطأ أثناء معالجة الطلب: ' . $e->getMessage()
            ], 500);
        }
    }
    // app/Http/Controllers/Api/AdminController.php
     public function approveInstructor($id)
    {
        // 1. البحث عن المستخدم وتأكد أنه "معلم" وحالته "قيد الانتظار"
        $user = User::where('id', $id)
                    ->where('account_type', 'instructor')
                    ->firstOrFail();

        // 2. تحديث الحالة إلى نشط
        $user->update([
            'status' => 'active'
        ]);

        // 3. إرسال إيميل الموافقة
        try {
            Mail::to($user->email)->send(new InstructorApprovedMail($user));
        } catch (\Exception $e) {
            \Log::error("Failed to send approval email: " . $e->getMessage());
            // يمكن إرجاع رد يفيد بأن الحالة تغيرت لكن الإيميل فشل
        }

        return response()->json([
            'message' => 'تمت الموافقة على المعلم بنجاح وإرسال إيميل التأكيد.'
        ]);
    }
    public function toggleUser($id) {
        $user = User::findOrFail($id);
        $user->is_active = !$user->is_active;
        $user->save();

        return response()->json([
            'message' => 'تم تحديث حالة الحساب',
            'is_active' => $user->is_active
        ]);
    }

    public function broadcast(Request $request) {
        Broadcast::truncate(); // حذف الإشعارات القديمة (نفس منطق FastAPI)
        Broadcast::create([
            'title' => $request->title,
            'message' => $request->message,
            'is_active' => true
        ]);
        return response()->json(['message' => 'تم إرسال الإشعار لجميع المستخدمين']);
    }
    public function getPendingInstructors()
    {
        // جلب المستخدمين الذين نوع حسابهم معلم وحالتهم قيد الانتظار
        // استخدمنا latest() لترتيبهم من الأحدث إلى الأقدم
        $instructors = User::where('account_type', 'instructor')
                        ->where('status', 'pending')
                        ->latest()
                        ->get();

        return response()->json($instructors);
    }
    public function getActiveBroadcast() {
        $broadcast = Broadcast::where('is_active', true)->first();

        // التحقق إذا لم يتم العثور على إعلان
        if (!$broadcast) {
            return response()->json(null, 404); // كود 404 يعني غير موجود
        }

        return response()->json($broadcast);
    }

}
