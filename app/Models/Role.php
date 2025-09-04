<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    protected $primaryKey = 'roleID';
    public $timestamps = true;

    protected $fillable = [
        'roleName'
    ];

    public function users()
    {
        return $this->hasMany(User::class, 'roleID', 'roleID');
    }
}