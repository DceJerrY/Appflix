import { Component, inject, signal } from '@angular/core';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { ReligionStore } from '../../../stores/serie/religion-store';
import { CardsComponent } from '../../../components/cards-component/cards-component';
import { ReligionEffects } from '../../../effects/series/religion-effects';

@Component({
  imports: [PrimengModule, CardsComponent],
  selector: 'app-religion-page',
  styles: ``,
  templateUrl: './religion-page.html',
})
export default class ReligionPage {
  private effects = inject(ReligionEffects);
  store = inject(ReligionStore);
  url = signal<string>("/series/biblicas/view")
}
