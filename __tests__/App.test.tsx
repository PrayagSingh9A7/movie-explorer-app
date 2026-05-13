import {mapmovieToMovie} from '../src/utils/movieMapper';

test('maps API movies into movie view models', () => {
  const movie = mapmovieToMovie({
    id: 12,
    title: 'Interstellar Shelf',
    description: 'A practical movie-shaped API record.',
    rating: 4.8,
    thumbnail: 'https://example.com/poster.jpg',
    stock: 10,
    discountPercentage: 3,
  });

  expect(movie).toEqual(
    expect.objectContaining({
      id: 12,
      title: 'Interstellar Shelf',
      overview: 'A practical movie-shaped API record.',
      rating: 4.8,
      posterUrl: 'https://example.com/poster.jpg',
    }),
  );
});

