/**
 * CowStatusBadge - Color-coded status (Active=green, In Treatment=yellow, Deceased=gray)
 */

import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

import { colors, spacing, typography, borderRadius } from '@/theme';
import { CowStatus } from '@/types/cow.types';

const STATUS_COLORS: Record<CowStatus, string> = {
  [CowStatus.ACTIVE]: colors.statusActive,
  [CowStatus.IN_TREATMENT]: colors.statusInTreatment,
  [CowStatus.DECEASED]: colors.statusDeceased,
};

type CowStatusBadgeProps = {
  status: CowStatus;
};

const CowStatusBadge = ({ status }: CowStatusBadgeProps) => {
  const backgroundColor = STATUS_COLORS[status];
  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.text} numberOfLines={1}>
        {status}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: typography.fontSizes.caption,
    fontWeight: typography.fontWeights.medium,
    color: colors.surface,
  },
});

export { CowStatusBadge };
