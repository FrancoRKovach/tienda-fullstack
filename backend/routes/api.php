<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductoController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PedidoController;
use App\Http\Controllers\Api\CategoriaController;
use App\Http\Controllers\Api\Admin\ProductoAdminController;
use App\Http\Controllers\Api\Admin\PedidoAdminController;
use App\Http\Controllers\Api\Admin\ResumenAdminController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/productos', [ProductoController::class, 'index']);
Route::get('/ofertas', [ProductoController::class, 'ofertas']);
Route::get('/destacados', [ProductoController::class, 'destacados']);
Route::get('/categorias', [CategoriaController::class, 'index']);

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/pedidos', [PedidoController::class, 'index']);
    Route::post('/pedidos', [PedidoController::class, 'store']);
});

// ---------- PANEL DE ADMINISTRACIÓN ----------
// Doble guardia: auth:sanctum (¿hay sesión?) y admin (¿es administrador?)
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/resumen', [ResumenAdminController::class, 'index']);

    Route::post('/productos', [ProductoAdminController::class, 'store']);
    Route::put('/productos/{producto}', [ProductoAdminController::class, 'update']);
    Route::delete('/productos/{producto}', [ProductoAdminController::class, 'destroy']);

    Route::get('/pedidos', [PedidoAdminController::class, 'index']);
    Route::patch('/pedidos/{pedido}', [PedidoAdminController::class, 'cambiarEstado']);
});