import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Solo se envía qué producto y cuántas unidades.
  // El precio lo calcula Laravel desde la base de datos (así nadie puede manipularlo).
  crearPedido(items: { producto_id: number; cantidad: number }[]): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/pedidos`, { items });
  }

  getPedidos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/pedidos`);
  }
}
