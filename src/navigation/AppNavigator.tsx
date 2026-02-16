/**
 * Root navigator
 */

import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { RootStackParamList } from '@/types/navigation';

import { CowDetailScreen } from '@/screens/CowDetailScreen';
import { CowListScreen } from '@/screens/CowListScreen';
import { CreateCowScreen } from '@/screens/CreateCowScreen';
import { colors, typography } from '@/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.surface,
        headerTitleStyle: {
          fontSize: typography.fontSizes.title,
          fontWeight: typography.fontWeights.semibold,
        },
      }}
    >
      <Stack.Screen
        name="CowList"
        component={CowListScreen}
        options={{ title: 'Cattle Log' }}
      />
      <Stack.Screen
        name="CowDetail"
        component={CowDetailScreen}
        options={{ title: 'Cow Details' }}
      />
      <Stack.Screen
        name="CreateCow"
        component={CreateCowScreen}
        options={{ title: 'Add Cow' }}
      />
    </Stack.Navigator>
  );
};

export type { RootStackParamList } from '@/types/navigation';
export { AppNavigator };
