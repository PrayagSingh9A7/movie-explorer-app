import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';
import {
  addFavorite,
  favoritesReducer,
  persistFavorites,
  removeFavorite,
} from './slices/favoritesSlice';
import {moviesReducer} from './slices/moviesSlice';

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  matcher: isAnyOf(addFavorite, removeFavorite),
  effect: async (_, listenerApi) => {
    await listenerApi.dispatch(persistFavorites());
  },
});

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    favorites: favoritesReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
