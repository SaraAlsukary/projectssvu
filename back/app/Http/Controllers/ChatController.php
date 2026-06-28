<?php
namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\User;
use App\Events\MessageSent; // الحدث المسؤول عن الربط اللحظي
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ChatController extends Controller
{
    // 1. للآدمن: جلب قائمة الطلاب الذين أرسلوا رسائل
    public function getChattingStudents()
    {
        // 1. جلب معرفات الطلاب (sender_id أو receiver_id) الموجودين في جدول الرسائل
        $senderIds = Message::pluck('sender_id');
        $receiverIds = Message::pluck('receiver_id');

        // 2. دمج المعرفات واستخراج الفريد منها
        $allUserIds = $senderIds->merge($receiverIds)->unique();

        // 3. جلب بيانات المستخدمين الذين يحملون رتبة طالب فقط من تلك القائمة
        $students = User::whereIn('id', $allUserIds)
            ->whereNot('account_type', 'admin') // استثناء الآدمن
            ->select('id', 'full_name', 'email')
            ->get();

        return response()->json($students);
    }
    // 2. للآدمن: جلب محادثة طالب معين
    public function getMessagesForAdmin($studentId)
    {
        $adminId = auth()->id(); // معرف الآدمن الحالي

        return Message::where(function($q) use ($studentId) {
            $q->where('sender_id', $studentId)
            ->orWhere('receiver_id', $studentId);
        })
        ->orderBy('created_at', 'asc')
        ->get()
        ->map(function($msg) use ($adminId) {
            // إضافة حقل جديد اسمه is_admin بشكل ديناميكي
            // إذا كان معرف مرسل الرسالة يساوي معرف الآدمن الحالي، فهي رسالة آدمن
            $msg->is_admin = ($msg->sender_id == $adminId);
            return $msg;
        });
    }
    // 3. للطالب: إرسال رسالة للآدمن
    public function sendMessage(Request $request)
    {
        // داخل الـ Controller عند إرسال الطالب رسالة:
        $adminId = User::where('account_type', 'admin')->first()->id;
        $message = Message::create([
            'sender_id' => Auth::id(),
            'receiver_id' => $adminId,
            'message' => $request->message,
        ]);

        // إطلاق الحدث ليعمل Reverb ويسمع الآدمن الرسالة فوراً
        broadcast(new MessageSent($message))->toOthers();

        return response()->json($message);
    }

    // 4. للآدمن: الرد على طالب معين
    public function adminReply(Request $request, $studentId)
    {
        $message = Message::create([
            'sender_id' => Auth::id(),
            'receiver_id' => $studentId,
            'message' => $request->message,
        ]);

        broadcast(new MessageSent($message))->toOthers();

        return response()->json($message);
    }
    public function markAsRead($studentId) {
        Message::where('sender_id', $studentId)
            ->where('receiver_id', Auth::id())
            ->update(['is_read' => true]);

         return response()->json(['status' => 'success']);
    }
    public function getStudentMessages()
    {
        $userId = Auth::id();

        $messages = Message::where(function($query) use ($userId) {
                $query->where('sender_id', $userId)
                    ->orWhere('receiver_id', $userId);
            })
            ->orderBy('created_at', 'asc')
            ->get()
            ->map(function($message) {
                // نتحقق: إذا كان المرسل ليس هو الطالب الحالي، إذن هو الآدمن
                // (بافتراض أن المحادثة دائماً بين الطالب والآدمن)
                $message->is_admin = $message->sender_id !== Auth::id();
                return $message;
            });

        return response()->json($messages);
    }

}
