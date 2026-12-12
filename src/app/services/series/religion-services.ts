import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { forkJoin } from 'rxjs';

@Service()
export class ReligionServices {
    http = inject(HttpClient);

    getAllSeriesBliblicas(){
        return forkJoin({
            
        })
    }
}
