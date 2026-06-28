<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    //

    // الحقول المسموح بتعبئتها بالجملة (Mass Assignment)
    protected $fillable = [
        'sender_id',
        'receiver_id',
        'message',
        'is_read',
        'is_admin',
    ];

    /**
     * علاقة الرسالة بالمرسل (User)
     */
    public function sender()
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    /**
     * علاقة الرسالة بالمستقبل (User)
     */
    public function receiver()
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }
}
