<!-- resources/views/emails/support_ticket.blade.php -->
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; padding: 20px; direction: rtl; }
        .container { background-color: #ffffff; padding: 30px; border-radius: 10px; max-w-2xl; margin: 0 auto; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .header { border-bottom: 2px solid #eff6ff; padding-bottom: 15px; margin-bottom: 20px; }
        h2 { color: #2563eb; margin: 0; }
        .details { margin-bottom: 20px; }
        .details p { margin: 5px 0; color: #475569; }
        .message-box { background-color: #f1f5f9; padding: 15px; border-radius: 8px; color: #1e293b; line-height: 1.6; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>لديك تذكرة دعم فني جديدة 📬</h2>
        </div>

        <div class="details">
            <p><strong>اسم المرسل:</strong> {{ $ticketData['name'] }}</p>
            <p><strong>البريد الإلكتروني:</strong> <a href="mailto:{{ $ticketData['email'] }}">{{ $ticketData['email'] }}</a></p>
            <p><strong>موضوع الرسالة:</strong> {{ $ticketData['subject'] }}</p>
        </div>

        <h3>نص المشكلة:</h3>
        <div class="message-box">
            {!! nl2br(e($ticketData['message'])) !!}
        </div>
    </div>
</body>
</html>
