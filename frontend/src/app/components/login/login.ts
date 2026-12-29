import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  modo = signal<'login' | 'registro'>('login');
  error = signal('');
  name = '';
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    route: ActivatedRoute
  ) {
    this.modo.set(route.snapshot.data['modo']);
  }

  enviar() {
    this.error.set('');
    const peticion =
      this.modo() === 'login'
        ? this.auth.login(this.email, this.password)
        : this.auth.registro(this.name, this.email, this.password);

    peticion.subscribe({
      next: () => this.router.navigate(['/']),
      error: (e) => this.error.set(e.error?.message || 'Ocurrió un error'),
    });
  }
}
