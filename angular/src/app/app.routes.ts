import { Routes } from "@angular/router";
// import { Routes } from "@angular/router";

// import { authRoutes } from "./auth/auth.route";
import { homeRoutes } from "./home/home.route";
import { publicRoutes } from "./public/public.route";
import { authGuard } from "./core/guard/auth-guard/auth-guard";
import { guestGuard } from './core/guard/guest.guard'
import { pracRoutes } from './practice/prac.route';
export const routes: Routes = [
  {
    path: "auth",
    // children: authRoutes,
    loadChildren: () => import('./auth/auth.route').then(m => m.authRoutes),
    canActivate: [guestGuard]
  },
  {
    path: "home",
    children: homeRoutes,
    canActivate: [authGuard]

  },
  {
    path: "prac",
    children: pracRoutes,
  },
  {
    path: "credits",
    loadChildren: () => import('./credits/credits.route').then(m => m.creditsRoutes),
    canActivate: [authGuard],
  },
  {
    path: "",
    children: publicRoutes,
  },
  {
    path: '**',
    redirectTo: ""
  }
];

