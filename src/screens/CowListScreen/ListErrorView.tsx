/**
 * List error state with retry
 */

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, spacing, typography, borderRadius } from '@/theme';

type ListErrorViewProps = {
  message: string;
  onRetry: () => void;
};

const ListErrorView = ({ message, onRetry }: ListErrorViewProps) => (
  <View style={styles.centered}>
    <Text style={styles.errorText}>{message}</Text>
    <TouchableOpacity
      style={styles.retryButton}
      onPress={onRetry}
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
  errorText: {
    fontSize: typography.fontSizes.body,
    color: colors.error,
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

export { ListErrorView };
