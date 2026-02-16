/**
 * Cow Catalog App - Data model types
 */

export enum CowStatus {
  ACTIVE = 'Active',
  IN_TREATMENT = 'In Treatment',
  DECEASED = 'Deceased',
}

export type CowEventType =
  | 'weight_check'
  | 'treatment'
  | 'pen_move'
  | 'death'
  | 'created';

export interface CowEventMetadata {
  previousWeight?: number;
  newWeight?: number;
  previousPen?: string;
  newPen?: string;
  treatmentType?: string;
}

export interface CowEvent {
  id: string;
  type: CowEventType;
  date: string; // ISO date
  description: string;
  metadata?: CowEventMetadata;
}

export interface Cow {
  id: string; // UUID
  earTag: string; // Unique identifier
  sex: 'Male' | 'Female';
  pen: string;
  status: CowStatus;
  weight?: number; // kg
  dailyWeightGain?: number; // Calculated from events
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  events: CowEvent[];
}

export type StatusFilterValue = CowStatus | 'all';

export interface FilterState {
  searchQuery: string;
  statusFilter: StatusFilterValue;
  penFilter: string | 'all';
}

/** Input for creating a new cow (no id, timestamps, or events) */
export interface CreateCowInput {
  earTag: string;
  sex: 'Male' | 'Female';
  pen: string;
  status: CowStatus;
  weight?: number;
}
