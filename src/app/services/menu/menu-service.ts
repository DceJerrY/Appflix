import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { map, Observable } from 'rxjs';

@Service()
export class MenuService {
    private http = inject(HttpClient);

    getMenu(): Observable<MenuItem[]> {
       return this.http.get<MenuItem[]>('assets/json/menu.json');
    }

}
