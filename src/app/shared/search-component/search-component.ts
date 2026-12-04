import { Component, inject, output } from '@angular/core';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { SeriesServices } from '../../services/series/series-services';

@Component({
  imports: [PrimengModule],
  selector: 'search-component',
  styles: ``,
  templateUrl: './search-component.html',
})
export class SearchComponent {
  outQuery = output<string>();
  private service = inject(SeriesServices);

  getSearchSerie(query: string) {
    this.outQuery.emit(query);
  }
}
