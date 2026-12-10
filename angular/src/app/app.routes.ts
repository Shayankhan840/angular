import { Routes } from "@angular/router";
// import { Routes } from "@angular/router";

import { authRoutes } from "./auth/auth.route";
import { homeRoutes } from "./home/home.route";
import { publicRoutes } from "./public/public.route";

export const routes: Routes = [
  {
    path: "auth",
    children: authRoutes,
  },
  {
    path: "home",
    children: homeRoutes,
  },
  {
    path: "public",
    children: publicRoutes,
  },
];

