import React, {useCallback} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MovieCard} from '../components/MovieCard';
import {StateView} from '../components/StateView';
import {colors} from '../constants/colors';
import {useAppSelector} from '../hooks/reduxHooks';
import type {Movie} from '../types/movie';
import type {RootStackParamList} from '../types/navigation';

type FavoritesNavigation = NativeStackNavigationProp<RootStackParamList>;

export const FavoritesScreen = () => {
  const navigation = useNavigation<FavoritesNavigation>();
  const favorites = useAppSelector(state => state.favorites.items);

  const navigateToDetails = useCallback(
    (movie: Movie) => navigation.navigate('MovieDetail', {movie}),
    [navigation],
  );

  const renderMovie = useCallback(
    ({item}: {item: Movie}) => (
      <MovieCard movie={item} onPress={navigateToDetails} />
    ),
    [navigateToDetails],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
      </View>
      <FlatList
        data={favorites}
        renderItem={renderMovie}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={
          <StateView
            title="No favorites yet"
            message="Movies you save will appear here after app restarts too."
          />
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={7}
        removeClippedSubviews
        contentContainerStyle={favorites.length === 0 && styles.emptyList}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    padding: 16,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  emptyList: {
    flexGrow: 1,
  },
});

