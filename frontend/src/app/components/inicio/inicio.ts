import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { AuthService } from '../../services/auth';
import { Carrusel } from '../carrusel/carrusel';
import { TarjetaProducto } from '../tarjeta-producto/tarjeta-producto';

@Component({
  imports: [RouterLink, Carrusel, TarjetaProducto],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio implements OnInit {
  ofertas = signal<any[]>([]);
  destacados = signal<any[]>([]);
  categorias = signal<any[]>([]);
  error = signal(false);

  constructor(private productoService: ProductoService, public auth: AuthService) {}

  ngOnInit() {
    // Tres peticiones a Laravel: cada una llena su signal cuando llega la respuesta
    this.productoService.getOfertas().subscribe({
      next: d => this.ofertas.set(d),
      error: () => this.error.set(true),
    });
    this.productoService.getDestacados().subscribe({
      next: d => this.destacados.set(d),
      error: () => this.error.set(true),
    });
    this.productoService.getCategorias().subscribe({
      next: d => this.categorias.set(d),
      error: () => this.error.set(true),
    });
  }
}
