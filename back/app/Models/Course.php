<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    //
    protected $fillable = ['title', 'description', 'price', 'image_path','start_date'];

    // لربطها بجدول المشتريات
    public function purchases() {
        return $this->morphMany(Purchase::class, 'purchasable');
    }
    // إضافة الحقل الوهمي الجديد للاستجابة
    protected $appends = ['image_url'];

    // دالة إنشاء الرابط الكامل للصورة
    public function getImageUrlAttribute()
    {
        if ($this->image_path) {
            return asset('storage/' . $this->image_path);
        }
        return null;
    }
}
