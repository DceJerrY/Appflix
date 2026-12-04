import { effect, inject, Service } from '@angular/core';
import { SerieStore } from '../../stores/serie/serie-store';
import { ActivatedRoute } from '@angular/router';

@Service()
export class SeriesEffects {
    private storeSeries = inject(SerieStore);

    private readonly getSeries = effect(() => {
        this.storeSeries.getSeriesAll();
    })


}
