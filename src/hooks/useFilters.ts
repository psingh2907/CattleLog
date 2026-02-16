/**
 * useFilters - Filter state, persistence, and derived filtered list
 */

import { useMemo } from 'react';

import { COW_STATUS_OPTIONS } from '@/constants';
import { useCowStore } from '@/store/cowStore';
import { Cow, CowStatus } from '@/types/cow.types';

const filterCows = (
  cows: Cow[],
  searchQuery: string,
  statusFilter: CowStatus | 'all',
  penFilter: string | 'all'
): Cow[] => {
  const q = searchQuery.trim().toLowerCase();
  return cows.filter((c) => {
    const matchSearch =
      q === '' || c.earTag.toLowerCase().includes(q);
    const matchStatus =
      statusFilter === 'all' || c.status === statusFilter;
    const matchPen = penFilter === 'all' || c.pen === penFilter;
    return matchSearch && matchStatus && matchPen;
  });
};

type ActiveFilter = { key: string; label: string };

const useFilters = () => {
  const cows = useCowStore((s) => s.cows);
  const filterState = useCowStore((s) => s.filterState);
  const updateFilters = useCowStore((s) => s.updateFilters);

  const filteredCows = useMemo(
    () =>
      filterCows(
        cows,
        filterState.searchQuery,
        filterState.statusFilter,
        filterState.penFilter
      ),
    [cows, filterState.searchQuery, filterState.statusFilter, filterState.penFilter]
  );

  const uniquePens = useMemo(
    () => [...new Set(cows.map((c) => c.pen))].sort(),
    [cows]
  );

  const statusOptions = useMemo(
    () => [{ value: 'all' as const, label: 'All' }, ...COW_STATUS_OPTIONS],
    []
  );

  const penOptions = useMemo(
    () => [
      { value: 'all' as const, label: 'All' },
      ...uniquePens.map((p) => ({ value: p, label: p })),
    ],
    [uniquePens]
  );

  const activeFilters = useMemo((): ActiveFilter[] => {
    const list: ActiveFilter[] = [];
    if (filterState.searchQuery.trim() !== '') {
      list.push({ key: 'search', label: `Ear tag: "${filterState.searchQuery.trim()}"` });
    }
    if (filterState.statusFilter !== 'all') {
      list.push({ key: 'status', label: `Status: ${filterState.statusFilter}` });
    }
    if (filterState.penFilter !== 'all') {
      list.push({ key: 'pen', label: `Pen: ${filterState.penFilter}` });
    }
    return list;
  }, [filterState.searchQuery, filterState.statusFilter, filterState.penFilter]);

  return {
    filterState,
    updateFilters,
    filteredCows,
    statusOptions,
    penOptions,
    activeFilters,
  };
};

export { useFilters };
export type { ActiveFilter };
