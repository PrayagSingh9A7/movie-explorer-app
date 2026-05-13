import React, {memo} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {colors} from '../constants/colors';
import type {Movie} from '../types/movie';

type MovieCardProps = {
  movie: Movie;
  onPress: (movie: Movie) => void;
};

export const MovieCard = memo(({movie, onPress}: MovieCardProps) => (
  <TouchableOpacity
    activeOpacity={0.82}
    onPress={() => onPress(movie)}
    style={styles.card}>
    <Image source={{uri: movie.posterUrl}} style={styles.poster} />
    <View style={styles.content}>
      <Text numberOfLines={2} style={styles.title}>
        {movie.title}
      </Text>
      <Text style={styles.meta}>Rating {movie.rating.toFixed(1)}</Text>
      <Text style={styles.meta}>Released {movie.releaseDate}</Text>
    </View>
  </TouchableOpacity>
));

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  poster: {
    width: 82,
    height: 118,
    borderRadius: 6,
    backgroundColor: colors.border,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 10,
  },
  meta: {
    color: colors.mutedText,
    fontSize: 14,
    marginTop: 4,
  },
});

