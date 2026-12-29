import { Component, OnInit, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { AdminService } from '../../services/admin';

@Component({
  imports: [DatePipe, DecimalPipe],
  selector: 'app-admin-pedidos',
  styleUrl: './admin-pedidos.css',
  templateUrl: './admin-pedidos.html',
})
export class AdminPedidos implements OnInit {
  pedidos = signal<any[]>([]);
  estados = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];
  cargando = signal(true);
  mensaje = signal('');
  error = signal('');

  constructor(private admin: AdminService) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.admin.pedidos().subscribe({
      next: p => {
        this.pedidos.set(p);
        this.cargando.set(false);
      },
      error: e => {
        this.cargando.set(false);
        this.error.set(e.error?.message || 'No pudimos cargar los pedidos.');
      },
    });
  }

  cambiar(pedido: any, estado: string) {
    this.mensaje.set('');
    this.error.set('');

    this.admin.cambiarEstado(pedido.id, estado).subscribe({
      next: () => {
        this.mensaje.set(`Pedido #${pedido.id} marcado como ${estado}.`);
        this.cargar();
      },
      error: e => {
        this.error.set(e.error?.message || 'No se pudo cambiar el estado.');
        this.cargar();   // vuelve a mostrar el estado real
      },
    });
  }

  // Cambia el estado desde el <select>
  alElegir(pedido: any, evento: Event) {
    this.cambiar(pedido, (evento.target as HTMLSelectElement).value);
  }
}
