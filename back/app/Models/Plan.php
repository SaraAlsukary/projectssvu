<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    protected $fillable = [
        'name', 'price', 'duration_in_days', 'features','description'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'features' => 'array', // لتخزين مميزات الباقة على شكل مصفوفة/JSON
    ];

    public function subscriptions()
    {
        return $this->hasMany(Subscription::class);
    }
}
