import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/tvs/view-tvs-page/view-tvs-page')
            }
        ]
    },
    {
        path: 'channel',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/tvs/view-tvs-page/view-tvs-page')
            }
        ]
    },
    {
        path: 'series',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/series/series-page/series-page')
            },
            {
                path: 'view/:id',
                loadComponent: () => import('./pages/series/view-serie-page/view-serie-page')
            },
            {
                path: 'watch/:id/:temp/:ep',
                loadComponent: () => import('./pages/series/watch-serie-page/watch-serie-page')
            }
        ]
    },
    {
        path: 'movies',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/movies/movies-page/movies-page')
            },
            {
                path: 'view/:id',
                loadComponent: () => import('./pages/movies/view-movie-page/view-movie-page')
            }
        ]
    },
    {
        path: 'animes',
        loadComponent: () => import('./pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/animes/animes-page/animes-page')
            }
        ]

    },
    {
        path: '**',
        redirectTo: 'channel'
    },
];
