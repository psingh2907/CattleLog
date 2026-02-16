/**
 * Empty state when filters match no cows (shows filters + message)
 */

import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

import { ListFiltersBar } from './ListFiltersBar';

import type { ListFiltersBarProps } from './types';

import { colors, spacing, typography } from '@/theme';

const ListFilterEmptyView = (props: ListFiltersBarProps) => (
  <View style={styles.container}>
    <ListFiltersBar {...props} />
    <View style={styles.centered}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>No cows match your filters</Text>
      <Text style={styles.emptySubtitle}>
        Try changing search or filter criteria.
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: typography.fontSizes.title,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export { ListFilterEmptyView };
