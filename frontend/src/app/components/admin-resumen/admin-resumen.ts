import { Component, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-admin-resumen',
  styleUrl: './admin-resumen.css',
  templateUrl: './admin-resumen.html',
})
export class AdminResumen implements OnInit {
  datos = signal<any | null>(null);
  error = signal('');

  constructor(private admin: AdminService) {}

  ngOnInit() {
    this.admin.resumen().subscribe({
      next: d => this.datos.set(d),
      error: e => this.error.set(e.error?.message || 'No pudimos cargar el resumen.'),
    });
  }
}
