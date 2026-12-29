<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Producto;
use Illuminate\Database\Seeder;

class TiendaSeeder extends Seeder
{
    /**
     * Carga categorías y productos de ejemplo.
     * Se puede ejecutar varias veces: actualiza lo que ya existe (updateOrCreate).
     */
    public function run(): void
    {
        $ropa = Category::firstOrCreate(['name' => 'Ropa']);
        $calzado = Category::firstOrCreate(['name' => 'Calzado']);
        $accesorios = Category::firstOrCreate(['name' => 'Accesorios']);

        $img = fn ($archivo) => "img/productos/{$archivo}.svg";

        $productos = [
            // ROPA
            ['category_id' => $ropa->id, 'name' => 'Camiseta', 'description' => 'Camiseta de algodón 100%, corte clásico y cómodo para todos los días.',
                'price' => 19.99, 'precio_oferta' => 14.99, 'stock' => 10, 'destacado' => false, 'image' => $img('camiseta')],
            ['category_id' => $ropa->id, 'name' => 'Sudadera negra', 'description' => 'Sudadera con capucha y bolsillo canguro, interior afelpado.',
                'price' => 39.90, 'precio_oferta' => 29.90, 'stock' => 15, 'destacado' => false, 'image' => $img('sudadera-negra')],
            ['category_id' => $ropa->id, 'name' => 'Vaqueros', 'description' => 'Vaqueros de corte recto en denim resistente.',
                'price' => 49.95, 'precio_oferta' => null, 'stock' => 20, 'destacado' => true, 'image' => $img('vaqueros')],
            ['category_id' => $ropa->id, 'name' => 'Camisa blanca', 'description' => 'Camisa blanca de manga corta, ideal para looks formales o casuales.',
                'price' => 34.50, 'precio_oferta' => null, 'stock' => 18, 'destacado' => true, 'image' => $img('camisa-blanca')],
            ['category_id' => $ropa->id, 'name' => 'Campera de jean', 'description' => 'Campera de denim con bolsillos frontales y cierre de botones.',
                'price' => 74.00, 'precio_oferta' => null, 'stock' => 7, 'destacado' => true, 'image' => $img('campera-de-jean')],

            // CALZADO
            ['category_id' => $calzado->id, 'name' => 'Zapatillas blancas', 'description' => 'Zapatillas urbanas blancas con suela de goma antideslizante.',
                'price' => 69.00, 'precio_oferta' => 55.20, 'stock' => 8, 'destacado' => false, 'image' => $img('zapatillas-blancas')],
            ['category_id' => $calzado->id, 'name' => 'Botas de cuero', 'description' => 'Botas de cuero genuino con suela reforzada, resistentes y elegantes.',
                'price' => 89.50, 'precio_oferta' => null, 'stock' => 5, 'destacado' => true, 'image' => $img('botas-de-cuero')],
            ['category_id' => $calzado->id, 'name' => 'Zapatillas running', 'description' => 'Zapatillas livianas con amortiguación para correr todos los días.',
                'price' => 79.90, 'precio_oferta' => 63.90, 'stock' => 12, 'destacado' => false, 'image' => $img('zapatillas-running')],

            // ACCESORIOS
            ['category_id' => $accesorios->id, 'name' => 'Gorra', 'description' => 'Gorra de visera curva con ajuste trasero.',
                'price' => 15.00, 'precio_oferta' => 12.00, 'stock' => 30, 'destacado' => false, 'image' => $img('gorra')],
            ['category_id' => $accesorios->id, 'name' => 'Mochila', 'description' => 'Mochila resistente con compartimento acolchado y bolsillo frontal.',
                'price' => 45.00, 'precio_oferta' => 36.00, 'stock' => 12, 'destacado' => true, 'image' => $img('mochila')],
            ['category_id' => $accesorios->id, 'name' => 'Reloj clásico', 'description' => 'Reloj analógico con correa negra y caja plateada.',
                'price' => 59.00, 'precio_oferta' => 49.90, 'stock' => 9, 'destacado' => true, 'image' => $img('reloj-clasico')],
            ['category_id' => $accesorios->id, 'name' => 'Cinturón de cuero', 'description' => 'Cinturón de cuero marrón con hebilla metálica dorada.',
                'price' => 24.90, 'precio_oferta' => null, 'stock' => 25, 'destacado' => false, 'image' => $img('cinturon-de-cuero')],
        ];

        foreach ($productos as $p) {
            Producto::updateOrCreate(['name' => $p['name']], $p);
        }
    }
}
