import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {colors} from '../constants/colors';

export const SkeletonCard = memo(() => (
  <View style={styles.card}>
    <View style={styles.poster} />
    <View style={styles.content}>
      <View style={styles.title} />
      <View style={styles.line} />
      <View style={styles.lineShort} />
    </View>
  </View>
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
    backgroundColor: '#E5E7EB',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    width: '78%',
    height: 18,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
    marginBottom: 14,
  },
  line: {
    width: '52%',
    height: 14,
    borderRadius: 4,
    backgroundColor: '#EEF0F3',
    marginBottom: 10,
  },
  lineShort: {
    width: '38%',
    height: 14,
    borderRadius: 4,
    backgroundColor: '#EEF0F3',
  },
});

