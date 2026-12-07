import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Nullable } from 'primeng/ts-helpers';
import { MovieEffects } from '../../../effects/movie/movie-effects';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { FilterServices } from '../../../services/filter/filter-services';
import { MovieStore } from '../../../stores/movie/movie-store';
import { SearchComponent } from '../../../shared/search-component/search-component';
import { FilterComponent } from '../../../shared/filter-component/filter-component';
import { CardsComponent } from '../../../components/cards-component/cards-component';
import { FooterComponent } from '../../../shared/footer-component/footer-component';

@Component({
  imports: [PrimengModule, SearchComponent, FilterComponent, CardsComponent, FooterComponent],
  selector: 'app-movies-page',
  styles: ``,
  templateUrl: './movies-page.html',
})
export default class MoviesPage {


  private effect = inject(MovieEffects);
  private search = signal<string | null>(null);
  private filter = signal<string | null>(null);
  private tab = signal<number>(0);
  private movie = signal<string>("movie")
  private service = inject(FilterServices);

  url = signal<string>("/movies/view")
  store = inject(MovieStore);

  rxLoadFilter = rxResource({
    stream: () => this.service.getFilters(this.movie())
  });

  searchSerie(query: string) {
    if (query != '') {
      this.search.update(() => query);
      this.store.getSeachMovie(query);
    } else {
      this.store.getMovieAll();
    }
  }

  filterSerie(idsGeneres: string) {
    if (idsGeneres != '') {
      this.filter.update(() => idsGeneres);
      this.store.getMovieByFilter(idsGeneres);
    } else {
      this.store.getMovieAll();
    }
  }

  getPage(page: Nullable<number>) {
    if (this.search() && this.tab() == 0) {
      this.store.getSeachMovie(this.search()!, Number(page));
    }
    else if (this.filter() && this.tab() == 1) {
      this.store.getMovieByFilter(this.filter()!, Number(page));
    } else {
      this.store.getMovieAll(page);
    }
  }

  getTab(tab: number) {
    this.tab.update(() => tab);
  }
}
