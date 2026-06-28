<?php

namespace App\Events;

use App\Models\Message;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Queue\SerializesModels;

class MessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public Message $message) {}
    public function broadcastAs()
    {
        return 'MessageSent';
    }
    public function broadcastOn()
    {
        // البث على قناة المستلم (ليراها الطرف الآخر)
        // وقناة المرسل (لتحديث شاشات المرسل الأخرى إذا كان فاتحاً من جهازين)
        return [
            new PrivateChannel('chat.' . $this->message->receiver_id),
            new PrivateChannel('chat.' . $this->message->sender_id),
        ];
    }

    // نمرر حقل is_admin داخل البيانات المبثوثة
    public function broadcastWith()
    {
        return [
            'message' => array_merge($this->message->toArray(), [
                'is_admin' => $this->message->sender->account_type === 'admin'
            ])
        ];
    }
}
