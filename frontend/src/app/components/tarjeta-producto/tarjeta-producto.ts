import { Component, computed, inject, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

// Tarjeta reutilizable: se usa en el inicio, el catálogo y las ofertas.
@Component({
  imports: [DecimalPipe],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.css',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProducto {
  // El componente padre le pasa el producto: <app-tarjeta-producto [producto]="p" />
  producto = input.required<any>();

  private carrito = inject(CarritoService);
  private productos = inject(ProductoService);

  imagen = computed(() => this.productos.urlImagen(this.producto().image));
  enOferta = computed(() => this.producto().precio_oferta != null);
  precioLista = computed(() => Number(this.producto().price));
  precioFinal = computed(() => Number(this.producto().precio_oferta ?? this.producto().price));
  descuento = computed(() => Math.round((1 - this.precioFinal() / this.precioLista()) * 100));
  agotado = computed(() => this.producto().stock <= 0);
  pocasUnidades = computed(() => this.producto().stock > 0 && this.producto().stock <= 5);

  agregar() {
    this.carrito.agregar(this.producto());
  }
}
