import { Component, inject, input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { FilterServices } from '../../services/filter/filter-services';
import { GenresEntity } from '../../entitys/filter/filter-entity';

interface City {
  name: string,
  code: string
}

@Component({
  imports: [PrimengModule, FormsModule],
  selector: 'filter-component',
  styles: ``,
  templateUrl: './filter-component.html',
})
export class FilterComponent {

  inFilters = input<GenresEntity[]>();
  outSelectedGeneres = output<string>();

  selectedGenres!: GenresEntity[];


  filterSerie() {
    this.outSelectedGeneres.emit(this.selectedGenres.map(g => g.id).join('|'))
  }
}
