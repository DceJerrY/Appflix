import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Hls from 'hls.js';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { MenuComponent } from '../../shared/menu-component/menu-component';

@Component({
  imports: [MenuComponent, PrimengModule, RouterOutlet, CommonModule],
  selector: 'app-main-page',
  templateUrl: './main-page.html',
})
export default class MainPage {
  
  visible = signal(false);
 
}
