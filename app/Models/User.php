<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $primaryKey = 'userID';
    public $timestamps = true;

    protected $fillable = [
        'firstName', 'lastName', 'email', 'password', 'departmentID', 'userRoleID'
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    /**
     * Get the role that belongs to the user.
     */
    public function role()
    {
        return $this->belongsTo(Role::class, 'userRoleID', 'userRoleID');
    }

    /**
     * Get the department that belongs to the user.
     */
    public function department()
    {
        return $this->belongsTo(Department::class, 'departmentID', 'departmentID');
    }

    /**
     * Get the proposals for the user.
     */
    public function proposals()
    {
        return $this->hasMany(Proposal::class, 'userID', 'userID');
    }

    /**
     * Get the reviews for the user.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'reviewerID', 'userID');
    }

    // Add this if you want automatic password hashing
    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = bcrypt($value);
    }
}