import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CardsEntity, CardEntity, infoCardEntity, SeasonsEntity, EpisodeEntity } from '../../entitys/cards/cards-entity';

@Service()
export class MoviesServices {
     private http = inject(HttpClient);

    getAllMovies(page: number = 1): Observable<CardsEntity> {
        return this.http.get<any>(`${environment.url_tmdb}discover/movie`, { params: { page } }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((movie: any): CardEntity => ({
                    id: movie.id,
                    name: movie.title,
                    poster: `${environment.url_img}${movie.poster_path}`,
                    detail: movie.overview
                }))
            }))
        );
    }

    getSearchMovie(query: string, page: number = 1): Observable<CardsEntity> {
        return this.http.get<any>(`${environment.url_tmdb}search/movie`, {
            params: { query, page }
        }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((movie: any): CardEntity => ({
                    id: movie.id,
                    name: movie.title,
                    poster: `${environment.url_img}${movie.poster_path}`,
                    detail: movie.overview
                }))
            }))
        );
    }

    getMovieByFilter(with_genres: string, page: number = 1): Observable<CardsEntity> {

        return this.http.get<any>(`${environment.url_tmdb}discover/movie`, { params: { with_genres, page } }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((movie: any): CardEntity => ({
                    id: movie.id,
                    name: movie.title,
                    poster: `${environment.url_img}${movie.poster_path}`,
                    detail: movie.overview
                }))
            }))
        );
    }

    getOneMovie(id: number): Observable<infoCardEntity> {
        return this.http.get<any>(`${environment.url_tmdb}movie/${id}`)
            .pipe(
                map(res => ({
                    id: res.id,
                    name: res.original_title,
                    poster: `${environment.url_img}${res.poster_path}`,
                    detail: res.overview,
                    seasons:[]
                }))
            )
    }

}
