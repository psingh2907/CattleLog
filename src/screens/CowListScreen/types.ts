/**
 * CowListScreen - Shared props for filter bar and filter-empty view
 */

import type { ActiveFilter } from '@/hooks';
import type { Option } from '@/types/common.types';
import type { FilterState } from '@/types/cow.types';

export type ListFiltersBarProps = {
  searchValue: string;
  onSearchChange: (text: string) => void;
  statusFilter: FilterState['statusFilter'];
  penFilter: FilterState['penFilter'];
  statusOptions: readonly Option<string>[];
  penOptions: readonly Option<string>[];
  onFiltersChange: (updates: Partial<FilterState>) => void;
  activeFilters: ActiveFilter[];
};
