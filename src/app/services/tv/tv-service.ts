import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { forkJoin, map, Observable, of, tap } from 'rxjs';
import { TvEntity } from '../../entitys/tv/tv-entity';

@Service()
export class TvService {
    private http = inject(HttpClient);

    private getTvs(): Observable<TvEntity[]> {
        return forkJoin({
            channels: this.http.get<any>('https://iptv-org.github.io/api/channels.json'),
            feeds: this.http.get<any>('https://iptv-org.github.io/api/feeds.json'),
            streams: this.http.get<any>('https://iptv-org.github.io/api/streams.json'),
            logos: this.http.get<any>('https://iptv-org.github.io/api/logos.json')
        }).pipe(
            map(({ channels, feeds, streams, logos }) => {

                const spanishChannels = feeds.filter(
                    (feed: any) => feed.languages?.includes('spa')
                );

                return spanishChannels.map((feed: any) => {

                    const stream = streams.find(
                        (s: any) => s.channel === feed.channel
                    );

                    const channel = channels.find(
                        (f: any) => f.id === feed.channel
                    );

                    const logo = logos.find(
                        (l: any) => l.channel === feed.channel
                    )

                    return {
                        id: feed.channel.toString(),
                        name: `${channel?.name.toString()}-${channel?.country.toString()}`,
                        url: stream?.url.toString(),
                        logo: logo?.url.toString()
                    };
                });

            }),
            map((tvs: any[]) =>
                tvs.filter(
                    (tv: any) => tv.name && tv.url
                )
            ),
            map((tvs: any[]) =>
                tvs.filter(
                    (tv, index, self) =>
                        index === self.findIndex(t => t.id === tv.id)
                )
            ),
            tap(tvs => {
                localStorage.setItem('tvs', JSON.stringify(tvs));
            })
        );
    }

    listChannel() {
        const cache = localStorage.getItem('tvs');

        if (cache !== null) {
            const tvs: TvEntity[] = JSON.parse(cache);
            return of(tvs);
        }
        else {
            return this.getTvs();
        }
    }

}
