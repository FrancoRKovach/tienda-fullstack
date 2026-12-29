import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  usuario = signal<any | null>(JSON.parse(localStorage.getItem('usuario') || 'null'));
  token = signal<string | null>(localStorage.getItem('token'));
  logueado = computed(() => this.token() !== null);
  esAdmin = computed(() => this.usuario()?.role === 'admin');

  constructor(private http: HttpClient) {
    this.refrescar();
  }

  // Pide al servidor los datos actuales del usuario (por si cambió su rol o venció el token)
  refrescar() {
    if (!this.token()) return;

    this.http.get<any>(`${this.apiUrl}/user`).subscribe({
      next: u => {
        localStorage.setItem('usuario', JSON.stringify(u));
        this.usuario.set(u);
      },
      error: e => {
        if (e.status === 401) this.limpiarSesion();
      },
    });
  }

  login(email: string, password: string) {
    return this.http
      .post<any>(`${this.apiUrl}/login`, { email, password })
      .pipe(tap(r => this.guardarSesion(r)));
  }

  registro(name: string, email: string, password: string) {
    return this.http
      .post<any>(`${this.apiUrl}/register`, { name, email, password })
      .pipe(tap(r => this.guardarSesion(r)));
  }

  logout() {
    const t = this.token();
    this.limpiarSesion();
    if (t) {
      this.http
        .post(`${this.apiUrl}/logout`, {}, { headers: { Authorization: `Bearer ${t}` } })
        .subscribe({ error: () => {} });
    }
  }

  private guardarSesion(r: any) {
    localStorage.setItem('token', r.token);
    localStorage.setItem('usuario', JSON.stringify(r.user));
    this.token.set(r.token);
    this.usuario.set(r.user);
  }

  private limpiarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    this.token.set(null);
    this.usuario.set(null);
  }
}
