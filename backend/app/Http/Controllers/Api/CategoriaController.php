<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;

class CategoriaController extends Controller
{
    // Categorías con la cantidad de productos de cada una
    public function index()
    {
        return Category::withCount('products')->get();
    }
}
