import { effect, inject, Service } from '@angular/core';
import { MovieStore } from '../../stores/movie/movie-store';

@Service()
export class MovieEffects {
    private storeMovie = inject(MovieStore);

    private readonly getSeries = effect(() => {
        this.storeMovie.getMovieAll();
    })
}
