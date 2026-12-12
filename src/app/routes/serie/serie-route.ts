import { Routes } from "@angular/router";

export const SERIES_ROUTES: Routes = [
    {
        path: 'series',
        loadComponent: () => import('../../pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('../../pages/series/series-page/series-page')
            },
            {
                path: 'biblicas',
                loadComponent: () => import('../../pages/series/religion-page/religion-page')
            },
            {
                path: 'biblicas/view/:id',
                loadComponent: () => import('../../pages/series/view-religion-page/view-religion-page')
            },
            {
                path: 'view/:id',
                loadComponent: () => import('../../pages/series/view-serie-page/view-serie-page')
            },
            {
                path: 'watch/:id/:temp/:ep',
                loadComponent: () => import('../../pages/series/watch-serie-page/watch-serie-page')
            }
        ]
    },
];
