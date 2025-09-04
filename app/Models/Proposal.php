<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Proposal extends Model
{
    protected $primaryKey = 'proposalID';
    public $timestamps = true;

    protected $fillable = [
        'researchTitle', 'revisionFile', 'matrixOfCompliance', 'statusID', 'userID'
    ];

    protected $casts = [
        'matrixOfCompliance' => 'array',
        'uploadedAt' => 'datetime'
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }

    public function status()
    {
        return $this->belongsTo(Status::class, 'statusID', 'statusID');
    }

    public function files()
    {
        return $this->hasMany(File::class, 'proposalID', 'proposalID');
    }

    public function checklist()
    {
        return $this->hasMany(Checklist::class, 'proposalID', 'proposalID');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'proposalID', 'proposalID');
    }

    public function endorsement()
    {
        return $this->hasOne(Endorsement::class, 'proposalID', 'proposalID');
    }
}