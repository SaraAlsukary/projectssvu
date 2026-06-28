<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <style>
        body { font-family: sans-serif; line-height: 1.6; text-align: right; }
        .container { padding: 20px; border: 1px solid #eee; border-radius: 10px; }
        .button { background: #28a745; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h2>أهلاً بك يا {{ $user->full_name }}!</h2>
        <p>يسعدنا إبلاغك بأنه قد تمت مراجعة طلبك والموافقة على انضمامك كمعلم في منصتنا.</p>
        <p>يمكنك الآن تسجيل الدخول والبدء في تقديم خدماتك التعليمية.</p>
        <br>
        <a href="{{ url('/login') }}" class="button">تسجيل الدخول الآن</a>
        <br><br>
        <p>بالتوفيق!</p>
    </div>
</body>
</html>
