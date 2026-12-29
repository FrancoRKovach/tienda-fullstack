<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    protected $fillable = [
        'category_id', 'name', 'description', 'price', 'precio_oferta',
        'stock', 'image', 'destacado',
    ];

    protected $casts = [
        'destacado' => 'boolean',
    ];

    public function category(){

        return $this->belongsTo(Category::class);
    }

    


}
