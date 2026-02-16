/**
 * CowListItem - Row with ear tag, sex, pen, status badge, last event date (CA-01)
 */

import React, { memo, useCallback } from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { CowStatusBadge } from './CowStatusBadge';

import { colors, spacing, typography, borderRadius } from '@/theme';
import { Cow } from '@/types/cow.types';
import { formatRelativeDate, getLastEventDate } from '@/utils/helpers';

type CowListItemProps = {
  cow: Cow;
  onPress: (cow: Cow) => void;
};

const ITEM_HEIGHT = 88;

const CowListItem = memo(({ cow, onPress }: CowListItemProps) => {
  const handlePress = useCallback(() => onPress(cow), [cow, onPress]);
  const lastDate = getLastEventDate(cow.events);
  const lastEventLabel = lastDate ? formatRelativeDate(lastDate) : '—';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
      accessibilityLabel={`Cow ${cow.earTag}, ${cow.status}`}
    >
      <View style={styles.row}>
        <Text style={styles.earTag} numberOfLines={1}>
          {cow.earTag}
        </Text>
        <CowStatusBadge status={cow.status} />
      </View>
      <View style={styles.meta}>
        <Text style={styles.caption}>{cow.sex}</Text>
        <Text style={styles.dot}> • </Text>
        <Text style={styles.caption}>Pen {cow.pen}</Text>
      </View>
      <Text style={styles.date}>{lastEventLabel}</Text>
    </TouchableOpacity>
  );
});

CowListItem.displayName = 'CowListItem';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: ITEM_HEIGHT,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  earTag: {
    fontSize: typography.fontSizes.bodyLarge,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxs,
  },
  caption: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
  dot: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
  date: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
});

export { CowListItem, ITEM_HEIGHT };
