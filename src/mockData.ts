import { Place } from './types';

export const MOCK_PLACES: Place[] = [
  {
    id: 'place_001',
    name: 'UCSD Bookstore',
    latitude: 32.8801,
    longitude: -117.234,
    radius: 200,
    tasks: [
      {
        id: 'task_001',
        title: 'Buy pen',
        completed: false,
        triggerOnEnter: true,
        triggerOnExit: true,
        createdAt: '2026-07-02',
      },
      {
        id: 'task_002',
        title: 'Buy notebook',
        completed: false,
        triggerOnEnter: true,
        triggerOnExit: true,
        createdAt: '2026-07-02',
      },
      {
        id: 'task_003',
        title: 'Buy highlighter',
        completed: true,
        triggerOnEnter: true,
        triggerOnExit: true,
        createdAt: '2026-07-02',
      },
    ],
  },
  {
    id: 'place_002',
    name: "Trader Joe's",
    latitude: 32.872,
    longitude: -117.211,
    radius: 150,
    tasks: [
      {
        id: 'task_004',
        title: 'Buy eggs',
        completed: false,
        triggerOnEnter: true,
        triggerOnExit: true,
        createdAt: '2026-07-02',
      },
      {
        id: 'task_005',
        title: 'Buy milk',
        completed: false,
        triggerOnEnter: true,
        triggerOnExit: true,
        createdAt: '2026-07-02',
      },
    ],
  },
  {
    id: 'place_003',
    name: 'Geisel Library',
    latitude: 32.881,
    longitude: -117.237,
    radius: 250,
    tasks: [
      {
        id: 'task_006',
        title: 'Return library book',
        completed: false,
        triggerOnEnter: true,
        triggerOnExit: false,
        createdAt: '2026-07-02',
      },
    ],
  },
];
