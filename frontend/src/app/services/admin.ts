import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://127.0.0.1:8000/api/admin';

  constructor(private http: HttpClient) {}

  resumen(): Observable<any> {
    return this.http.get<any>(`${this.api}/resumen`);
  }

  // Los productos se envían como FormData porque pueden incluir un archivo (la foto)
  crearProducto(datos: FormData): Observable<any> {
    return this.http.post<any>(`${this.api}/productos`, datos);
  }

  editarProducto(id: number, datos: FormData): Observable<any> {
    // PHP no lee archivos en peticiones PUT, así que se envía un POST
    // con el campo especial _method=PUT que Laravel entiende.
    datos.append('_method', 'PUT');
    return this.http.post<any>(`${this.api}/productos/${id}`, datos);
  }

  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.api}/productos/${id}`);
  }

  pedidos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/pedidos`);
  }

  cambiarEstado(id: number, estado: string): Observable<any> {
    return this.http.patch<any>(`${this.api}/pedidos/${id}`, { estado });
  }
}
