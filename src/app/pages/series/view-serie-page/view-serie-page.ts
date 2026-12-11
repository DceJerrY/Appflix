import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { InfoCardComponent } from '../../../components/info-card-component/info-card-component';
import { SeriesServices } from '../../../services/series/series-services';
import { PrimengModule } from '../../../PrimeNG/primeng-module';

@Component({
  imports: [InfoCardComponent,PrimengModule],
  selector: 'view-serie-page',
  styles: ``,
  templateUrl: './view-serie-page.html',
})
export default class ViewSeriePage {
  private service = inject(SeriesServices);
  private route = inject(ActivatedRoute);

  rxInfoCard = rxResource({
    stream: () => this.service.getOneSerie(Number(this.route.snapshot.paramMap.get('id')))
  })
}
