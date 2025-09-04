<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use Notifiable;

    protected $primaryKey = 'userID';
    public $timestamps = true;

    protected $fillable = [
        'firstName', 'lastName', 'email', 'password', 'roleID', 'digital'
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    public function role()
    {
        return $this->belongsTo(Role::class, 'roleID', 'roleID');
    }

    public function proposals()
    {
        return $this->hasMany(Proposal::class, 'userID', 'userID');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'reviewerID', 'userID');
    }
}