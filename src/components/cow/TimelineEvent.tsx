/**
 * TimelineEvent - Single event row with type icon, date, description, metadata (CA-04)
 */

import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/theme';
import { CowEvent, CowEventType } from '@/types/cow.types';
import { formatAbsoluteDate } from '@/utils/helpers';

const EVENT_ICONS: Record<CowEventType, string> = {
  weight_check: '⚖️',
  treatment: '💉',
  pen_move: '📍',
  death: '⚫',
  created: '➕',
};

const EVENT_LABELS: Record<CowEventType, string> = {
  weight_check: 'Weight check',
  treatment: 'Treatment',
  pen_move: 'Pen move',
  death: 'Death',
  created: 'Created',
};

type TimelineEventProps = {
  event: CowEvent;
};

const formatMetadata = (event: CowEvent): string | null => {
  const m = event.metadata;
  if (!m) return null;
  if (m.previousWeight != null && m.newWeight != null) {
    return `${m.previousWeight} kg → ${m.newWeight} kg`;
  }
  if (m.previousPen != null && m.newPen != null) {
    return `${m.previousPen} → ${m.newPen}`;
  }
  if (m.treatmentType) return m.treatmentType;
  return null;
};

const TimelineEvent = ({ event }: TimelineEventProps) => {
  const icon = EVENT_ICONS[event.type];
  const typeLabel = EVENT_LABELS[event.type];
  const meta = formatMetadata(event);

  return (
    <View style={styles.container}>
      <View style={styles.iconRow}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.line} />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.typeLabel}>{typeLabel}</Text>
          <Text style={styles.date}>{formatAbsoluteDate(event.date)}</Text>
        </View>
        <Text style={styles.description}>{event.description}</Text>
        {meta != null && <Text style={styles.meta}>{meta}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  iconRow: {
    alignItems: 'center',
    width: 32,
  },
  icon: {
    fontSize: 20,
    width: 28,
    height: 28,
    textAlign: 'center',
    lineHeight: 28,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginTop: spacing.xs,
    minHeight: 24,
  },
  content: {
    flex: 1,
    paddingLeft: spacing.sm,
    paddingBottom: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xxs,
  },
  typeLabel: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
  },
  date: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
  description: {
    fontSize: typography.fontSizes.body,
    color: colors.text,
    marginBottom: spacing.xxs,
  },
  meta: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
});

export { TimelineEvent };
