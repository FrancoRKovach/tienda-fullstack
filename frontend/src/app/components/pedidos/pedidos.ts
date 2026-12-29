import { Component, OnInit, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoService } from '../../services/pedido';
import { ProductoService } from '../../services/producto';
import { AuthService } from '../../services/auth';

@Component({
  imports: [RouterLink, DatePipe, DecimalPipe],
  selector: 'app-pedidos',
  styleUrl: './pedidos.css',
  templateUrl: './pedidos.html',
})
export class Pedidos implements OnInit {
  pedidos = signal<any[]>([]);
  estado = signal<'cargando' | 'ok' | 'error'>('cargando');

  constructor(
    private pedidoService: PedidoService,
    private productoService: ProductoService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    // Sin sesión no hay nada que pedir al servidor
    if (!this.auth.logueado()) return;

    this.pedidoService.getPedidos().subscribe({
      next: datos => {
        this.pedidos.set(datos);
        this.estado.set('ok');
      },
      error: err => {
        console.error('Error al cargar pedidos', err);
        this.estado.set('error');
      },
    });
  }

  imagen(producto: any) {
    return this.productoService.urlImagen(producto?.image);
  }
}
