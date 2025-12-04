import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/product-list.component')
        .then(m => m.ProductListComponent)
  },

  {
    path: 'products/:productId',
    loadComponent: () =>
      import('./pages/products/product-details.component')
        .then(m => m.ProductDetailsComponent)
  },

];
