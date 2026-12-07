import { Component, signal } from '@angular/core';
import { MenuComponent } from '../../shared/menu-component/menu-component';
import { RouterOutlet } from '@angular/router';
import { PrimengModule } from '../../PrimeNG/primeng-module';

@Component({
  imports: [MenuComponent, PrimengModule, RouterOutlet],
  selector: 'app-main-page',
  styles: ``,
  templateUrl: './main-page.html',
})
export default class MainPage {
  visible = signal(false);
}
