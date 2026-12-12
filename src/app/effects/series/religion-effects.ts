import { effect, inject, Service } from '@angular/core';
import { ReligionStore } from '../../stores/serie/religion-store';

@Service()
export class ReligionEffects {
    private storeSeries = inject(ReligionStore);

    private readonly getSeries = effect(() => {
        this.storeSeries.getReligionSeries();
    })


}
