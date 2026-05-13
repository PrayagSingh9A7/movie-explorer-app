import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {STORAGE_KEYS} from '../../storage/storageKeys';
import {loadJson, saveJson} from '../../storage/storageService';
import type {Movie} from '../../types/movie';

type FavoritesState = {
  items: Movie[];
  isLoading: boolean;
  error: string | null;
};

const initialState: FavoritesState = {
  items: [],
  isLoading: false,
  error: null,
};

export const restoreFavorites = createAsyncThunk(
  'favorites/restoreFavorites',
  async () => loadJson<Movie[]>(STORAGE_KEYS.favorites),
);

export const persistFavorites = createAsyncThunk(
  'favorites/persistFavorites',
  async (_: void, {getState}) => {
    const state = getState() as {favorites: FavoritesState};
    await saveJson(STORAGE_KEYS.favorites, state.favorites.items);
  },
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Movie>) => {
      const exists = state.items.some(movie => movie.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(movie => movie.id !== action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreFavorites.pending, state => {
        state.isLoading = true;
      })
      .addCase(restoreFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload ?? [];
      })
      .addCase(restoreFavorites.rejected, state => {
        state.isLoading = false;
        state.error = 'Unable to restore favorites.';
      })
      .addCase(persistFavorites.rejected, state => {
        state.error = 'Unable to save favorites.';
      });
  },
});

export const {addFavorite, removeFavorite} = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;

