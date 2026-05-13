import {API_CONFIG} from '../constants/api';
import type {Movie, MovieApimovie} from '../types/movie';

const releaseYearFromId = (id: number) => 1990 + (id % 35);

export const mapmovieToMovie = (movie: MovieApimovie): Movie => {
  const posterUrl =
    movie.thumbnail || movie.images?.[0] || API_CONFIG.imageFallback;
  const createdYear = movie.meta?.createdAt
    ? new Date(movie.meta.createdAt).getFullYear()
    : releaseYearFromId(movie.id);

  return {
    id: movie.id,
    title: movie.title,
    overview: movie.description,
    posterUrl,
    rating: Number(movie.rating ?? 0),
    releaseDate: `${createdYear}-01-01`,
    popularity: Number(
      ((movie.stock ?? 0) * 4 + (movie.discountPercentage ?? 0)).toFixed(1),
    ),
  };
};

