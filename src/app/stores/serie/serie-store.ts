import { inject, Service, signal } from '@angular/core';
import { SeriesServices } from '../../services/series/series-services';
import { CardEntity, CardsEntity } from '../../entitys/cards/cards-entity';

@Service()
export class SerieStore {

    private service = inject(SeriesServices);
    private _series = signal<CardsEntity | null>(null);
    series = this._series.asReadonly();

    getSeriesAll() {
        this.service.getAllSeries().subscribe({
            next: (dataResult) => this._series.update(()=> ({...dataResult})),
            error: (error)=> console.log
        });
    }

    getSerieOne(card:CardEntity){
        
    }
}
