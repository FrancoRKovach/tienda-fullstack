import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  // Dirección del servidor Laravel
  readonly baseUrl = 'http://127.0.0.1:8000';
  private apiUrl = `${this.baseUrl}/api`;

  constructor(private http: HttpClient) {}

  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos`);
  }

  getOfertas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ofertas`);
  }

  getDestacados(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/destacados`);
  }

  getCategorias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/categorias`);
  }

  // En la base de datos se guarda la ruta ("img/productos/gorra.svg");
  // aquí se convierte en una dirección completa para el <img>.
  urlImagen(ruta: string | null): string | null {
    return ruta ? `${this.baseUrl}/${ruta}` : null;
  }
}
