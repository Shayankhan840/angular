import { Routes } from '@angular/router';

import { Auth } from './auth';
import { Login } from './login/login';
import { Register } from './register/register';
import { ForgetPassword } from './forget-password/forget-password';
import { VerificationCode } from './verification-code/verification-code';
export const authRoutes: Routes = [
    {
        path: '',
        component: Auth,
        children: [
            {
                path: '',
                component: Login
            },
            {
                path: 'register',
                component: Register
            },
            {
                path: 'forgot',
                component: ForgetPassword
            },
            {
                path: 'verify',
                component: VerificationCode
            }
        ]
    }
];