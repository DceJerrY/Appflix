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
    ];

    getMenu(): Observable<MenuItem[]> {
        return of(this._menu);
    }

}
