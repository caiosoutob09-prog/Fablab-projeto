<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class usuario extends Model
{
   protected $table = 'usuarios';

    protected $fillable = [
        'nome',
        'email',
        'senha',
        'turma',
        'nivel',
        'imagem'
    ];

    public function emprestimos()
    {
        return $this->hasMany(Emprestimo::class, 'usuario_id');
    }
}
