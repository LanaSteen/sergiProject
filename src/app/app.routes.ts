import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path : "",
    redirectTo : "cars",
    pathMatch : "full"

  },
  {
  path : "details",
  loadComponent : () => import("./details/details").then(m => m.Details),
  canActivate : [authGuard]


  },
  {
    path : "cars",
    loadComponent : () => import("./cars/cars").then(m => m.Cars)

  },
  {
    path : "login",
    loadComponent : () => import("./login/login").then(m => m.Login)


  },

  {
    path : "register",
    loadComponent : () => import("./register/register").then(m => m.Register)

  }
];
