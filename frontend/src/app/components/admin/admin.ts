import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Contenedor del panel: muestra la barra de pestañas y, debajo,
// la pantalla hija que corresponda a la ruta (resumen, productos o pedidos).
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {}
