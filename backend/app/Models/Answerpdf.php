<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Answerpdf extends Model
{
    use HasFactory;
    protected $table = 'answerpdf';

    protected $fillable = [
        'sid',
        'sfiles',

    ];
    
}