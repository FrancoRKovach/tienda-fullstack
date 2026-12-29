# MiTienda

Tienda online de práctica hecha con **Laravel** (API), **Angular** (interfaz) y **MySQL**.

## Qué incluye

- Inicio con carrusel, categorías, ofertas y productos destacados
- Catálogo con fotos y filtro por categoría, y página de ofertas
- Carrito de compras
- Registro e inicio de sesión (Laravel Sanctum)
- Pedidos guardados en MySQL, con descuento de stock e historial "Mis pedidos"
- Panel de administración (rol `admin`): resumen, CRUD de productos con foto y gestión de pedidos

## Tecnologías

| Parte | Tecnología |
|---|---|
| Backend | Laravel 11, PHP 8.2, Sanctum |
| Frontend | Angular (standalone components, signals) |
| Base de datos | MySQL (XAMPP) |

## Cómo ejecutarlo

Requisitos: PHP 8.2+, Composer, Node.js, MySQL (por ejemplo con XAMPP).

### 1. Base de datos
Crea una base de datos vacía llamada `tienda_db` en MySQL.

### 2. Backend (puerto 8000)
```bash
cd backend
composer install
cp .env.example .env        # en PowerShell: Copy-Item .env.example .env
php artisan key:generate
```
Edita `.env` y revisa estos valores (con XAMPP el usuario es `root` y no hay contraseña):
```
DB_CONNECTION=mysql
DB_DATABASE=tienda_db
DB_USERNAME=root
DB_PASSWORD=
```
Luego:
```bash
php artisan migrate
php artisan db:seed --class=TiendaSeeder
php artisan serve
```

### 3. Frontend (puerto 4200)
```bash
cd frontend
npm install
npx ng serve
```
Abre http://localhost:4200

### 4. Crear un administrador
Regístrate desde la web y luego, en `backend`:
```bash
php artisan tinker --execute="App\Models\User::where('email','TU_EMAIL')->update(['role'=>'admin']);"
```
Cierra sesión y vuelve a entrar: aparecerá "Administración" en el menú.

## Estructura

```
tienda/
├── backend/    API Laravel (rutas en routes/api.php)
└── frontend/   Aplicación Angular (src/app)
```

## Notas

- Las fotos de ejemplo son ilustraciones vectoriales (`backend/public/img/productos`).
- Los textos comerciales (envío gratis, cuotas, etc.) son de relleno.
- El precio de cada compra lo calcula el servidor, nunca el navegador.
