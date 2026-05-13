export type Movie = {
  id: number;
  title: string;
  overview: string;
  posterUrl: string;
  rating: number;
  releaseDate: string;
  popularity: number;
};

export type MovieApimovie = {
  id: number;
  title: string;
  description: string;
  thumbnail?: string;
  images?: string[];
  rating?: number;
  stock?: number;
  discountPercentage?: number;
  meta?: {
    createdAt?: string;
  };
};

export type MovieApiResponse = {
  movies: MovieApimovie[];
  total: number;
  skip: number;
  limit: number;
};

