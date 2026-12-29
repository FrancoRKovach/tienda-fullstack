<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pedido;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PedidoController extends Controller
{
    // Lista los pedidos del usuario logueado
    public function index(Request $request)
    {
        return Pedido::where('user_id', $request->user()->id)
            ->with('items.producto')
            ->latest()
            ->get();
    }

    // Crea un pedido a partir del carrito
    public function store(Request $request)
    {
        $datos = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.producto_id' => 'required|integer|exists:productos,id',
            'items.*.cantidad' => 'required|integer|min:1',
        ]);

        $pedido = DB::transaction(function () use ($datos, $request) {
            $total = 0;
            $lineas = [];

            foreach ($datos['items'] as $item) {
                // Se lee el precio real de la base de datos, no el que manda el navegador
                $producto = Producto::lockForUpdate()->find($item['producto_id']);

                if ($producto->stock < $item['cantidad']) {
                    abort(422, "No hay stock suficiente de {$producto->name}");
                }

                $producto->decrement('stock', $item['cantidad']);
                // Si el producto está en oferta se cobra el precio de oferta
                $precio = $producto->precio_oferta ?? $producto->price;
                $total += $precio * $item['cantidad'];

                $lineas[] = [
                    'producto_id' => $producto->id,
                    'cantidad' => $item['cantidad'],
                    'precio' => $precio,
                ];
            }

            $pedido = Pedido::create([
                'user_id' => $request->user()->id,
                'total' => $total,
            ]);

            $pedido->items()->createMany($lineas);

            return $pedido;
        });

        return response()->json($pedido->load('items.producto'), 201);
    }
}
