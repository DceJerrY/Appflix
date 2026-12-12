import { inject, Service, signal } from '@angular/core';
import { Nullable } from 'primeng/ts-helpers';
import { CardsEntity } from '../../entitys/cards/cards-entity';
import { ReligionServices } from '../../services/series/religion-services';

@Service()
export class ReligionStore {

       private service = inject(ReligionServices);
    private _series = signal<CardsEntity | null>(null);
    

    series = this._series.asReadonly();

    getReligionSeries() {
        this.service.getSeriesBliblicas().subscribe({
            next: (dataResult) => this._series.update(()=> ({...dataResult})),
            error: (error)=> console.log(error)
        });
    }

    
}
