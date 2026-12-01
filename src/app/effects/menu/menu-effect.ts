import { effect, inject, Service } from '@angular/core';
import { MenuStore } from '../../stores/menu/menu-store';

@Service()
export class MenuEffect {

    private storeMenu = inject(MenuStore);

    private readonly getMenu = effect(() => {
        this.storeMenu.getMenu();
    })
}
