<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Producto;

class ProductoController extends Controller
{
    // Todos los productos (catálogo)
    public function index()
    {
        return Producto::with('category')->get();
    }

    // Solo los que tienen precio de oferta
    public function ofertas()
    {
        return Producto::with('category')
            ->whereNotNull('precio_oferta')
            ->get();
    }

    // Los marcados como destacados (portada)
    public function destacados()
    {
        return Producto::with('category')
            ->where('destacado', true)
            ->get();
    }
}
