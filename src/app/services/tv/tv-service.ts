import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class TvService {
    private http = inject(HttpClient);

    getTvs(){
        //return this.http.get<any>('https://iptv-org.github.io/api/channels.json');
        return this.http.get<any>('https://iptv-org.github.io/api/channels.json');
    }
}
