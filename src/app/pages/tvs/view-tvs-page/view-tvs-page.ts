import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import Hls from 'hls.js';
import { TvEntity } from '../../../entitys/tv/tv-entity';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { TvService } from '../../../services/tv/tv-service';

@Component({
  imports: [PrimengModule,  CommonModule],
  selector: 'app-view-tvs-page',
  templateUrl: './view-tvs-page.html',
})
export default class ViewTvsPage {

  private service = inject(TvService);

  rxLoadChannel = rxResource({
    stream: () => this.service.listChannel()
  })

  videoPlayer = viewChild.required<ElementRef<HTMLVideoElement>>('videoPlayer');

  seleccionarCanal(channel: TvEntity) {
    console.table( channel);
    const video = this.videoPlayer().nativeElement;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(channel.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play();
      });

    } else if (
      video.canPlayType('application/vnd.apple.mpegurl')
    ) {
      video.src = channel.url;
      video.play();

    } else {

      console.error('HLS no soportado');
    }
  }


}
