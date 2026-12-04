import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { FilterEntity } from '../../entitys/filter/filter-entity';
import { environment } from '../../../environments/environment';

@Service()
export class FilterServices {
    private http = inject(HttpClient);

    getFilters(){
        return this.http.get<FilterEntity>(`${environment.url_tmdb}genre/tv/list`)
    }
}
