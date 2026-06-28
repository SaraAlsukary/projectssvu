<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Purchase extends Model
{
    //
    protected $fillable = ['user_id', 'purchasable_type', 'purchasable_id', 'price', 'status'];

    public function purchasable()
    {
        return $this->morphTo();
    }
}
