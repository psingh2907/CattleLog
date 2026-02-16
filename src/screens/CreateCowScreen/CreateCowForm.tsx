/**
 * CreateCowForm - Form fields (ear tag, sex, pen, status, weight) with validation
 */

import React from 'react';

import { View, StyleSheet } from 'react-native';

import { Controller, Control, FieldErrors } from 'react-hook-form';

import type { FormValues } from './types';

import { FormInput, FilterDropdown, RadioGroup } from '@/components/common';
import { COW_SEX_OPTIONS, COW_STATUS_OPTIONS } from '@/constants';
import { spacing } from '@/theme';

type CreateCowFormProps = {
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
};

const CreateCowForm = ({ control, errors }: CreateCowFormProps) => (
  <>
    <Controller
      control={control}
      name="earTag"
      rules={{
        required: 'Ear tag is required',
        minLength: { value: 1, message: 'Ear tag is required' },
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <FormInput
          label="Ear tag (required)"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          error={errors.earTag?.message}
          placeholder="e.g. 2001"
          accessibilityLabel="Ear tag"
        />
      )}
    />

    <Controller
      control={control}
      name="sex"
      rules={{ required: 'Sex is required' }}
      render={({ field: { onChange, value } }) => (
        <RadioGroup
          label="Sex (required)"
          value={value}
          options={COW_SEX_OPTIONS}
          onSelect={onChange}
        />
      )}
    />

    <Controller
      control={control}
      name="pen"
      rules={{
        required: 'Pen is required',
        minLength: { value: 1, message: 'Pen is required' },
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <FormInput
          label="Pen (required)"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          error={errors.pen?.message}
          placeholder="e.g. A1"
          accessibilityLabel="Pen"
        />
      )}
    />

    <Controller
      control={control}
      name="status"
      render={({ field: { onChange, value } }) => (
        <View style={styles.statusRow}>
          <FilterDropdown
            label="Status"
            value={value}
            options={[...COW_STATUS_OPTIONS]}
            onSelect={onChange}
          />
        </View>
      )}
    />

    <Controller
      control={control}
      name="weight"
      rules={{
        validate: value => {
          const trimmed = value?.trim();
          if (!trimmed) return true;
          const num = Number(trimmed);
          if (Number.isNaN(num)) return 'Enter a valid number';
          if (num <= 0) return 'Weight must be positive';
          return true;
        },
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <FormInput
          label="Weight (optional, kg)"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          error={errors.weight?.message}
          placeholder="e.g. 450"
          keyboardType="numeric"
          accessibilityLabel="Weight"
        />
      )}
    />
  </>
);

const styles = StyleSheet.create({
  statusRow: {
    marginBottom: spacing.md,
  },
});

export { CreateCowForm };
