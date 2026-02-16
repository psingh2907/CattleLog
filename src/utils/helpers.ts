/**
 * Utility helpers
 * Pure functions for formatting and calculations.
 */

import { formatDistanceToNow, format } from 'date-fns';

const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === 'x' ? r : (r % 4) + 8;
    return v.toString(16);
  });
};

/** Human-readable relative time (e.g. "2 days ago") */
const formatRelativeDate = (isoDate: string): string => {
  try {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return isoDate;
  }
};

/** Latest event date from cow (for list "last event" column) */
const getLastEventDate = (events: { date: string }[]): string | null => {
  if (!events || events.length === 0) return null;
  const sorted = [...events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return sorted[0].date;
};

/** Format date for timeline (e.g. "14 Feb 2025, 10:30") */
const formatAbsoluteDate = (isoDate: string): string => {
  try {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;
    return format(date, 'd MMM yyyy, HH:mm');
  } catch {
    return isoDate;
  }
};

/** Daily weight gain (kg/day) from weight_check events: (latest - earliest) / days between */
const calculateDailyWeightGain = (
  events: { type: string; date: string; metadata?: { newWeight?: number } }[]
): number | null => {
  const weightEvents = events
    .filter((e) => e.type === 'weight_check' && e.metadata?.newWeight != null)
    .map((e) => ({ date: new Date(e.date).getTime(), weight: e.metadata!.newWeight! }))
    .filter((e) => !Number.isNaN(e.date));
  if (weightEvents.length < 2) return null;
  const sorted = [...weightEvents].sort((a, b) => a.date - b.date);
  const earliest = sorted[0];
  const latest = sorted[sorted.length - 1];
  const daysBetween = (latest.date - earliest.date) / (1000 * 60 * 60 * 24);
  if (daysBetween <= 0) return null;
  const gain = (latest.weight - earliest.weight) / daysBetween;
  return Math.round(gain * 100) / 100;
};

export {
  generateUUID,
  formatRelativeDate,
  getLastEventDate,
  formatAbsoluteDate,
  calculateDailyWeightGain,
};
