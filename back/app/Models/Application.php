<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Application extends Model
{
    //
    protected $fillable = [
        'user_id',
        'program_name',
        'high_school_score',
        'high_school_branch',
        'status',
        'id_photo',
        'personal_photo',
        'certificate_photo'
    ];
    // إضافة هذه الحقول الوهمية إلى الرد المرسل (JSON)
    protected $appends = ['personal_photo_url', 'id_photo_url', 'certificate_photo_url'];
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function getPersonalPhotoUrlAttribute()
    {
        return $this->personal_photo ? asset('storage/' . $this->personal_photo) : null;
    }

    public function getIdPhotoUrlAttribute()
    {
        return $this->id_photo ? asset('storage/' . $this->id_photo) : null;
    }

    public function getCertificatePhotoUrlAttribute()
    {
        return $this->certificate_photo ? asset('storage/' . $this->certificate_photo) : null;
    }
}
