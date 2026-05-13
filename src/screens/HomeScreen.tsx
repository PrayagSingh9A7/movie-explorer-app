import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MovieCard} from '../components/MovieCard';
import {SkeletonCard} from '../components/SkeletonCard';
import {StateView} from '../components/StateView';
import {colors} from '../constants/colors';
import {useDebounce} from '../hooks/useDebounce';
import {useAppDispatch, useAppSelector} from '../hooks/reduxHooks';
import {
  fetchMovies,
  persistMovieCache,
  setSearchQuery,
} from '../redux/slices/moviesSlice';
import type {Movie} from '../types/movie';
import type {RootStackParamList} from '../types/navigation';

type HomeNavigation = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<HomeNavigation>();
  const {
    items,
    page,
    query,
    hasMore,
    isLoading,
    isLoadingMore,
    isRefreshing,
    isRestoringCache,
    error,
    lastUpdated,
  } = useAppSelector(state => state.movies);
  const [searchText, setSearchText] = useState(query);
  const debouncedSearchText = useDebounce(searchText);

  useEffect(() => {
    const hasResolvedCurrentQuery =
      debouncedSearchText === query && (items.length > 0 || lastUpdated);
    if (hasResolvedCurrentQuery) {
      return;
    }

    dispatch(setSearchQuery(debouncedSearchText));
    dispatch(fetchMovies({page: 1, query: debouncedSearchText}));
  }, [debouncedSearchText, dispatch, items.length, lastUpdated, query]);

  useEffect(() => {
    if (!isLoading && items.length > 0) {
      dispatch(persistMovieCache());
    }
  }, [dispatch, isLoading, items.length]);

  const navigateToDetails = useCallback(
    (movie: Movie) => navigation.navigate('MovieDetail', {movie}),
    [navigation],
  );

  const handleLoadMore = useCallback(() => {
    if (!hasMore || isLoadingMore || isLoading || error) {
      return;
    }
    dispatch(fetchMovies({page: page + 1, query}));
  }, [dispatch, error, hasMore, isLoading, isLoadingMore, page, query]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchMovies({page: 1, query, refresh: true}));
  }, [dispatch, query]);

  const handleRetry = useCallback(() => {
    dispatch(fetchMovies({page: 1, query}));
  }, [dispatch, query]);

  const renderMovie = useCallback(
    ({item}: {item: Movie}) => (
      <MovieCard movie={item} onPress={navigateToDetails} />
    ),
    [navigateToDetails],
  );

  const listFooter = useMemo(
    () =>
      isLoadingMore ? (
        <ActivityIndicator color={colors.primary} style={styles.footerLoader} />
      ) : null,
    [isLoadingMore],
  );

  const listEmpty = useMemo(() => {
    if (isLoading || isRestoringCache) {
      return (
        <View>
          {Array.from({length: 6}).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </View>
      );
    }

    if (error) {
      return (
        <StateView
          title="Could not load movies"
          message={error}
          buttonLabel="Retry"
          onPress={handleRetry}
        />
      );
    }

    return (
      <StateView
        title="No movies found"
        message="Try a different search term."
      />
    );
  }, [error, handleRetry, isLoading, isRestoringCache]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Movie Explorer</Text>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search movies"
          placeholderTextColor={colors.mutedText}
          style={styles.searchInput}
          returnKeyType="search"
        />
      </View>
      <FlatList
        data={items}
        renderItem={renderMovie}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={listEmpty}
        ListFooterComponent={listFooter}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        windowSize={7}
        removeClippedSubviews
        contentContainerStyle={items.length === 0 && styles.emptyList}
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
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  emptyList: {
    flexGrow: 1,
  },
  footerLoader: {
    paddingVertical: 18,
  },
});
