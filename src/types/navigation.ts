import type {NavigatorScreenParams} from '@react-navigation/native';
import type {Movie} from './movie';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  MovieDetail: {
    movie: Movie;
  };
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

