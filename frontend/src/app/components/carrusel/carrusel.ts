import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto';

interface Slide {
  etiqueta: string;
  titulo: string;
  texto: string;
  boton: string;
  enlace: string;
  clase: string;       // define el color de fondo (ver carrusel.css)
  productos: any[];    // productos que se muestran a la derecha
}

@Component({
  imports: [RouterLink],
  selector: 'app-carrusel',
  styleUrl: './carrusel.css',
  templateUrl: './carrusel.html',
})
export class Carrusel {
  // Los datos llegan desde la página de inicio (que los pide a la base de datos)
  ofertas = input<any[]>([]);
  destacados = input<any[]>([]);

  actual = signal(0);
  private pausado = false;

  private productos = inject(ProductoService);

  slides = computed<Slide[]>(() => {
    const descuentos = this.ofertas().map(p =>
      Math.round((1 - Number(p.precio_oferta) / Number(p.price)) * 100)
    );
    const maximo = Math.max(0, ...descuentos);

    return [
      {
        etiqueta: 'Nueva temporada',
        titulo: 'Estilo para cada día',
        texto: 'Ropa, calzado y accesorios para renovar tu look, con 3 cuotas sin interés.',
        boton: 'Ver catálogo',
        enlace: '/catalogo',
        clase: 'azul',
        productos: this.destacados().slice(0, 3),
      },
      {
        etiqueta: 'Ofertas de la semana',
        titulo: `Hasta ${maximo}% OFF`,
        texto: 'Aprovecha los descuentos en zapatillas, sudaderas y accesorios. Stock limitado.',
        boton: 'Ver ofertas',
        enlace: '/ofertas',
        clase: 'naranja',
        productos: this.ofertas().slice(0, 3),
      },
      {
        etiqueta: 'Envío gratis',
        titulo: 'En compras desde $80',
        texto: 'Compra online y recíbelo en tu casa. Cambios sin costo durante 30 días.',
        boton: 'Empezar a comprar',
        enlace: '/catalogo',
        clase: 'oscuro',
        productos: this.destacados().slice(3, 6),
      },
    ];
  });

  constructor() {
    // Cada 5 segundos pasa a la siguiente diapositiva (salvo que el ratón esté encima)
    const temporizador = setInterval(() => {
      if (!this.pausado) this.siguiente();
    }, 5000);
    inject(DestroyRef).onDestroy(() => clearInterval(temporizador));
  }

  siguiente() {
    this.actual.set((this.actual() + 1) % this.slides().length);
  }

  anterior() {
    const total = this.slides().length;
    this.actual.set((this.actual() - 1 + total) % total);
  }

  ir(i: number) {
    this.actual.set(i);
  }

  pausar(valor: boolean) {
    this.pausado = valor;
  }

  imagen(p: any) {
    return this.productos.urlImagen(p.image);
  }
}
