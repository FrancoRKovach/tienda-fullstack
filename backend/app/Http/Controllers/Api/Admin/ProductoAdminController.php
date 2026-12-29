<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\PedidoItem;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductoAdminController extends Controller
{
    private function reglas(): array
    {
        return [
            'category_id' => 'required|integer|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0|max:99999',
            // La oferta debe ser más barata que el precio normal
            'precio_oferta' => 'nullable|numeric|min:0|lt:price',
            'stock' => 'required|integer|min:0',
            'destacado' => 'boolean',
            // Solo formatos seguros (no SVG, que puede contener scripts)
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function store(Request $request)
    {
        $datos = $request->validate($this->reglas());
        $datos['image'] = $request->hasFile('image') ? $this->guardarImagen($request) : null;

        $producto = Producto::create($datos);

        return response()->json($producto->load('category'), 201);
    }

    public function update(Request $request, Producto $producto)
    {
        $datos = $request->validate($this->reglas());

        if ($request->hasFile('image')) {
            $this->borrarImagen($producto->image);
            $datos['image'] = $this->guardarImagen($request);
        } else {
            unset($datos['image']);   // sin archivo nuevo, se conserva la foto actual
        }

        $producto->update($datos);

        return $producto->load('category');
    }

    public function destroy(Producto $producto)
    {
        // Un producto que ya se vendió no se puede borrar: rompería el historial de pedidos
        if (PedidoItem::where('producto_id', $producto->id)->exists()) {
            return response()->json([
                'message' => 'No se puede eliminar: este producto ya tiene pedidos. Ponle stock 0 para dejar de venderlo.',
            ], 409);
        }

        $this->borrarImagen($producto->image);
        $producto->delete();

        return response()->noContent();
    }

    private function guardarImagen(Request $request): string
    {
        $archivo = $request->file('image');
        $nombre = Str::slug($request->input('name')) . '-' . time() . '.' . $archivo->getClientOriginalExtension();
        $archivo->move(public_path('img/productos'), $nombre);

        return 'img/productos/' . $nombre;
    }

    // Solo se borran las fotos subidas desde el panel; las ilustraciones .svg del seeder se conservan
    private function borrarImagen(?string $ruta): void
    {
        if ($ruta && !str_ends_with($ruta, '.svg') && file_exists(public_path($ruta))) {
            unlink(public_path($ruta));
        }
    }
}
