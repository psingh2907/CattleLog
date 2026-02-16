/**
 * CreateCowScreen - Form value types and defaults
 */

import { CowStatus } from '@/types/cow.types';

export type FormValues = {
  earTag: string;
  sex: 'Male' | 'Female';
  pen: string;
  status: CowStatus;
  weight: string;
};

export const DEFAULT_FORM_VALUES: FormValues = {
  earTag: '',
  sex: 'Female',
  pen: '',
  status: CowStatus.ACTIVE,
  weight: '',
};
