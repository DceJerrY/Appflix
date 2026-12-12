import { Routes } from '@angular/router';
import { MOVIES_ROUTES } from './routes/movie/movie-route';
import { SERIES_ROUTES } from './routes/serie/serie-route';
import { ANIME_ROUTES } from './routes/anime/anime-route';
import { CHANNEL_ROUTES } from './routes/channel/channel-route';

export const routes: Routes = [
    ...ANIME_ROUTES,
    ...CHANNEL_ROUTES,
    ...MOVIES_ROUTES,
    ...SERIES_ROUTES,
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
        path: '**',
        redirectTo: 'channel'
    },
];
