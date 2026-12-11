import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { MenuComponent } from '../../shared/menu-component/menu-component';
import { TvService } from '../../services/tv/tv-service';
import { CommonModule } from '@angular/common';

@Component({
  imports: [MenuComponent, PrimengModule, RouterOutlet, CommonModule],
  selector: 'app-main-page',
  templateUrl: './main-page.html',
})
export default class MainPage {
  service = inject(TvService); 
  visible = signal(false);
}
