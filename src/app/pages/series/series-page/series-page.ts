import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardsComponent } from '../../../components/cards-component/cards-component';
import { SeriesEffects } from '../../../effects/series/series-effects';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { SearchComponent } from '../../../shared/search-component/search-component';
import { SerieStore } from '../../../stores/serie/serie-store';
import { FooterComponent } from '../../../shared/footer-component/footer-component';
import { Nullable } from 'primeng/ts-helpers';
import { FilterComponent } from '../../../shared/filter-component/filter-component';
import { FilterServices } from '../../../services/filter/filter-services';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [PrimengModule, FormsModule, CardsComponent, SearchComponent, FooterComponent, FilterComponent],
  selector: 'series-page',
  styles: ``,
  templateUrl: './series-page.html',
})
export default class SeriesPage {

  private effectSeries = inject(SeriesEffects);
  private search = signal<string | null>(null);
  private filter = signal<string | null>(null);
  private tab = signal<number>(0);
  private tv = signal<string>("tv");
  private service = inject(FilterServices);
  store = inject(SerieStore);
  url = signal<string>("/series/view")

  rxLoadFilter = rxResource({
    stream: () => this.service.getFilters(this.tv())
  });

  searchSerie(query: string) {
    if (query != '') {
      this.search.update(() => query);
      this.store.getSeachSerie(query);
    } else {
      this.store.getSeriesAll();
    }
  }

  filterSerie(idsGeneres: string) {
    if (idsGeneres != '') {
      this.filter.update(() => idsGeneres);
      this.store.getSerieByFilter(idsGeneres);
    } else {
      this.store.getSeriesAll();
    }
  }

  getPage(page: Nullable<number>) {
    if (this.search() && this.tab() == 0) {
      this.store.getSeachSerie(this.search()!, Number(page));
    }
    else if (this.filter() && this.tab() == 1) {
      this.store.getSerieByFilter(this.filter()!, Number(page));
    } else {
      this.store.getSeriesAll(page);
    }
  }


  getTab(tab: number) {
    this.tab.update(() => tab);
  }


}
