<?php
// app/Models/Endorsement.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Endorsement extends Model
{
    protected $primaryKey = 'endorsementID';
    public $timestamps = true;

    protected $fillable = [
        'proposalID'
    ];

    protected $casts = [
        'endorsedAt' => 'datetime'
    ];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposalID', 'proposalID');
    }
}