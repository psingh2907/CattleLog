/**
 * ErrorBoundary - Catches render errors and shows fallback UI
 */

import React, { ReactNode } from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import {
  ErrorBoundary as ReactErrorBoundary,
  FallbackProps,
} from 'react-error-boundary';

import { MESSAGES } from '@/constants';
import { colors, spacing, typography, borderRadius } from '@/theme';

type ErrorBoundaryProps = {
  children: ReactNode;
  onRetry?: () => void;
};

const ErrorFallback = ({ resetErrorBoundary }: FallbackProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.title}>{MESSAGES.ERROR_BOUNDARY_TITLE}</Text>
      <Text style={styles.subtitle}>{MESSAGES.ERROR_BOUNDARY_SUBTITLE}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={resetErrorBoundary}
        accessibilityLabel="Try again"
      >
        <Text style={styles.buttonText}>Try again</Text>
      </TouchableOpacity>
    </View>
  );
};

const ErrorBoundary = ({ children, onRetry }: ErrorBoundaryProps) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={onRetry}
      onError={(error, info) => {
        if (__DEV__) {
          console.error('[ErrorBoundary]', error, info.componentStack);
        }
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSizes.title,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
  },
  buttonText: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.semibold,
    color: colors.surface,
  },
});

export { ErrorBoundary };
