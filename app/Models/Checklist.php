<?php
// app/Models/Checklist.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Checklist extends Model
{
    protected $primaryKey = 'checkListID';
    public $timestamps = true;
    protected $table = 'checklist';

    protected $fillable = [
        'section', 'values', 'proposalID'
    ];

    protected $casts = [
        'values' => 'array'
    ];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposalID', 'proposalID');
    }
}