/**
 * Cow Detail Screen (CA-04)
 * All cow info, timeline (newest first), daily weight gain.
 */

import React, { useEffect, useState, useMemo } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import { useRoute, RouteProp } from '@react-navigation/native';

import type { RootStackParamList } from '@/types/navigation';

import { CowStatusBadge, TimelineEvent } from '@/components/cow';
import { MESSAGES } from '@/constants';
import * as cowService from '@/services/cow.service';
import { colors, spacing, typography, borderRadius } from '@/theme';
import { Cow } from '@/types/cow.types';
import { formatAbsoluteDate, calculateDailyWeightGain } from '@/utils/helpers';

type DetailRouteProp = RouteProp<RootStackParamList, 'CowDetail'>;

const CowDetailScreen = () => {
  const route = useRoute<DetailRouteProp>();
  const { cowId } = route.params;
  const [cow, setCow] = useState<Cow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await cowService.getCowById(cowId);
        if (!cancelled) {
          setCow(data);
          setError(data ? null : MESSAGES.COW_NOT_FOUND);
        }
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof Error ? e.message : MESSAGES.FAILED_TO_LOAD_COW,
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [cowId]);

  const sortedEvents = useMemo(() => {
    if (!cow?.events?.length) return [];
    return [...cow.events].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, [cow?.events]);

  const dailyWeightGain = useMemo(
    () => (cow?.events ? calculateDailyWeightGain(cow.events) : null),
    [cow?.events],
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading…</Text>
      </View>
    );
  }

  const reload = (): void => {
    setError(null);
    setLoading(true);
    cowService
      .getCowById(cowId)
      .then(data => {
        setCow(data);
        setError(data ? null : MESSAGES.COW_NOT_FOUND);
      })
      .catch(e => {
        setError(e instanceof Error ? e.message : MESSAGES.FAILED_TO_LOAD_COW);
      })
      .finally(() => setLoading(false));
  };

  if (error || !cow) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error ?? MESSAGES.COW_NOT_FOUND}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={reload}
          accessibilityLabel="Retry"
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.earTag}>{cow.earTag}</Text>
          <CowStatusBadge status={cow.status} />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Sex</Text>
          <Text style={styles.value}>{cow.sex}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Pen</Text>
          <Text style={styles.value}>{cow.pen}</Text>
        </View>
        {cow.weight != null && (
          <View style={styles.row}>
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.value}>{cow.weight} kg</Text>
          </View>
        )}
        {dailyWeightGain != null && (
          <View style={styles.row}>
            <Text style={styles.label}>Daily weight gain</Text>
            <Text style={styles.value}>{dailyWeightGain} kg/day</Text>
          </View>
        )}
        <View style={styles.row}>
          <Text style={styles.label}>Created</Text>
          <Text style={styles.valueSmall}>
            {formatAbsoluteDate(cow.createdAt)}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Updated</Text>
          <Text style={styles.valueSmall}>
            {formatAbsoluteDate(cow.updatedAt)}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Timeline</Text>
      <View style={styles.timeline}>
        {sortedEvents.length === 0 ? (
          <Text style={styles.emptyTimeline}>No events yet.</Text>
        ) : (
          sortedEvents.map(event => (
            <TimelineEvent key={event.id} event={event} />
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: typography.fontSizes.body,
    color: colors.error,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  earTag: {
    fontSize: typography.fontSizes.headline,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
  },
  value: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.medium,
    color: colors.text,
  },
  valueSmall: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.subtitle,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  timeline: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  emptyTimeline: {
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  retryButton: {
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
  },
  retryButtonText: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.semibold,
    color: colors.surface,
  },
});

export { CowDetailScreen };
