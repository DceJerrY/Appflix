import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { infoCardEntity } from '../../entitys/cards/cards-entity';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';

@Component({
  imports: [PrimengModule, FormsModule, RouterLink],
  selector: 'info-card-component',
  styles: ``,
  templateUrl: './info-card-component.html',
})
export class InfoCardComponent {

  infoCard = input<infoCardEntity>();
  idTemp = signal<number>(1)


  selected(temp: number) {
    this.idTemp.update(() => temp);
  }

  getEpisodes(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i + 1);
  }


}
