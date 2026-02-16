/**
 * Cow Catalog App - Constants
 * Centralized keys and default values.
 */

import { CowStatus, FilterState } from '@/types/cow.types';

/** AsyncStorage keys */
export const STORAGE_KEYS = {
  COWS: '@cattlelog/cows',
  FILTER_STATE: '@cattlelog/filter_state',
} as const;

/** Default filter state */
export const DEFAULT_FILTER_STATE: FilterState = {
  searchQuery: '',
  statusFilter: 'all',
  penFilter: 'all',
};

/** Status options for filters and forms */
export const COW_STATUS_OPTIONS = [
  { value: CowStatus.ACTIVE, label: CowStatus.ACTIVE },
  { value: CowStatus.IN_TREATMENT, label: CowStatus.IN_TREATMENT },
  { value: CowStatus.DECEASED, label: CowStatus.DECEASED },
] as const;

/** Sex options for create form */
export const COW_SEX_OPTIONS = [
  { value: 'Male' as const, label: 'Male' },
  { value: 'Female' as const, label: 'Female' },
] as const;

/** Debounce delay for search input (ms) */
export const SEARCH_DEBOUNCE_MS = 300;

/** FlatList performance tuning  */
export const LIST_CONFIG = {
  windowSize: 10,
  maxToRenderPerBatch: 10,
  initialNumToRender: 10,
} as const;

export { MESSAGES } from './messages';
