import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {fetchMoviesFromApi} from '../../api/movieApi';
import {STORAGE_KEYS} from '../../storage/storageKeys';
import {loadJson, saveJson} from '../../storage/storageService';
import type {Movie} from '../../types/movie';

type MoviesCache = {
  movies: Movie[];
  page: number;
  total: number;
  hasMore: boolean;
  query: string;
  cachedAt: number;
};

type MoviesState = {
  items: Movie[];
  page: number;
  total: number;
  hasMore: boolean;
  query: string;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  isRestoringCache: boolean;
  error: string | null;
  lastUpdated: number | null;
};

const initialState: MoviesState = {
  items: [],
  page: 1,
  total: 0,
  hasMore: true,
  query: '',
  isLoading: false,
  isRefreshing: false,
  isLoadingMore: false,
  isRestoringCache: false,
  error: null,
  lastUpdated: null,
};

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (
    params: {page?: number; query?: string; refresh?: boolean},
    {rejectWithValue},
  ) => {
    try {
      return await fetchMoviesFromApi({
        page: params.page ?? 1,
        query: params.query ?? '',
      });
    } catch {
      return rejectWithValue('Unable to load movies. Please try again.');
    }
  },
);

export const restoreMovieCache = createAsyncThunk(
  'movies/restoreMovieCache',
  async () => loadJson<MoviesCache>(STORAGE_KEYS.movieCache),
);

export const persistMovieCache = createAsyncThunk(
  'movies/persistMovieCache',
  async (_: void, {getState}) => {
    const state = getState() as {movies: MoviesState};
    const {items, page, total, hasMore, query} = state.movies;

    if (items.length === 0) {
      return;
    }

    await saveJson<MoviesCache>(STORAGE_KEYS.movieCache, {
      movies: items,
      page,
      total,
      hasMore,
      query,
      cachedAt: Date.now(),
    });
  },
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    clearMoviesError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreMovieCache.pending, state => {
        state.isRestoringCache = true;
      })
      .addCase(restoreMovieCache.fulfilled, (state, action) => {
        state.isRestoringCache = false;
        if (!action.payload) {
          return;
        }
        state.items = action.payload.movies;
        state.page = action.payload.page;
        state.total = action.payload.total;
        state.hasMore = action.payload.hasMore;
        state.query = action.payload.query;
        state.lastUpdated = action.payload.cachedAt;
      })
      .addCase(restoreMovieCache.rejected, state => {
        state.isRestoringCache = false;
      })
      .addCase(fetchMovies.pending, (state, action) => {
        state.error = null;
        const page = action.meta.arg.page ?? 1;

        if (action.meta.arg.refresh) {
          state.isRefreshing = true;
        } else if (page > 1) {
          state.isLoadingMore = true;
        } else {
          state.isLoading = true;
        }
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isRefreshing = false;
        state.isLoadingMore = false;
        state.page = action.payload.page;
        state.total = action.payload.total;
        state.hasMore = action.payload.hasMore;
        state.lastUpdated = Date.now();

        if (action.payload.page === 1) {
          state.items = action.payload.movies;
        } else {
          state.items = [...state.items, ...action.payload.movies];
        }
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.isRefreshing = false;
        state.isLoadingMore = false;
        state.error =
          typeof action.payload === 'string'
            ? action.payload
            : 'Something went wrong.';
      });
  },
});

export const {clearMoviesError, setSearchQuery} = moviesSlice.actions;
export const moviesReducer = moviesSlice.reducer;

