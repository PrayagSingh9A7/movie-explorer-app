import React, {useCallback, useMemo} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {colors} from '../constants/colors';
import {useAppDispatch, useAppSelector} from '../hooks/reduxHooks';
import {addFavorite, removeFavorite} from '../redux/slices/favoritesSlice';
import type {RootStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'MovieDetail'>;

export const MovieDetailScreen = ({route}: Props) => {
  const {movie} = route.params;
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  const isFavorite = useMemo(
    () => favorites.some(item => item.id === movie.id),
    [favorites, movie.id],
  );

  const handleFavoritePress = useCallback(() => {
    if (isFavorite) {
      dispatch(removeFavorite(movie.id));
      return;
    }
    dispatch(addFavorite(movie));
  }, [dispatch, isFavorite, movie]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{uri: movie.posterUrl}} style={styles.poster} />
        <Text style={styles.title}>{movie.title}</Text>
        <View style={styles.metrics}>
          <Text style={styles.metric}>Rating {movie.rating.toFixed(1)}</Text>
          <Text style={styles.metric}>Released {movie.releaseDate}</Text>
          <Text style={styles.metric}>Popularity {movie.popularity}</Text>
        </View>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.overview}>{movie.overview}</Text>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleFavoritePress}
          style={[
            styles.favoriteButton,
            isFavorite && styles.removeFavoriteButton,
          ]}>
          <Text style={styles.favoriteButtonText}>
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  poster: {
    width: '100%',
    height: 440,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 18,
  },
  metrics: {
    marginTop: 12,
  },
  metric: {
    color: colors.mutedText,
    fontSize: 15,
    marginTop: 5,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 22,
  },
  overview: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
  },
  favoriteButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: 24,
    paddingVertical: 14,
  },
  removeFavoriteButton: {
    backgroundColor: colors.danger,
  },
  favoriteButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '800',
  },
});

