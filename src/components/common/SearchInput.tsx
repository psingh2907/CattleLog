/**
 * SearchInput - Text input for search with placeholder
 */

import React from 'react';

import { TextInput, View, StyleSheet } from 'react-native';

import { colors, spacing, typography, borderRadius } from '@/theme';

type SearchInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

const SearchInput = ({
  value,
  onChangeText,
  placeholder = 'Search by ear tag…',
}: SearchInputProps) => {
  return (
    <View style={styles.wrapper}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search by ear tag"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
  },
  input: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.fontSizes.body,
    color: colors.text,
  },
});

export { SearchInput };
