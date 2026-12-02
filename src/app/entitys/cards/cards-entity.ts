export interface CardsEntity {
    page: number;
    total_page: number;
    cards: CardEntity[] | [];
}

export interface CardEntity {
    id: number;
    name: string;
    poster: string;
    detail: string;
}

export interface infoCardEntity extends CardEntity {
    seasons: SeasonsEntity[] | [];
}

export interface SeasonsEntity {
    season_number: number;
    name: string;
    episode_count: number;
    overview: string;
    poster_path: string;
}

export interface EpisodeEntity {
    episode_number: number;
    name: string;
    overview: string;
}