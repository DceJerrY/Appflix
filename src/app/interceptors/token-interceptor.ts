import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  if (req.url.includes('iptv-org.github.io')) {
    return next(req); // no modificar
  }

   req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${environment.token}`
      },
      params:req.params.set('language', 'es-LAT')
    });
  return next(req);
};
