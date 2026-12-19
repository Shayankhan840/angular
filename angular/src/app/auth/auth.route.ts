import { Routes, CanActivateFn } from '@angular/router';

import { Auth } from './auth';
import { Login } from './login/login';
// import { Register } from './register/register';
// import { ForgetPassword } from './forget-password/forget-password';
// import { VerificationCode } from './verification-code/verification-code';
// import { authGuard } from './../core/guard/auth-guard/auth-guard';

export const  authRoutes: Routes = [
    {
        path: '',
        component: Auth,
        children: [
            {
                path: '',
                component: Login,
                // canActivate: [authGuard]
            },
            {
                path: 'register',
                loadComponent: () => import('./register/register').then(m => m.Register)
            },
            {
                path: 'forgot',
                loadComponent: () => import('./forget-password/forget-password').then(m => m.ForgetPassword)
                // component: ForgetPassword
            },
            {
                path: 'verify',
                loadComponent: () => import('./verification-code/verification-code').then(m => m.VerificationCode)
                // component: VerificationCode
            }
        ]
    }
];