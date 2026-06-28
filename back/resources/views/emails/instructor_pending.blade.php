<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <style>
        body { font-family: 'Tahoma', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; }
        .header { background: #0f172a; color: #fff; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { padding: 20px; text-align: right; }
        .footer { font-size: 12px; text-align: center; color: #777; margin-top: 20px; }
        .badge { background: #3b82f6; color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>ProjectsVU</h2>
        </div>
        <div class="content">
            <h3>أهلاً بك يا {{ $user->full_name }} 👋</h3>
            <p>لقد استلمنا طلب انضمامك لأسرة الموقع كـ <strong>معلم/مستشار</strong> بنجاح.</p>
            <p>حالة طلبك الآن: <span class="badge">قيد المراجعة</span></p>
            <p>يقوم فريقنا حالياً بالاطلاع على تخصصك ({{ $user->specialization }}) ومراجعة السيرة الذاتية المرفقة. ستستغرق هذه العملية ما بين 24 إلى 48 ساعة عمل.</p>
            <p>بمجرد الموافقة، ستصلك رسالة أخرى لتفعيل لوحة التحكم الخاصة بك.</p>
        </div>
        <div class="footer">
            هذه الرسالة تلقائية، يرجى عدم الرد عليها. <br>
            &copy; {{ date('Y') }} ProjectsVU. جميع الحقوق محفوظة.
        </div>
    </div>
</body>
</html>
