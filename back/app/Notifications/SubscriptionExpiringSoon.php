<?php

namespace App\Notifications;

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class SubscriptionExpiringSoon extends Notification
{
    use Queueable;
    protected $subscription;

    public function __construct($subscription)
    {
        $this->subscription = $subscription;
    }

    public function via($notifiable)
    {
        // يمكنك إضافة 'database' إذا أردت حفظ الإشعار في جدول داخل قاعدة البيانات
        return ['mail', 'database'];
    }

    // نص البريد الإلكتروني
    public function toMail($notifiable)
    {
        return (new MailMessage)
            ->subject('تذكير: باقتك التعليمية ستنتهي قريباً')
            ->line('مرحباً ' . $notifiable->name . '، نود تذكيرك بأن اشتراكك في باقة ' . $this->subscription->plan->name . ' سينتهي خلال 3 أيام.')
            ->action('جدد اشتراكك الآن', url(env('FRONTEND_URL') . '/subscription'))
            ->line('شكراً لثقتك بنا!');
    }

    // البيانات التي ستُحفظ في جدول قاعدة البيانات (للإشعارات داخل الموقع)
    public function toArray($notifiable)
    {
        return [
            'message' => 'اشتراكك سينتهي بعد 3 أيام',
            'plan_name' => $this->subscription->plan->name,
            'url' => '/subscription'
        ];
    }
}
