<?php
// app/Models/ReviewDecision.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReviewDecision extends Model
{
    protected $primaryKey = 'decisionID';
    public $timestamps = true;
    protected $table = 'review_decisions';

    protected $fillable = [
        'decision'
    ];

    public function reviews()
    {
        return $this->hasMany(Review::class, 'decisionID', 'decisionID');
    }
}