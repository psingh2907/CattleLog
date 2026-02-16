/**
 * Button - Primary action button
 */

import React from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { colors, spacing, typography, borderRadius } from '@/theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
};

const Button = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  accessibilityLabel,
}: ButtonProps) => (
  <TouchableOpacity
    style={[styles.button, disabled && styles.buttonDisabled]}
    onPress={onPress}
    disabled={disabled || loading}
    activeOpacity={0.8}
    accessibilityLabel={accessibilityLabel ?? title}
  >
    {loading ? (
      <ActivityIndicator color={colors.surface} />
    ) : (
      <Text style={styles.text}>{title}</Text>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
    opacity: 0.8,
  },
  text: {
    fontSize: typography.fontSizes.bodyLarge,
    fontWeight: typography.fontWeights.semibold,
    color: colors.surface,
  },
});

export { Button };
