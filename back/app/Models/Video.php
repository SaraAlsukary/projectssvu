<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
class Video extends Model
{
    //
    protected $fillable = [
        'instructor_id', 'title', 'video_path', 'duration', 'is_free', 'views','price','views'
    ];

    protected $casts = [
        'is_free' => 'boolean',
    ];

    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }
}
