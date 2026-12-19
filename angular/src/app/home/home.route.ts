import { Routes, CanActivateFn } from '@angular/router';

import { Home } from './home';
import { authGuard } from '../core/guard/auth-guard/auth-guard'
export const homeRoutes: Routes = [
    {
        path: '',
        component: Home,
    }
];