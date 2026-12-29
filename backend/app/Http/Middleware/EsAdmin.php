<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Guardia extra: deja pasar solo a usuarios con rol "admin".
// Se usa DESPUÉS de auth:sanctum, que ya comprobó que hay sesión.
class EsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || $request->user()->role !== 'admin') {
            return response()->json(['message' => 'Acceso solo para administradores'], 403);
        }

        return $next($request);
    }
}
