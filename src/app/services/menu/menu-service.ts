import { Service } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Observable, of } from 'rxjs';

@Service()
export class MenuService {

    private _menu: MenuItem[] = [
        {
            label: 'Animes',
            icon: 'pi pi-cloud',
            items: [
                {
                    label: 'Latanime',
                    icon: 'pi pi-desktop',
                    routerLink: '/animes/latanime'
                },
            ]
        },
        {
            label: 'Series',
            icon: 'pi pi-cloud',
            items: [
                {
                    label: 'Todas',
                    icon: 'pi pi-desktop',
                    command: () => {
                        window.location.href = '/series';
                    }
                },
                {
                    label: 'Series Biblicas',
                    icon: 'pi pi-desktop',
                     command: () => {
                        window.location.href = '/series/biblicas';
                    }
                },
            ]
        },
        {
            label: 'Peliculas',
            icon: 'pi pi-cloud',
            items: [
                {
                    label: 'Todas',
                    icon: 'pi pi-desktop',
                    routerLink: '/movies/'
                },
                {
                    label: 'Categorias',
                    icon: 'pi pi-desktop',
                    routerLink: '/movies/category'
                },
            ]
        },
    ];

    getMenu(): Observable<MenuItem[]> {
        return of(this._menu);
    }

}
