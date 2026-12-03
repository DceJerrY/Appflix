import { inject, Service, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenuService } from '../../services/menu/menu-service';

@Service()
export class MenuStore {

    private _menu = signal<MenuItem[]>([]);
    private serviceMenu = inject(MenuService);

    menu = this._menu.asReadonly();

    getMenu(){
        this.serviceMenu.getMenu().subscribe({
            next: (dataResult) => this._menu.update(()=> [...dataResult]),
            error: (error)=> console.log(error)
        })
    }
}
