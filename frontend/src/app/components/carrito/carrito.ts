import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito';
import { AuthService } from '../../services/auth';
import { PedidoService } from '../../services/pedido';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-carrito',
  styleUrl: './carrito.css',
  templateUrl: './carrito.html',
})
export class Carrito {
  enviando = signal(false);
  error = signal('');
  pedidoCreado = signal<any | null>(null);   // se llena cuando la compra sale bien

  constructor(
    public carrito: CarritoService,
    public auth: AuthService,
    private pedidos: PedidoService,
    private router: Router
  ) {}

  finalizar() {
    // Sin sesión no se puede comprar: se lleva al usuario a iniciar sesión
    if (!this.auth.logueado()) {
      this.router.navigate(['/login']);
      return;
    }

    this.error.set('');
    this.enviando.set(true);

    const items = this.carrito.items().map(i => ({ producto_id: i.id, cantidad: i.cantidad }));

    this.pedidos.crearPedido(items).subscribe({
      next: pedido => {
        this.pedidoCreado.set(pedido);
        this.carrito.vaciar();
        this.enviando.set(false);
      },
      error: e => {
        this.enviando.set(false);
        this.error.set(
          e.status === 401
            ? 'Tu sesión venció. Vuelve a iniciar sesión.'
            : e.error?.message || 'No pudimos crear el pedido. Inténtalo de nuevo.'
        );
      },
    });
  }
}
