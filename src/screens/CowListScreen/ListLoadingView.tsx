/**
 * Loading state for list (spinner + label)
 */

import React from 'react';

import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/theme';

const ListLoadingView = () => (
  <View style={styles.centered}>
    <ActivityIndicator size="large" color={colors.primary} />
    <Text style={styles.loadingText}>Loading cattle…</Text>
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
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
  },
});

export { ListLoadingView };
