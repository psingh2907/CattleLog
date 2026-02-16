/**
 * Mock data generator - 10–15 sample cows for first load
 */

import { Cow, CowEvent, CowStatus } from '@/types/cow.types';
import { generateUUID } from '@/utils/helpers';

const now = new Date();
const iso = (daysAgo: number) => {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

const generateMockCows = (): Cow[] => {
  const eventsFor = (createdAt: string, extras: CowEvent[] = []): CowEvent[] => {
    const created: CowEvent = {
      id: generateUUID(),
      type: 'created',
      date: createdAt,
      description: 'Cow added to catalog',
    };
    return [created, ...extras];
  };

  const cows: Cow[] = [
    {
      id: generateUUID(),
      earTag: '1001',
      sex: 'Female',
      pen: 'A1',
      status: CowStatus.ACTIVE,
      weight: 420,
      createdAt: iso(14),
      updatedAt: iso(1),
      events: eventsFor(iso(14), [
        {
          id: generateUUID(),
          type: 'weight_check',
          date: iso(7),
          description: 'Weight check',
          metadata: { previousWeight: 410, newWeight: 418 },
        },
        {
          id: generateUUID(),
          type: 'weight_check',
          date: iso(1),
          description: 'Weight check',
          metadata: { previousWeight: 418, newWeight: 420 },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1002',
      sex: 'Male',
      pen: 'A1',
      status: CowStatus.ACTIVE,
      weight: 480,
      createdAt: iso(20),
      updatedAt: iso(3),
      events: eventsFor(iso(20), [
        {
          id: generateUUID(),
          type: 'pen_move',
          date: iso(10),
          description: 'Moved to A1',
          metadata: { previousPen: 'B1', newPen: 'A1' },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1003',
      sex: 'Female',
      pen: 'A2',
      status: CowStatus.IN_TREATMENT,
      weight: 390,
      createdAt: iso(30),
      updatedAt: iso(2),
      events: eventsFor(iso(30), [
        {
          id: generateUUID(),
          type: 'treatment',
          date: iso(2),
          description: 'Antibiotic course started',
          metadata: { treatmentType: 'Antibiotic' },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1004',
      sex: 'Male',
      pen: 'B1',
      status: CowStatus.ACTIVE,
      createdAt: iso(5),
      updatedAt: iso(5),
      events: eventsFor(iso(5)),
    },
    {
      id: generateUUID(),
      earTag: '1005',
      sex: 'Female',
      pen: 'A2',
      status: CowStatus.ACTIVE,
      weight: 445,
      createdAt: iso(45),
      updatedAt: iso(0),
      events: eventsFor(iso(45), [
        {
          id: generateUUID(),
          type: 'weight_check',
          date: iso(14),
          description: 'Weight check',
          metadata: { previousWeight: 430, newWeight: 438 },
        },
        {
          id: generateUUID(),
          type: 'weight_check',
          date: iso(0),
          description: 'Weight check',
          metadata: { previousWeight: 438, newWeight: 445 },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1006',
      sex: 'Male',
      pen: 'B2',
      status: CowStatus.DECEASED,
      weight: 0,
      createdAt: iso(60),
      updatedAt: iso(8),
      events: eventsFor(iso(60), [
        {
          id: generateUUID(),
          type: 'death',
          date: iso(8),
          description: 'Deceased',
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1007',
      sex: 'Female',
      pen: 'A1',
      status: CowStatus.ACTIVE,
      weight: 398,
      createdAt: iso(12),
      updatedAt: iso(1),
      events: eventsFor(iso(12)),
    },
    {
      id: generateUUID(),
      earTag: '1008',
      sex: 'Male',
      pen: 'B1',
      status: CowStatus.IN_TREATMENT,
      weight: 510,
      createdAt: iso(8),
      updatedAt: iso(0),
      events: eventsFor(iso(8), [
        {
          id: generateUUID(),
          type: 'treatment',
          date: iso(0),
          description: 'Hoof treatment',
          metadata: { treatmentType: 'Hoof care' },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1009',
      sex: 'Female',
      pen: 'A2',
      status: CowStatus.ACTIVE,
      weight: 432,
      createdAt: iso(22),
      updatedAt: iso(4),
      events: eventsFor(iso(22), [
        {
          id: generateUUID(),
          type: 'pen_move',
          date: iso(4),
          description: 'Moved to A2',
          metadata: { previousPen: 'A1', newPen: 'A2' },
        },
      ]),
    },
    {
      id: generateUUID(),
      earTag: '1010',
      sex: 'Male',
      pen: 'B2',
      status: CowStatus.ACTIVE,
      createdAt: iso(3),
      updatedAt: iso(3),
      events: eventsFor(iso(3)),
    },
    {
      id: generateUUID(),
      earTag: '1011',
      sex: 'Female',
      pen: 'A1',
      status: CowStatus.ACTIVE,
      weight: 467,
      createdAt: iso(18),
      updatedAt: iso(2),
      events: eventsFor(iso(18)),
    },
    {
      id: generateUUID(),
      earTag: '1012',
      sex: 'Male',
      pen: 'B1',
      status: CowStatus.DECEASED,
      createdAt: iso(90),
      updatedAt: iso(15),
      events: eventsFor(iso(90), [
        {
          id: generateUUID(),
          type: 'death',
          date: iso(15),
          description: 'Deceased',
        },
      ]),
    },
  ];

  return cows;
};

export { generateMockCows };
