import { Routes } from '@angular/router';
import { NotAuthenticatedGuard } from '@auth/guards/not-authenticated.guard';
import { linkedSignal } from '@angular/core';

export const routes: Routes = [

  {
    path: 'auth',
    loadChildren: ()=> import('./auth/auth.routes'),
    canMatch: [
      NotAuthenticatedGuard,
      /*() => {
        console.log(' hola mundo');
      }*/
    ]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin-dashboard/admin-dashboard.routes')
  },
  {
    path:'',
    loadChildren: () => import('./store-front/store-front.routes'),
  }

];
