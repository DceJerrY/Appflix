import { CommonModule } from '@angular/common';
import { Component, effect, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Hls from 'hls.js';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { MenuComponent } from '../../shared/menu-component/menu-component';

@Component({
  imports: [MenuComponent, PrimengModule, RouterOutlet, CommonModule],
  selector: 'app-main-page',
  templateUrl: './main-page.html',
})
export default class MainPage  {

  visible = signal(false);

  url:string = 'http://190.61.42.218:9000/play/a01s/index.m3u8';

  videoRef = viewChild<HTMLVideoElement>('video');

  constructor() {
    effect(() => {

      const video = this.videoRef();

      if (!video) return;

      const hls = new Hls();

      hls.loadSource(
        this.url
      );

      hls.attachMedia(video);

    });
  }
  
}
