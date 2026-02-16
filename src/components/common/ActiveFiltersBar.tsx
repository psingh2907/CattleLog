/**
 * ActiveFiltersBar - Shows active filters (search, status, pen)
 */

import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

import type { ActiveFilter } from '@/hooks';

import { borderRadius, colors, spacing, typography } from '@/theme';

type ActiveFiltersBarProps = {
  filters: ActiveFilter[];
};

const ActiveFiltersBar = ({ filters }: ActiveFiltersBarProps) => {
  if (filters.length === 0) return null;
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Active filters:</Text>
      <View style={styles.chips}>
        {filters.map(f => (
          <View key={f.key} style={styles.chip}>
            <Text style={styles.chipText}>{f.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xxs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    backgroundColor: colors.primaryLight + '30',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.md,
  },
  chipText: {
    fontSize: typography.fontSizes.caption,
    color: colors.primaryDark,
    fontWeight: typography.fontWeights.medium,
  },
});

export { ActiveFiltersBar };
