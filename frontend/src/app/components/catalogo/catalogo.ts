import { Component, OnInit, computed, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { TarjetaProducto } from '../tarjeta-producto/tarjeta-producto';

@Component({
  imports: [TarjetaProducto],
  selector: 'app-catalogo',
  styleUrl: './catalogo.css',
  templateUrl: './catalogo.html',
})
export class Catalogo implements OnInit {
  productos = signal<any[]>([]);
  estado = signal<'cargando' | 'ok' | 'error'>('cargando');
  categoriaActiva = signal('Todas');

  // Lista de categorías sacada de los propios productos
  categorias = computed(() => [
    'Todas',
    ...new Set(this.productos().map(p => p.category?.name)),
  ]);

  // Productos que se muestran según la categoría elegida
  filtrados = computed(() =>
    this.categoriaActiva() === 'Todas'
      ? this.productos()
      : this.productos().filter(p => p.category?.name === this.categoriaActiva())
  );

  constructor(private productoService: ProductoService, private route: ActivatedRoute) {}

  ngOnInit() {
    // Si se llega desde el inicio con /catalogo?categoria=Ropa, se filtra de entrada
    const categoria = this.route.snapshot.queryParamMap.get('categoria');
    if (categoria) {
      this.categoriaActiva.set(categoria);
    }

    this.productoService.getProductos().subscribe({
      next: datos => {
        this.productos.set(datos);
        this.estado.set('ok');
      },
      error: err => {
        console.error('Error al cargar productos', err);
        this.estado.set('error');
      },
    });
  }
}
