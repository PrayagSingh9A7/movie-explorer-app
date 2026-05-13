import {useEffect, useState} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {persistFavorites, restoreFavorites} from '../redux/slices/favoritesSlice';
import {persistMovieCache, restoreMovieCache} from '../redux/slices/moviesSlice';
import {useAppDispatch} from './reduxHooks';

export const useAppLifecycle = () => {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    Promise.all([dispatch(restoreFavorites()), dispatch(restoreMovieCache())])
      .finally(() => setIsReady(true));

    const handleStateChange = (nextState: AppStateStatus) => {
      if (nextState === 'background' || nextState === 'inactive') {
        dispatch(persistFavorites());
        dispatch(persistMovieCache());
      }

      if (nextState === 'active') {
        dispatch(restoreMovieCache());
      }
    };

    const subscription = AppState.addEventListener('change', handleStateChange);

    return () => subscription.remove();
  }, [dispatch]);

  return isReady;
};
