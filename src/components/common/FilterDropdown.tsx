/**
 * FilterDropdown - Pressable that opens modal with options
 */

import React, { useState, useCallback } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';

import type { Option } from '@/types/common.types';

import { colors, spacing, typography, borderRadius } from '@/theme';

type FilterDropdownProps<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onSelect: (value: T) => void;
};

const FilterDropdown = <T extends string>({
  label,
  value,
  options,
  onSelect,
}: FilterDropdownProps<T>) => {
  const [visible, setVisible] = useState(false);
  const currentOption = options.find(o => o.value === value);
  const displayText = currentOption?.label ?? value;

  const handleSelect = useCallback(
    (v: T) => {
      onSelect(v);
      setVisible(false);
    },
    [onSelect],
  );

  return (
    <>
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setVisible(true)}
        activeOpacity={0.7}
        accessibilityLabel={`${label}: ${displayText}`}
      >
        <Text style={styles.triggerLabel}>{label}</Text>
        <Text style={styles.triggerValue}>{displayText} ▼</Text>
      </TouchableOpacity>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>{label}</Text>
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === value && styles.optionSelected,
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      item.value === value && styles.optionTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 120,
  },
  triggerLabel: {
    fontSize: typography.fontSizes.caption,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  triggerValue: {
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.medium,
    color: colors.text,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modal: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    maxHeight: 320,
    width: '100%',
    maxWidth: 320,
  },
  modalTitle: {
    fontSize: typography.fontSizes.subtitle,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  option: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  optionSelected: {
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

export { FilterDropdown };
