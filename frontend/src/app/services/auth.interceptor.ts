import { HttpInterceptorFn } from '@angular/common/http';

// Un interceptor "se mete en el medio" de TODAS las peticiones HTTP.
// Aquí añade el token a las que van a nuestro servidor Laravel,
// así no hay que acordarse de ponerlo en cada llamada.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Se lee de localStorage (y no de AuthService) para evitar una dependencia circular
  const token = localStorage.getItem('token');

  if (token && req.url.startsWith('http://127.0.0.1:8000')) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req);
};
