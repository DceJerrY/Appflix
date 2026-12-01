import { Component, input } from '@angular/core';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { CardsEntity } from '../../entitys/cards/cards-entity';
import { FooterComponent } from '../../shared/footer-component/footer-component';
import { RouterLink } from '@angular/router';

@Component({
  imports: [PrimengModule, FooterComponent, RouterLink],
  selector: 'cards-component',
  styles: ``,
  templateUrl: './cards-component.html',
})
export class CardsComponent {

  inCards = input<CardsEntity>();
}
