<?php
// app/Models/File.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class File extends Model
{
    protected $primaryKey = 'fileID';
    public $timestamps = true;

    protected $fillable = [
        'fileName', 'filePath', 'fileType', 'uploadDate', 'uploadTime', 'proposalID'
    ];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposalID', 'proposalID');
    }
}