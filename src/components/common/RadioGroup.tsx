/**
 * RadioGroup - Horizontal or vertical radio options
 */

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import type { Option } from '@/types/common.types';

import { colors, spacing, typography, borderRadius } from '@/theme';

type RadioGroupProps<T extends string> = {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onSelect: (value: T) => void;
};

const RadioGroup = <T extends string>({
  label,
  value,
  options,
  onSelect,
}: RadioGroupProps<T>) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map(opt => {
          const isSelected = opt.value === value;
          return (
            <TouchableOpacity
              key={opt.value}
              style={[styles.option, isSelected && styles.optionSelected]}
              onPress={() => onSelect(opt.value)}
              activeOpacity={0.7}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
            >
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.medium,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  option: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + '20',
  },
  optionText: {
    fontSize: typography.fontSizes.body,
    color: colors.text,
  },
  optionTextSelected: {
    fontWeight: typography.fontWeights.semibold,
    color: colors.primary,
  },
});

export { RadioGroup };
