import { Routes } from "@angular/router";

export const MOVIES_ROUTES : Routes =[
{
        path: 'movies',
        loadComponent: () => import('../../pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('../../pages/movies/movies-page/movies-page')
            },
            {
                path: 'view/:id',
                loadComponent: () => import('../../pages/movies/view-movie-page/view-movie-page')
            }
        ]
    }
] ;
