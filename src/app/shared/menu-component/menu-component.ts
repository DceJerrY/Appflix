import { Component, inject } from '@angular/core';
import { MenuEffect } from '../../effects/menu/menu-effect';
import { MenuStore } from '../../stores/menu/menu-store';
import { PrimengModule } from '../../PrimeNG/primeng-module';

@Component({
  imports: [PrimengModule],
  selector: 'shared-menu',
  styles: ``,
  templateUrl: './menu-component.html',
})
export class MenuComponent {

  private effectMenu = inject(MenuEffect);
  storeMenu = inject(MenuStore);

}
