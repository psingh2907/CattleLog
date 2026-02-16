/**
 * Empty state when there are no cattle yet
 */

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, spacing, typography, borderRadius } from '@/theme';

type ListEmptyViewProps = {
  onRefresh: () => void;
};

const ListEmptyView = ({ onRefresh }: ListEmptyViewProps) => (
  <View style={styles.centered}>
    <Text style={styles.emptyIcon}>🐄</Text>
    <Text style={styles.emptyTitle}>No cattle yet</Text>
    <Text style={styles.emptySubtitle}>Add your first cow to get started.</Text>
    <TouchableOpacity
      style={styles.retryButton}
      onPress={onRefresh}
      accessibilityLabel="Retry"
    >
      <Text style={styles.retryButtonText}>Retry</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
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
  retryButton: {
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
  },
  retryButtonText: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.semibold,
    color: colors.surface,
  },
});

export { ListEmptyView };
