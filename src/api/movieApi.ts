import {API_CONFIG} from '../constants/api';
import type {Movie} from '../types/movie';
import {apiClient} from './client';

type FetchMoviesParams = {
  page: number;
  query?: string;
};

export type FetchMoviesResult = {
  movies: Movie[];
  total: number;
  page: number;
  hasMore: boolean;
};

export const fetchMoviesFromApi = async ({
  page,
  query = '',
}: FetchMoviesParams): Promise<FetchMoviesResult> => {
  const endpoint = query.trim()
    ? `/search/shows?q=${query}`
    : `/shows?page=${page}`;

  const response = await apiClient.get(endpoint);

  const data = query.trim()
    ? response.data.map((item: any) => item.show)
    : response.data;

  const movies: Movie[] = data.map((movie: any) => ({
    id: movie.id,
    title: movie.name,
    overview:
      movie.summary?.replace(/<[^>]+>/g, '') || 'No description',
    posterUrl:
      movie.image?.medium || API_CONFIG.imageFallback,
    rating: movie.rating?.average || 0,
    releaseDate: movie.premiered || 'Unknown',
    popularity: movie.weight || 0,
  }));

  return {
    movies,
    total: movies.length,
    page,
    hasMore: data.length > 0,
  };
};