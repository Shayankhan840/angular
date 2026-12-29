import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, EMPTY, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AuthService } from '../../auth/auth.service';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isFullUrl = req.url.startsWith('http://') || req.url.startsWith('https://');
  if (isFullUrl && !req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const toast = inject(ToastrService);
  const router = inject(Router);
  const authService = inject(AuthService);
  // 1. Prepend baseUrl automatically if a relative path like '/auth/sign-in' is passed
  const url = req.url.startsWith(environment.apiUrl) ? req.url : `${environment.apiUrl}${req.url}`;

  // 2. Clone the request to attach baseUrl and withCredentials globally
  const modifiedReq = req.clone({
    url,
    withCredentials: true,
  });

  // 3. Pass the request forward and handle 401 errors globally
  return next(modifiedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('/auth/sign-in')) {
        if (!req.url.includes('/auth/sign-out')) {
          toast.error('Your session has expired. Please log in again.');
        }
        authService.setUser(null);
        router.navigate(['/auth']);
        return EMPTY;
      }

      const message = error.error?.message || 'Something went wrong!';
      return throwError(() => new Error(message));
    }),
  );
};
