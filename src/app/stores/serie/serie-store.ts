import { inject, Service, signal } from '@angular/core';
import { CardsEntity } from '../../entitys/cards/cards-entity';
import { SeriesServices } from '../../services/series/series-services';
import { Nullable } from 'primeng/ts-helpers';

@Service()
export class SerieStore {

    private service = inject(SeriesServices);
    private _series = signal<CardsEntity | null>(null);
    

    series = this._series.asReadonly();

    getSeriesAll(page:Nullable<number> = 1) {
        this.service.getAllSeries(Number(page)).subscribe({
            next: (dataResult) => this._series.update(()=> ({...dataResult})),
            error: (error)=> console.log(error)
        });
    }

    getSeachSerie(query:string, page:number =1){
        this.service.getSearchSeries(query, page).subscribe({
            next: (dataResult) => this._series.update(()=> ({...dataResult})),
            error: (error)=> console.log(error)
        })
    }

      getSerieByFilter(filter:string, page:number =1){
        this.service.getSeriesByFilter(filter, page).subscribe({
            next: (dataResult) => this._series.update(()=> ({...dataResult})),
            error: (error)=> console.log(error)
        })
    }
  
}
