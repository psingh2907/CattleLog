/**
 * Cow List Screen (CA-01, CA-02)
 * FlatList with search, filters, persistence, empty state.
 */

import React, { useCallback, useEffect, useLayoutEffect } from 'react';

import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { LIST_ROW_HEIGHT } from './constants';
import { ListEmptyView } from './ListEmptyView';
import { ListErrorView } from './ListErrorView';
import { ListFilterEmptyView } from './ListFilterEmptyView';
import { ListFiltersBar } from './ListFiltersBar';
import { ListHeaderAddButton } from './ListHeaderAddButton';
import { ListLoadingView } from './ListLoadingView';

import type { RootStackParamList } from '@/types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { CowListItem } from '@/components/cow';
import { LIST_CONFIG, MESSAGES } from '@/constants';
import { useFilters, useSearch } from '@/hooks';
import { useCowStore } from '@/store/cowStore';
import { colors, spacing } from '@/theme';
import { Cow } from '@/types/cow.types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CowList'>;

const CowListScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { getCows, loadPersistedFilters, isLoading, error } = useCowStore();
  const cows = useCowStore(s => s.cows);
  const clearError = useCowStore(s => s.clearError);
  const { value: searchValue, onChangeText: onSearchChange } = useSearch();
  const {
    filterState,
    updateFilters,
    filteredCows,
    statusOptions,
    penOptions,
    activeFilters,
  } = useFilters();

  const headerRight = useCallback(
    () => <ListHeaderAddButton navigation={navigation} />,
    [navigation],
  );
  useLayoutEffect(() => {
    navigation.setOptions({ headerRight });
  }, [navigation, headerRight]);

  useEffect(() => {
    loadPersistedFilters();
    getCows();
  }, [getCows, loadPersistedFilters]);

  const keyExtractor = useCallback((item: Cow) => item.id, []);
  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: LIST_ROW_HEIGHT,
      offset: LIST_ROW_HEIGHT * index,
      index,
    }),
    [],
  );
  const handlePressCow = useCallback(
    (cow: Cow) => navigation.navigate('CowDetail', { cowId: cow.id }),
    [navigation],
  );
  const renderItem = useCallback(
    ({ item }: { item: Cow }) => (
      <CowListItem cow={item} onPress={handlePressCow} />
    ),
    [handlePressCow],
  );

  if (error) {
    return (
      <ListErrorView
        message={error ?? MESSAGES.FAILED_TO_LOAD_COWS}
        onRetry={() => {
          clearError();
          getCows();
        }}
      />
    );
  }

  if (isLoading && cows.length === 0) {
    return <ListLoadingView />;
  }

  if (cows.length === 0) {
    return <ListEmptyView onRefresh={getCows} />;
  }

  if (filteredCows.length === 0) {
    return (
      <ListFilterEmptyView
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        statusFilter={filterState.statusFilter}
        penFilter={filterState.penFilter}
        statusOptions={statusOptions}
        penOptions={penOptions}
        onFiltersChange={updateFilters}
        activeFilters={activeFilters}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ListFiltersBar
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        statusFilter={filterState.statusFilter}
        penFilter={filterState.penFilter}
        statusOptions={statusOptions}
        penOptions={penOptions}
        onFiltersChange={updateFilters}
        activeFilters={activeFilters}
      />
      <FlatList
        data={filteredCows}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        windowSize={LIST_CONFIG.windowSize}
        maxToRenderPerBatch={LIST_CONFIG.maxToRenderPerBatch}
        initialNumToRender={LIST_CONFIG.initialNumToRender}
        contentContainerStyle={styles.listContent}
        style={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={getCows}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: spacing.sm,
    paddingBottom: spacing.xl,
  },
});

export { CowListScreen };
