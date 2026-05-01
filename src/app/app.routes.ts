import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home Page',
    loadComponent: () => import('./component/content/content').then((m) => m.Content),
  },
  {
    path: 'about',
    title: 'About',
    loadComponent: () => import('./component/about-page/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'favorites',
    title: 'Favorites',
    loadComponent: () => import('./component/favorite-page/favorite-page').then((m) => m.FavoritePage),
  },
  {
    path: 'film/:id',
    title: 'detail',
    loadComponent: () => import('./component/details-page/details-page').then((m) => m.DetailsPage),
  },
  {
    path: '404',
    title: 'Error Page',
    loadComponent: () => import('./component/error-page/error-page').then((m) => m.ErrorPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
