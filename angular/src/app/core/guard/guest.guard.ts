import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core'
// import { routes } from './../../../app.routes';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AuthService } from '../../auth/auth.service';

export const guestGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router)
    const toastr = inject(ToastrService);
    console.log('guest guard called');


    if (authService.isAuthenticated()) {

        toastr.error('you are already login');
        return router.createUrlTree(["/home"]);

    }

    console.log("isn't authenticated");
    return true;
};


