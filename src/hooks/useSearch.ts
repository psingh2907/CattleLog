/**
 * useSearch - Debounced search input (300ms) synced with store
 */

import { useState, useCallback, useEffect, useRef } from 'react';

import { SEARCH_DEBOUNCE_MS } from '@/constants';
import { useCowStore } from '@/store/cowStore';

const useSearch = () => {
  const searchQuery = useCowStore((s) => s.filterState.searchQuery);
  const updateFilters = useCowStore((s) => s.updateFilters);
  const [localValue, setLocalValue] = useState(searchQuery);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocalValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current != null) clearTimeout(timeoutRef.current);
    };
  }, []);

  const onChangeText = useCallback(
    (text: string) => {
      setLocalValue(text);
      if (timeoutRef.current != null) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        updateFilters({ searchQuery: text });
        timeoutRef.current = null;
      }, SEARCH_DEBOUNCE_MS);
    },
    [updateFilters]
  );

  return { value: localValue, onChangeText };
};

export { useSearch };
