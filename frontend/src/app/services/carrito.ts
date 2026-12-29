import { Injectable, computed, signal } from '@angular/core';

export interface ItemCarrito {
    id: number;
    name: string;
    price: number;
    cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
    items = signal<ItemCarrito[]>([]);

    cantidadTotal = computed(() =>
    this.items().reduce((suma, item) => suma + item.cantidad, 0)
    );

    total = computed(() =>
    this.items().reduce((suma, item) => suma + item.price * item.cantidad, 0)
    );

    agregar(producto: any) {
        const actuales = this.items();
        const existente = actuales.find(i => i.id === producto.id);

    if (existente) {
        this.items.set(
        actuales.map(i => i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i)
    );
    } else {
        this.items.set([
        ...actuales,
        { id: producto.id, name: producto.name, price: Number(producto.precio_oferta ?? producto.price), cantidad: 1 },
        ]);
    }
}

    quitar(id: number) {
        this.items.set(this.items().filter(i => i.id !== id));
}

    vaciar() {
        this.items.set([]);
    }
}