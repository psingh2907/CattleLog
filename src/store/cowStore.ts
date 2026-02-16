/**
 * Cow store - Zustand state and actions for cows and filters
 */

import { create } from 'zustand';

import { DEFAULT_FILTER_STATE, MESSAGES, STORAGE_KEYS } from '@/constants';
import * as cowService from '@/services/cow.service';
import * as storage from '@/services/storage.service';
import { Cow, CreateCowInput, FilterState } from '@/types/cow.types';

type CowStore = {
  cows: Cow[];
  filterState: FilterState;
  isLoading: boolean;
  error: string | null;
  getCows: () => Promise<void>;
  addCow: (input: CreateCowInput) => Promise<void>;
  updateFilters: (partial: Partial<FilterState>) => void;
  loadPersistedFilters: () => Promise<void>;
  clearError: () => void;
};

export const useCowStore = create<CowStore>((set, get) => ({
  cows: [],
  filterState: DEFAULT_FILTER_STATE,
  isLoading: false,
  error: null,

  getCows: async () => {
    set({ isLoading: true, error: null });
    try {
      const cows = await cowService.getCows();
      set({ cows, isLoading: false });
    } catch (e) {
      const message = e instanceof Error ? e.message : MESSAGES.FAILED_TO_LOAD_COWS;
      set({ error: message, isLoading: false });
    }
  },

  addCow: async (input: CreateCowInput) => {
    set({ error: null });
    try {
      const newCow = await cowService.addCow(input);
      set((state) => ({ cows: [...state.cows, newCow] }));
    } catch (e) {
      const message = e instanceof Error ? e.message : MESSAGES.FAILED_TO_ADD_COW;
      set({ error: message });
      throw e;
    }
  },

  updateFilters: (partial: Partial<FilterState>) => {
    const next = { ...get().filterState, ...partial };
    set({ filterState: next });
    storage.setItem(STORAGE_KEYS.FILTER_STATE, next).catch((err) => {
      if (err instanceof Error) console.warn('[Store] persist filters failed:', err.message);
    });
  },

  loadPersistedFilters: async () => {
    try {
      const saved = await storage.getItem<FilterState>(STORAGE_KEYS.FILTER_STATE);
      if (saved != null && typeof saved === 'object' && 'searchQuery' in saved) {
        set({ filterState: saved });
      }
    } catch {
      // keep default filter state
    }
  },

  clearError: () => set({ error: null }),
}));
