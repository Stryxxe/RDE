<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    protected $primaryKey = 'userRoleID';
    public $timestamps = true;

    protected $fillable = [
        'userRole'
    ];

    public function users()
    {
        return $this->hasMany(User::class, 'userRoleID', 'userRoleID');
    }
}