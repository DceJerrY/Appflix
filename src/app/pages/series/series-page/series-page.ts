import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardsComponent } from '../../../components/cards-component/cards-component';
import { SeriesEffects } from '../../../effects/series/series-effects';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { SearchComponent } from '../../../shared/search-component/search-component';
import { SerieStore } from '../../../stores/serie/serie-store';
import { FooterComponent } from '../../../shared/footer-component/footer-component';
import { Nullable } from 'primeng/ts-helpers';

@Component({
  imports: [PrimengModule, FormsModule, CardsComponent, SearchComponent, FooterComponent],
  selector: 'series-page',
  styles: ``,
  templateUrl: './series-page.html',
})
export default class SeriesPage {

  private effectSeries = inject(SeriesEffects);
  private search = signal<string | null>(null);
  store = inject(SerieStore);

  searchSerie(query: string) {
    if (query != '') {
      this.search.update(() => query);
      this.store.getSeachSerie(query);
    } else {
      this.store.getSeriesAll();
    }
  }

  getPage(page: Nullable<number>) {
    if (this.search()) {
      this.store.getSeachSerie(this.search()!, Number(page));
    } else {
      this.store.getSeriesAll(page);
    }
  }
}
