export interface BiblicaEntity {
  id: number;
  name: string;
  poster: string;
  seasons: seasonBiblicaEntity[];
}

export interface seasonBiblicaEntity {
  name: string;
  overview: string;
  season_number: number;
  episodes: EpisodeBiblicaEntity[];
}

export interface EpisodeBiblicaEntity {
  number: number;
  embed: string;
}
