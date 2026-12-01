import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { infoCardEntity } from '../../entitys/cards/cards-entity';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

@Component({
  imports: [PrimengModule, FormsModule,],
  selector: 'info-card-component',
  styles: ``,
  templateUrl: './info-card-component.html',
})
export class InfoCardComponent {
  private sanitizer = inject(DomSanitizer);
  infoCard = input<infoCardEntity>();
  idTemp = signal<number>(1)
  iframeUrl!: SafeResourceUrl;

  selected(temp: number) {
    this.idTemp.update(() => temp);
  }

  getEpisodes(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i + 1);
  }

  loadPage(temp: number, cap: number) {
    this.iframeUrl =
      this.sanitizer.bypassSecurityTrustResourceUrl(`${environment.url_video_la}${this.infoCard()!.id}/${temp}/${cap}`);
  }

}
