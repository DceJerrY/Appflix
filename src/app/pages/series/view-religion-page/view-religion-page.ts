import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PrimengModule } from '../../../PrimeNG/primeng-module';
import { ReligionServices } from '../../../services/series/religion-services';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { EpisodeBiblicaEntity } from '../../../entitys/biblica/biblica-entity';

@Component({
  imports: [PrimengModule, FormsModule],
  selector: 'view-religion-page',
  styles: ``,
  templateUrl: './view-religion-page.html',
})
export default class ViewReligionPage {

  private service = inject(ReligionServices);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  idTemp = signal<number>(1)
  urlVideo = signal<EpisodeBiblicaEntity | null>(null);

  rxInfoCard = rxResource({
    stream: () => this.service.getOneSeriesBliblicas(Number(this.route.snapshot.paramMap.get('id')))
  })

  selected(temp: any) {
    this.idTemp.update(() => temp);
  }

  setUrlVideo(item: EpisodeBiblicaEntity) {
    this.urlVideo.update(() => item);
  }

  loadPageVideoLa(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.urlVideo()!.embed);
  }

  getepisodesSortedByNumber(temp: number) {
    return [...(this.rxInfoCard.value()?.seasons[temp]?.episodes ?? [])]
      .sort((a, b) => Number(a.number) - Number(b.number));
  }

  viewVideo(ver: number) {
    const numEpi = (this.urlVideo()!.number + ver);
    const episodeo = (this.rxInfoCard.value()?.seasons[this.idTemp() - 1].episodes.find(x => x.number === numEpi));
    console.log(episodeo);
    this.setUrlVideo(episodeo!);
  }
}
