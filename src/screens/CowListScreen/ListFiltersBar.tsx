/**
 * Search + status/pen filters + active filters bar
 */

import React from 'react';

import { View, StyleSheet } from 'react-native';

import type { ListFiltersBarProps } from './types';
import type { StatusFilterValue } from '@/types/cow.types';

import {
  ActiveFiltersBar,
  FilterDropdown,
  SearchInput,
} from '@/components/common';
import { colors, spacing } from '@/theme';

const ListFiltersBar = ({
  searchValue,
  onSearchChange,
  statusFilter,
  penFilter,
  statusOptions,
  penOptions,
  onFiltersChange,
  activeFilters,
}: ListFiltersBarProps) => (
  <View style={styles.filterSection}>
    <SearchInput value={searchValue} onChangeText={onSearchChange} />
    <View style={styles.filterRow}>
      <FilterDropdown
        label="Status"
        value={statusFilter}
        options={[...statusOptions]}
        onSelect={v =>
          onFiltersChange({ statusFilter: v as StatusFilterValue })
        }
      />
      <FilterDropdown
        label="Pen"
        value={penFilter}
        options={[...penOptions]}
        onSelect={v => onFiltersChange({ penFilter: v })}
      />
    </View>
    <ActiveFiltersBar filters={activeFilters} />
  </View>
);

const styles = StyleSheet.create({
  filterSection: {
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
});

export { ListFiltersBar };
