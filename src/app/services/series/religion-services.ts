import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BiblicaEntity, EpisodeBiblicaEntity } from '../../entitys/biblica/biblica-entity';
import { CardsEntity } from '../../entitys/cards/cards-entity';

@Service()
export class ReligionServices {
    http = inject(HttpClient);

    getSeriesBliblicas(page: number = 1): Observable<CardsEntity> {
        return this.http.get<CardsEntity>(`${environment.url_assets}biblica.json`);
    }



    getOneSeriesBliblicas(id: number) {
        return this.http.get<BiblicaEntity>(`${environment.url_assets}biblica-${id}.json`);
    }
}
