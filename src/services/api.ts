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
    
    const topMovies = movies.data.results.map((m: any) => ({ ...m, media_type: 'movie' }));
    const topTV = tv.data.results.map((t: any) => ({ ...t, media_type: 'tv' }));
    
    return [...topMovies, ...topTV].sort(() => 0.5 - Math.random()).slice(0, 5);
};

export const getVideos = async (id: number, type: 'movie' | 'tv' = 'movie') => {
    try {
        const response = await api.get(`/${type}/${id}/videos`);
        return response.data.results;
    } catch (error) {
        console.error("Error fetching videos:", error);
        return [];
    }
};
