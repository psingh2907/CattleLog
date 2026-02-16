/**
 * Centralized user-facing error and status messages.
 * Use these so copy is consistent and easy to change.
 */

export const MESSAGES = {
  COW_NOT_FOUND: 'Cow not found',
  FAILED_TO_LOAD_COWS: 'Failed to load cows',
  FAILED_TO_LOAD_COW: 'Failed to load cow',
  FAILED_TO_ADD_COW: 'Failed to add cow',
  ERROR_BOUNDARY_TITLE: 'Something went wrong',
  ERROR_BOUNDARY_SUBTITLE:
    'The app encountered an unexpected error. Please try again.',
} as const;
