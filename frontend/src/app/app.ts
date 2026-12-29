import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CarritoService } from './services/carrito';
import { AuthService } from './services/auth';


@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  anio = new Date().getFullYear();
  constructor(public carrito: CarritoService, public auth: AuthService) {}
}
