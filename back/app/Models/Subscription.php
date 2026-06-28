<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $fillable = [
        'user_id', 'plan_id', 'starts_at', 'expires_at', 'status'
    ];

    protected $casts = [
        'starts_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function plan()
    {
        return $this->belongsTo(Plan::class);
    }

    // التحقق مما إذا كان الاشتراك فعالاً
    public function isValid()
    {
        return $this->status === 'active' && $this->expires_at->isFuture();
    }
    // داخل App\Models\Subscription.php

    public function canDownload(): bool
    {
        // إذا كانت الحصة null فهذا يعني (تحميل لامحدود)، أو نتحقق أن الاستخدام أقل من الحصة
        return is_null($this->plan->downloads_quota) || $this->downloads_used < $this->plan->downloads_quota;
    }

    public function canView(): bool
    {
        return is_null($this->plan->views_quota) || $this->views_used < $this->plan->views_quota;
    }

    public function recordDownload(): void
    {
        // نزيد العداد فقط إذا كانت الباقة ليست لامحدودة
        if (!is_null($this->plan->downloads_quota)) {
            $this->increment('downloads_used');
        }
    }

    public function recordView(): void
    {
        if (!is_null($this->plan->views_quota)) {
            $this->increment('views_used');
        }
    }
}
