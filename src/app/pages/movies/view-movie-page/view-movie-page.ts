import { Component, inject } from '@angular/core';
import { InfoCardComponent } from '../../../components/info-card-component/info-card-component';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { SeriesServices } from '../../../services/series/series-services';
import { MoviesServices } from '../../../services/movies/movies-services';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [PrimengModule],
  selector: 'view-movie-page',
  styles: ``,
  templateUrl: './view-movie-page.html',
})
export default class ViewMoviePage {
  
  private sanitizer = inject(DomSanitizer);
  private service = inject(MoviesServices);
  private route = inject(ActivatedRoute);

  private id =Number(this.route.snapshot.paramMap.get('id'))

  rxInfoCard = rxResource({
    stream: () => this.service.getOneMovie(this.id)
  })

   
  loadPageVideoLa():SafeResourceUrl {
    console.log(`${environment.url_video_la}/movie/${this.id}`);
    return this.sanitizer.bypassSecurityTrustResourceUrl(`${environment.url_video_la}movie/${this.id}`);
  }

  loadPageFacelity():SafeResourceUrl {
    console.log(`${environment.url_facility}pelicula/${this.id}`);
    return this.sanitizer.bypassSecurityTrustResourceUrl(`${environment.url_facility}pelicula/${this.id}`);
  }
}
