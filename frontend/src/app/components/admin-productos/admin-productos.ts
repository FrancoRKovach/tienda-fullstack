import { Component, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin';
import { ProductoService } from '../../services/producto';

@Component({
  imports: [FormsModule, DecimalPipe],
  selector: 'app-admin-productos',
  styleUrl: './admin-productos.css',
  templateUrl: './admin-productos.html',
})
export class AdminProductos implements OnInit {
  productos = signal<any[]>([]);
  categorias = signal<any[]>([]);

  mostrarForm = signal(false);
  editandoId = signal<number | null>(null);   // null = estamos creando uno nuevo
  guardando = signal(false);
  mensaje = signal('');
  error = signal('');

  form = this.formVacio();
  archivo: File | null = null;

  constructor(private admin: AdminService, private productoService: ProductoService) {}

  ngOnInit() {
    this.cargar();
    this.productoService.getCategorias().subscribe(c => this.categorias.set(c));
  }

  private formVacio() {
    return {
      category_id: null as number | null,
      name: '',
      description: '',
      price: null as number | null,
      precio_oferta: null as number | null,
      stock: 0,
      destacado: false,
    };
  }

  cargar() {
    this.productoService.getProductos().subscribe(p => this.productos.set(p));
  }

  imagen(p: any) {
    return this.productoService.urlImagen(p.image);
  }

  nuevo() {
    this.form = this.formVacio();
    this.archivo = null;
    this.editandoId.set(null);
    this.limpiarAvisos();
    this.mostrarForm.set(true);
  }

  editar(p: any) {
    this.form = {
      category_id: p.category_id,
      name: p.name,
      description: p.description ?? '',
      price: Number(p.price),
      precio_oferta: p.precio_oferta != null ? Number(p.precio_oferta) : null,
      stock: p.stock,
      destacado: !!p.destacado,
    };
    this.archivo = null;
    this.editandoId.set(p.id);
    this.limpiarAvisos();
    this.mostrarForm.set(true);
  }

  cancelar() {
    this.mostrarForm.set(false);
  }

  elegirArchivo(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.archivo = input.files?.[0] ?? null;
  }

  guardar() {
    this.limpiarAvisos();
    this.guardando.set(true);

    const f = this.form;
    const datos = new FormData();
    datos.append('category_id', String(f.category_id ?? ''));
    datos.append('name', f.name);
    datos.append('description', f.description);
    datos.append('price', String(f.price ?? ''));
    datos.append('precio_oferta', f.precio_oferta != null ? String(f.precio_oferta) : '');
    datos.append('stock', String(f.stock ?? 0));
    datos.append('destacado', f.destacado ? '1' : '0');
    if (this.archivo) datos.append('image', this.archivo);

    const id = this.editandoId();
    const peticion = id ? this.admin.editarProducto(id, datos) : this.admin.crearProducto(datos);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mostrarForm.set(false);
        this.mensaje.set(id ? 'Producto actualizado.' : 'Producto creado.');
        this.cargar();
      },
      error: e => {
        this.guardando.set(false);
        this.error.set(this.textoError(e));
      },
    });
  }

  eliminar(p: any) {
    if (!confirm(`¿Eliminar "${p.name}"? Esta acción no se puede deshacer.`)) return;

    this.limpiarAvisos();
    this.admin.eliminarProducto(p.id).subscribe({
      next: () => {
        this.mensaje.set(`Producto "${p.name}" eliminado.`);
        this.cargar();
      },
      error: e => this.error.set(this.textoError(e)),
    });
  }

  private limpiarAvisos() {
    this.mensaje.set('');
    this.error.set('');
  }

  // Si Laravel devuelve errores de validación, los junta en un solo texto
  private textoError(e: any): string {
    if (e.error?.errors) {
      return (Object.values(e.error.errors) as string[][]).flat().join(' ');
    }
    return e.error?.message || 'Ocurrió un error. Inténtalo de nuevo.';
  }
}
