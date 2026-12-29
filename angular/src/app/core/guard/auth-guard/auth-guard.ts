import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core'
import { AuthService } from './../../../auth/auth.service';
// import { routes } from './../../../app.routes';
import { ToastrService } from '@iqx-limited/ngx-toastr';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router)
  const toastr = inject(ToastrService);
  console.log('auth guard called');


  if (authService.isAuthenticated()) {
    console.log('user authenticated');
    return true;
  }


  console.log("isn't authenticated");

  toastr.error('please login first');
  return router.createUrlTree(["/auth"]);
};
