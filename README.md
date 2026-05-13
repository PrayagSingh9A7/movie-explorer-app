# Movie Explorer App

A movieion-style React Native CLI mobile application built with TypeScript. The app demonstrates a clean, scalable architecture for browsing a large movie-like catalog, searching, paginating results, viewing details, and persisting favorites across app restarts.

The data layer uses the public DummyJSON API because it requires no authentication and supports pagination plus search. The API is isolated behind `src/api`, so replacing it with TMDB only requires changing the adapter and mapper.

## Features

- Home screen with searchable movie list
- Infinite scrolling pagination
- Pull to refresh
- Skeleton loading placeholders without UI libraries
- Graceful loading, empty, and error states
- Retry button for API failures
- Detail screen with poster, title, overview, rating, release date, and popularity
- Add and remove favorites
- Favorites screen with persisted saved movies
- AsyncStorage persistence for favorites and movie cache
- AppState lifecycle handling for background saves and cache restoration
- Offline-friendly cached data restoration
- Strong TypeScript typing throughout

## Tech Stack

- React Native CLI
- TypeScript
- React Navigation
- Redux Toolkit
- React Redux
- AsyncStorage
- Axios
- Functional components
- React hooks
- Core React Native UI components only

## Folder Structure

```text
src/
 ├── api/
 ├── assets/
 ├── components/
 ├── constants/
 ├── hooks/
 ├── navigation/
 ├── redux/
 │    ├── store.ts
 │    └── slices/
 ├── screens/
 ├── services/
 ├── storage/
 ├── types/
 └── utils/
```

## Setup Instructions

Install dependencies:

```sh
npm install
```

For iOS, install pods after dependencies:

```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

## Run Android

Start Metro:

```sh
npm start
```

Run the Android app in another terminal:

```sh
npm run android
```

## Run iOS

Start Metro:

```sh
npm start
```

Run the iOS app in another terminal:

```sh
npm run ios
```

## Technical Decisions

- Redux Toolkit slices keep movie list state and favorites state isolated and predictable.
- Async thunks handle API calls, cache restoration, and persistence side effects.
- Axios is configured in a single API client for centralized networking concerns.
- API response mapping is isolated in `src/utils/movieMapper.ts`, keeping UI code independent from backend response shape.
- React Navigation uses bottom tabs for primary destinations and a native stack for the detail screen.
- App lifecycle handling saves important state when the app moves to background or inactive states.

## Performance Optimizations

- `FlatList` is configured with `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `removeClippedSubviews`.
- Movie cards are memoized with `React.memo`.
- Render callbacks use `useCallback` to reduce unnecessary child renders.
- List footer and empty state rendering use `useMemo`.
- Search is debounced before dispatching API requests.
- Pagination avoids duplicate calls while loading or when no more data exists.

## Future Improvements

- Add TMDB support with an environment-based API key.
- Add network status detection for richer offline banners.
- Add unit tests for Redux reducers and async thunks.
- Add e2e tests for navigation and favorites persistence.
- Add image prefetching for smoother poster rendering.
- Add accessibility labels and dynamic type tuning across all interactive controls.

