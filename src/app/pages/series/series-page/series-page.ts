import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { SeriesServices } from '../../../services/series/series-services';
import { CardsComponent } from '../../../components/cards-component/cards-component';

@Component({
  imports: [PrimengModule, FormsModule, CardsComponent],
  selector: 'series-page',
  styles: ``,
  templateUrl: './series-page.html',
})
export default class SeriesPage {

  private service = inject(SeriesServices);
 
   rxCargaCard = rxResource({
    stream: () => this.service.getAllSeries(),
  });

 
}
