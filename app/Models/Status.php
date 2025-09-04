<?php
// app/Models/Status.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Status extends Model
{
    protected $primaryKey = 'statusID';
    public $timestamps = true;

    protected $fillable = [
        'status'
    ];

    public function proposals()
    {
        return $this->hasMany(Proposal::class, 'statusID', 'statusID');
    }
}