import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
   req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${environment.token}`
      },
      params:req.params.set('language', 'es-LAT')
    });
  return next(req);
};
