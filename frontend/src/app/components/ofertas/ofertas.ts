import { Component, OnInit, computed, signal } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { TarjetaProducto } from '../tarjeta-producto/tarjeta-producto';

@Component({
  imports: [TarjetaProducto],
  selector: 'app-ofertas',
  styleUrl: './ofertas.css',
  templateUrl: './ofertas.html',
})
export class Ofertas implements OnInit {
  productos = signal<any[]>([]);
  estado = signal<'cargando' | 'ok' | 'error'>('cargando');

  // Porcentaje de descuento de un producto
  private descuento(p: any) {
    return Math.round((1 - Number(p.precio_oferta) / Number(p.price)) * 100);
  }

  // Mayor descuento disponible (para el banner)
  maxDescuento = computed(() =>
    Math.max(0, ...this.productos().map(p => this.descuento(p)))
  );

  // Los de mayor descuento primero
  ordenados = computed(() =>
    [...this.productos()].sort((a, b) => this.descuento(b) - this.descuento(a))
  );

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.productoService.getOfertas().subscribe({
      next: datos => {
        this.productos.set(datos);
        this.estado.set('ok');
      },
      error: err => {
        console.error('Error al cargar ofertas', err);
        this.estado.set('error');
      },
    });
  }
}
