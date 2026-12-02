import { Component, inject } from '@angular/core';
import { SeriesServices } from '../../../services/series/series-services';
import { ActivatedRoute } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment.development';

@Component({
  imports: [PrimengModule],
  selector: 'app-watch-serie-page',
  styles: ``,
  templateUrl: './watch-serie-page.html',
})
export default class WatchSeriePage {
  private sanitizer = inject(DomSanitizer);
  private service = inject(SeriesServices);
  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));
  temp = Number(this.route.snapshot.paramMap.get('temp'));
  ep = Number(this.route.snapshot.paramMap.get('ep'));

  rxEpisodes = rxResource({
    stream: () => {
      return this.service.getEpisodes(this.id, this.temp, this.ep);
    }
  })

  
  loadPageVideoLa():SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`${environment.url_video_la}${this.id}/${this.temp}/${this.ep}`);
  }

  loadPageFacelity():SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`${environment.url_facility}${this.id}/${this.temp}/${this.ep}`);
  }
}
