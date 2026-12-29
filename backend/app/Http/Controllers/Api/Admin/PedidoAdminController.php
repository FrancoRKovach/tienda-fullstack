<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pedido;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PedidoAdminController extends Controller
{
    // Todos los pedidos de todos los clientes
    public function index()
    {
        return Pedido::with(['user:id,name,email', 'items.producto'])
            ->latest()
            ->get();
    }

    public function cambiarEstado(Request $request, Pedido $pedido)
    {
        $datos = $request->validate([
            'estado' => 'required|in:pendiente,pagado,enviado,entregado,cancelado',
        ]);
        $nuevo = $datos['estado'];

        if ($pedido->estado === 'cancelado' && $nuevo !== 'cancelado') {
            return response()->json(['message' => 'Un pedido cancelado no se puede reactivar'], 422);
        }

        DB::transaction(function () use ($pedido, $nuevo) {
            // Al cancelar, las unidades vuelven al stock
            if ($nuevo === 'cancelado' && $pedido->estado !== 'cancelado') {
                foreach ($pedido->items as $item) {
                    Producto::where('id', $item->producto_id)->increment('stock', $item->cantidad);
                }
            }

            $pedido->update(['estado' => $nuevo]);
        });

        return $pedido->load(['user:id,name,email', 'items.producto']);
    }
}
