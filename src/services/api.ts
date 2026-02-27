import axios from 'axios';
import { Movie, TVShow, Content } from '@/types/movie';

const API_KEY = '7fe5ef4eac56cde71b4446f97884d826';
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: 'pt-BR',
    },
});

const mapMovieToContent = (m: Movie): Content => ({
    id: m.id,
    title: m.title,
    poster_path: m.poster_path,
    overview: m.overview,
    vote_average: m.vote_average,
    release_date: m.release_date,
    backdrop_path: m.backdrop_path,
    media_type: 'movie',
});

const mapTVToContent = (t: TVShow): Content => ({
    id: t.id,
    name: t.name,
    poster_path: t.poster_path,
    overview: t.overview,
    vote_average: t.vote_average,
    first_air_date: t.first_air_date,
    backdrop_path: t.backdrop_path,
    media_type: 'tv',
});

export const getMovies = async (): Promise<Movie[]> => {
    const response = await api.get('/discover/movie');
    return response.data.results;
};

export const getTVShows = async (): Promise<TVShow[]> => {
    const response = await api.get('/discover/tv');
    return response.data.results;
};

export const getTopRated = async (): Promise<Content[]> => {
    const [movies, tv] = await Promise.all([
        api.get('/movie/top_rated'),
        api.get('/tv/top_rated')
    ]);

    const topMovies: Content[] = (movies.data.results as Movie[]).map(mapMovieToContent);
    const topTV: Content[] = (tv.data.results as TVShow[]).map(mapTVToContent);

    return [...topMovies, ...topTV].sort(() => 0.5 - Math.random()).slice(0, 5);
};

export type VideoItem = { type: string; site: string; key: string };

export const getVideos = async (id: number, type: 'movie' | 'tv' = 'movie'): Promise<VideoItem[]> => {
    try {
        const response = await api.get(`/${type}/${id}/videos`);
        return response.data.results as VideoItem[];
    } catch (error) {
        console.error("Error fetching videos:", error);
        return [];
    }
};
