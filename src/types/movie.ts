export interface Movie {
    id: number;
    title: string;
    poster_path: string;
    overview: string;
    vote_average: number;
    release_date: string;
    backdrop_path: string;
}

export interface TVShow {
    id: number;
    name: string;
    poster_path: string;
    overview: string;
    vote_average: number;
    first_air_date: string;
    backdrop_path: string;
}

export interface Content {
    id: number;
    title?: string;
    name?: string;
    poster_path: string;
    overview: string;
    vote_average: number;
    release_date?: string;
    first_air_date?: string;
    backdrop_path: string;
    media_type?: 'movie' | 'tv';
}
