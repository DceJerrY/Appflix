import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { CardsEntity } from '../../entitys/cards/cards-entity';
import { SeriesServices } from '../../services/series/series-services';

@Component({
  imports: [PrimengModule, RouterLink],
  selector: 'cards-component',
  styles: ``,
  templateUrl: './cards-component.html',
})
export class CardsComponent {
  private service = inject(SeriesServices);
  inCards = input<CardsEntity>();
  inUrl = input<string>();



}
