/**
 * Header right "Add" button for CowListScreen
 */

import React from 'react';

import { Text, TouchableOpacity, StyleSheet } from 'react-native';

import type { RootStackParamList } from '@/types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { colors, spacing, typography } from '@/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CowList'>;

type ListHeaderAddButtonProps = { navigation: NavigationProp };

const ListHeaderAddButton = ({ navigation }: ListHeaderAddButtonProps) => (
  <TouchableOpacity
    onPress={() => navigation.navigate('CreateCow')}
    style={styles.headerButton}
    accessibilityLabel="Add cow"
  >
    <Text style={styles.headerButtonText}>Add</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  headerButton: { marginRight: spacing.md },
  headerButtonText: {
    color: colors.surface,
    fontSize: typography.fontSizes.body,
    fontWeight: typography.fontWeights.semibold,
  },
});

export { ListHeaderAddButton };
