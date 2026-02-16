/**
 * Cow service - CRUD operations and persistence
 */

import { STORAGE_KEYS } from '@/constants';
import { generateMockCows } from '@/services/mockData';
import * as storage from '@/services/storage.service';
import { Cow, CreateCowInput, CowEvent } from '@/types/cow.types';
import { generateUUID } from '@/utils/helpers';


const getCows = async (): Promise<Cow[]> => {
  try {
    const stored = await storage.getItem<Cow[]>(STORAGE_KEYS.COWS);
    if (stored == null || !Array.isArray(stored) || stored.length === 0) {
      const mock = generateMockCows();
      await storage.setItem(STORAGE_KEYS.COWS, mock);
      return mock;
    }
    return stored;
  } catch (e) {
    if (e instanceof Error) {
      console.error('[CowService] getCows failed:', e.message);
    }
    throw e;
  }
};

const saveCows = async (cows: Cow[]): Promise<void> => {
  await storage.setItem(STORAGE_KEYS.COWS, cows);
};

const getCowById = async (id: string): Promise<Cow | null> => {
  const cows = await getCows();
  return cows.find(c => c.id === id) ?? null;
};

const addCow = async (input: CreateCowInput): Promise<Cow> => {
  const trimmedTag = input.earTag.trim();
  if (!trimmedTag) {
    throw new Error('Ear tag is required');
  }

  const cows = await getCows();
  const exists = cows.some(
    c => c.earTag.toLowerCase() === trimmedTag.toLowerCase(),
  );
  if (exists) {
    throw new Error(`A cow with ear tag "${trimmedTag}" already exists`);
  }

  const now = new Date().toISOString();
  const id = generateUUID();
  const createdEvent: CowEvent = {
    id: generateUUID(),
    type: 'created',
    date: now,
    description: 'Cow added to catalog',
  };

  const newCow: Cow = {
    id,
    earTag: trimmedTag,
    sex: input.sex,
    pen: input.pen,
    status: input.status,
    weight: input.weight,
    createdAt: now,
    updatedAt: now,
    events: [createdEvent],
  };

  cows.push(newCow);
  await saveCows(cows);
  return newCow;
};

export { getCows, saveCows, getCowById, addCow };
