import { Routes } from "@angular/router";

export const ANIME_ROUTES : Routes =[
 {
        path: 'animes',
        loadComponent: () => import('../../pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('../../pages/animes/animes-page/animes-page')
            }
        ]

    },
] ;