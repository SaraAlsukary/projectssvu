<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\SupportMessageMail;
use Exception;

class SupportController extends Controller
{
    public function sendTicket(Request $request)
    {
        // 1. التحقق من صحة البيانات القادمة من React
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        try {
            // 2. إرسال الإيميل إلى بريد المنصة الرسمي
            Mail::to('projectssvu@gmail.com')->send(new SupportMessageMail($validated));

            // 3. إرجاع رسالة نجاح للواجهة الأمامية
            return response()->json([
                'status' => 'success',
                'message' => 'تم إرسال تذكرتك بنجاح، سنقوم بالرد عليك قريباً.'
            ], 200);

        } catch (Exception $e) {
            // في حال حدوث خطأ أثناء إرسال الإيميل
            return response()->json([
                'status' => 'error',
                'message' => 'عذراً، حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة لاحقاً.'
            ], 500);
        }
    }
}
