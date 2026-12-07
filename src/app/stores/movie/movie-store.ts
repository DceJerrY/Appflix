import { inject, Service, signal } from '@angular/core';
import { Nullable } from 'primeng/ts-helpers';
import { CardsEntity } from '../../entitys/cards/cards-entity';
import { SeriesServices } from '../../services/series/series-services';
import { MoviesServices } from '../../services/movies/movies-services';

@Service()
export class MovieStore {
    private service = inject(MoviesServices);
    private _movies = signal<CardsEntity | null>(null);


    movies = this._movies.asReadonly();

    getMovieAll(page: Nullable<number> = 1) {
        this.service.getAllMovies(Number(page)).subscribe({
            next: (dataResult) => this._movies.update(() => ({ ...dataResult })),
            error: (error) => console.log(error)
        });
    }

    getSeachMovie(query: string, page: number = 1) {
        this.service.getSearchMovie(query, page).subscribe({
            next: (dataResult) => this._movies.update(() => ({ ...dataResult })),
            error: (error) => console.log(error)
        })
    }

    getMovieByFilter(filter: string, page: number = 1) {
        this.service.getMovieByFilter(filter, page).subscribe({
            next: (dataResult) => {
                console.log(dataResult)
                this._movies.update(() => ({ ...dataResult }))
            },
            error: (error) => console.log(error)
        })
    }
}
