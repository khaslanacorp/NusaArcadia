<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DirectoryQuestion extends Model
{
    protected $fillable = ['cultural_directory_id', 'question_id'];

    public function directory()
    {
        return $this->belongsTo(CulturalDirectory::class);
    }

    public function question()
    {
        return $this->belongsTo(Question::class);
    }
}
