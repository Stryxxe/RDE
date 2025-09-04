<?php
// app/Models/Review.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $primaryKey = 'reviewID';
    public $timestamps = true;

    protected $fillable = [
        'remarks', 'matrixOfCompliance', 'proposalID', 'reviewerID', 'decisionID'
    ];

    protected $casts = [
        'matrixOfCompliance' => 'array',
        'reviewedAt' => 'datetime'
    ];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposalID', 'proposalID');
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewerID', 'userID');
    }

    public function decision()
    {
        return $this->belongsTo(ReviewDecision::class, 'decisionID', 'decisionID');
    }
}