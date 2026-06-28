<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');
use App\Models\Subscription;
use Illuminate\Support\Facades\Schedule;
use Illuminate\Support\Facades\Log;
use App\Notifications\SubscriptionExpiringSoon;

Schedule::call(function () {
    // جلب الاشتراكات التي تنتهي خلال 3 أيام ولم يتم إرسال تنبيه لها بعد
    $soonToExpire = Subscription::where('status', 'active')
        ->whereDate('expires_at', now()->addDays(3))
        ->get();

    foreach ($soonToExpire as $sub) {
        // هنا تضع منطق إرسال الإشعار (Notification)
        // $sub->user->notify(new SubscriptionExpiringSoon($sub));
         $sub->user->notify(new SubscriptionExpiringSoon($sub));
        Log::info("تنبيه للطالب {$sub->user->id}: باقتك ستنتهي بعد 3 أيام.");
    }
})->daily();





