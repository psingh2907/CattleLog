/**
 * Navigation param list types.
 * Centralized so screens import from @/types/navigation instead of the navigator.
 */

export type RootStackParamList = {
  CowList: undefined;
  CowDetail: { cowId: string };
  CreateCow: undefined;
};
