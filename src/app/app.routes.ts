import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/main-page/main-page')
    },
    {
        path: 'series',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/series-page/series-page')
            },
            {
                path: 'view/:id',
                loadComponent: () => import('./pages/view-serie-page/view-serie-page')
            }
        ]
    },
    {
        path: 'movies',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/movies-page/movies-page')
            }
        ]
    },
    {
        path: 'animes',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/animes-page/animes-page')
            }
        ]

    },
    {
        path: '**',
        redirectTo: ''
    },
];
