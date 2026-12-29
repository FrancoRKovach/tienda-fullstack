<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pedido;
use App\Models\Producto;
use App\Models\User;

class ResumenAdminController extends Controller
{
    // Números para el panel principal
    public function index()
    {
        return [
            'ventas' => (float) Pedido::where('estado', '!=', 'cancelado')->sum('total'),
            'pedidos' => Pedido::count(),
            'pendientes' => Pedido::where('estado', 'pendiente')->count(),
            'productos' => Producto::count(),
            'clientes' => User::where('role', 'customer')->count(),
            'bajo_stock' => Producto::where('stock', '<=', 5)
                ->orderBy('stock')
                ->get(['id', 'name', 'stock']),
        ];
    }
}
