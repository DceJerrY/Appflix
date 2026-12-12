import { Routes } from "@angular/router";

export const CHANNEL_ROUTES: Routes = [
    {
        path: 'channel',
        loadComponent: () => import('../../pages/main-page/main-page'),
        children: [
            {
                path: '',
                loadComponent: () => import('../../pages/tvs/view-tvs-page/view-tvs-page')
            }
        ]
    },
];