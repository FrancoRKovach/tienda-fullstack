import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Catalogo } from './components/catalogo/catalogo';
import { Ofertas } from './components/ofertas/ofertas';
import { Carrito } from './components/carrito/carrito';
import { Login } from './components/login/login';
import { Pedidos } from './components/pedidos/pedidos';
import { Admin } from './components/admin/admin';
import { AdminResumen } from './components/admin-resumen/admin-resumen';
import { AdminProductos } from './components/admin-productos/admin-productos';
import { AdminPedidos } from './components/admin-pedidos/admin-pedidos';
import { adminGuard } from './services/admin.guard';

export const routes: Routes = [
    { path: '', component: Inicio },
    { path: 'catalogo', component: Catalogo },
    { path: 'ofertas', component: Ofertas },
    { path: 'carrito', component: Carrito },
    { path: 'pedidos', component: Pedidos },
    { path: 'login', component: Login, data: { modo: 'login' } },
    { path: 'registro', component: Login, data: { modo: 'registro' } },

    // Panel de administración: solo entra quien pase el guard.
    // "children" son rutas hijas que se muestran dentro del <router-outlet> de Admin.
    {
        path: 'admin',
        component: Admin,
        canActivate: [adminGuard],
        children: [
            { path: '', component: AdminResumen },
            { path: 'productos', component: AdminProductos },
            { path: 'pedidos', component: AdminPedidos },
        ],
    },

    { path: '**', redirectTo: '' },
];
