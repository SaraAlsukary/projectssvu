<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\CourseFile;
class CourseFile extends Model
{
    //




    protected $fillable = [
            'instructor_id', 'title', 'department', 'file_type',
            'downloads', 'file_path', 'description', 'is_free', 'price'
   ];

    protected $casts = [
        'is_free' => 'boolean',
        'price' => 'decimal:2',
    ];

    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }


// CourseFile.php
    protected $appends = ['link']; // لإضافة رابط التحميل تلقائياً

    public function getLinkAttribute() {
        return asset('storage/' . $this->file_path);
    }
}
