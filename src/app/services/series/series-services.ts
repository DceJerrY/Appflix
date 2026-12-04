import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CardEntity, CardsEntity, EpisodeEntity, infoCardEntity, SeasonsEntity } from '../../entitys/cards/cards-entity';

@Service()
export class SeriesServices {
    private http = inject(HttpClient);

    getAllSeries(page: number = 1): Observable<CardsEntity> {
        return this.http.get<any>(`${environment.url_tmdb}discover/tv`, { params: { page } }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((serie: any): CardEntity => ({
                    id: serie.id,
                    name: serie.name,
                    poster: `${environment.url_img}${serie.poster_path}`,
                    detail: serie.overview
                }))
            }))
        );
    }

    getSearchSeries(query: string, page: number = 1): Observable<CardsEntity> {
        return this.http.get<any>(`${environment.url_tmdb}search/tv`, {
            params: { query, page }
        }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((serie: any): CardEntity => ({
                    id: serie.id,
                    name: serie.name,
                    poster: `${environment.url_img}${serie.poster_path}`,
                    detail: serie.overview
                }))
            }))
        );
    }

    getSeriesByFilter(with_genres: string, page: number = 1): Observable<CardsEntity> {

        return this.http.get<any>(`${environment.url_tmdb}discover/tv`, { params: { with_genres, page } }).pipe(
            map(res => ({
                page: res.page,
                total_page: res.total_pages,
                cards: res.results.map((serie: any): CardEntity => ({
                    id: serie.id,
                    name: serie.name,
                    poster: `${environment.url_img}${serie.poster_path}`,
                    detail: serie.overview
                }))
            }))
        );
    }

    getOneSerie(id: number): Observable<infoCardEntity> {
        return this.http.get<any>(`${environment.url_tmdb}tv/${id}`)
            .pipe(
                map(res => ({
                    id: res.id,
                    name: res.name,
                    poster: `${environment.url_img}${res.poster_path}`,
                    detail: res.overview,
                    seasons: res.seasons
                        .filter((season: any) => season.season_number !== 0)
                        .map((season: any): SeasonsEntity => ({
                            season_number: season.season_number,
                            name: season.name,
                            episode_count: season.episode_count,
                            overview: season.overview,
                            poster_path: season.poster_path
                        }))

                }))
            )
    }

    getEpisodes(id: number, temp: number, ep: number): Observable<EpisodeEntity> {
        return this.http.get<any>(
            `${environment.url_tmdb}tv/${id}/season/${temp}`
        ).pipe(
            map(res => {
                const episode = res.episodes.find(
                    (e: any) => e.episode_number === ep
                );

                return {
                    episode_number: episode.episode_number,
                    name: episode.name,
                    overview: episode.overview
                } as EpisodeEntity;
            })
        );
    }
}
