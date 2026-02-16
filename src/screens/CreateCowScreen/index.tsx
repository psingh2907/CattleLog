/**
 * CreateCowScreen - Add cow form with validation, ear tag uniqueness, success feedback
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';

import { CreateCowForm } from './CreateCowForm';
import { DEFAULT_FORM_VALUES } from './types';

import type { FormValues } from './types';
import type { CreateCowInput } from '@/types/cow.types';
import type { RootStackParamList } from '@/types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Button } from '@/components/common';
import { MESSAGES } from '@/constants';
import { useCowStore } from '@/store/cowStore';
import { colors, spacing, typography } from '@/theme';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CreateCow'
>;

const usePreventLeaveWhenDirty = (
  isDirty: boolean,
  isSubmitting: boolean,
  didSubmitSuccessRef: { current: boolean },
) => {
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      if (didSubmitSuccessRef.current || !isDirty || isSubmitting) return;
      e.preventDefault();
      Alert.alert(
        'Discard changes?',
        'You have unsaved changes. Are you sure you want to leave?',
        [
          { text: "Don't leave", style: 'cancel', onPress: () => {} },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: () => navigation.dispatch(e.data.action),
          },
        ],
      );
    });
    return unsubscribe;
  }, [didSubmitSuccessRef, isDirty, isSubmitting, navigation]);
};

const CreateCowScreen = (): React.ReactElement => {
  const navigation = useNavigation<NavigationProp>();
  const addCow = useCowStore(s => s.addCow);
  const storeError = useCowStore(s => s.error);
  const clearError = useCowStore(s => s.clearError);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const didSubmitSuccessRef = useRef(false);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    defaultValues: DEFAULT_FORM_VALUES,
    mode: 'onBlur',
  });

  usePreventLeaveWhenDirty(isDirty, isSubmitting, didSubmitSuccessRef);

  const onSubmit = useCallback(
    async (data: FormValues) => {
      clearError();
      setIsSubmitting(true);
      const input: CreateCowInput = {
        earTag: data.earTag.trim(),
        sex: data.sex,
        pen: data.pen.trim(),
        status: data.status,
        weight: data.weight.trim() ? Number(data.weight.trim()) : undefined,
      };
      try {
        await addCow(input);
        didSubmitSuccessRef.current = true;
        setIsSubmitting(false);
        Alert.alert(
          'Cow added',
          `Ear tag ${input.earTag} has been added to the catalog.`,
          [{ text: 'OK', onPress: () => navigation.goBack() }],
        );
      } catch (e) {
        setIsSubmitting(false);
        const message =
          e instanceof Error ? e.message : MESSAGES.FAILED_TO_ADD_COW;
        const isEarTagError = /ear tag|already exists/i.test(message);
        isEarTagError
          ? setError('earTag', { type: 'manual', message })
          : Alert.alert('Error', message);
      }
    },
    [addCow, clearError, navigation, setError],
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <CreateCowForm control={control} errors={errors} />

        {storeError != null && (
          <Text style={styles.storeErrorText}>{storeError}</Text>
        )}

        <Button
          title="Add cow"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  storeErrorText: {
    fontSize: typography.fontSizes.body,
    color: colors.error,
    marginBottom: spacing.md,
  },
});

export { CreateCowScreen };
