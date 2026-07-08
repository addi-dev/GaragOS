<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reparation extends Model
{
    /** @use HasFactory<\Database\Factories\ReparationFactory> */
    use HasFactory;

    public function typeReparation () {
        return $this->belongsTo(TypeReparation::class);
    }
}
