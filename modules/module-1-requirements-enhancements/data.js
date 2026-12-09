import { uid } from '../../shared/storage.js';

export const STORAGE_KEY = 'pxa_module1_cards';

export const STAGES = [
  { id: 'under-investigation', label: 'Under Investigation' },
  { id: 'pitch-in-progress', label: 'Pitch in Progress' },
  { id: 'ready-to-present', label: 'Ready to Present' },
  { id: 'in-design', label: 'In Design' },
  { id: 'released', label: 'Released' },
];

export function seedCards() {
  const now = Date.now();
  return [
    {
      id: uid('card'),
      title: 'Export reports to Excel',
      customer: 'Acme Labs',
      owner: 'u1',
      status: 'under-investigation',
      priority: 'medium',
      notes: 'Customer wants to export the visits dashboard to Excel with filters applied.',
      milestones: [{ label: 'Discovery call', date: '2026-01-10', done: true }],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid('card'),
      title: 'E-signature in CRM',
      customer: 'Bio Andina',
      owner: 'u2',
      status: 'pitch-in-progress',
      priority: 'high',
      notes: 'Pitch scheduled with LATAM stakeholders.',
      milestones: [
        { label: 'Discovery call', date: '2025-12-01', done: true },
        { label: 'Pitch to stakeholders', date: '2026-01-20', done: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid('card'),
      title: 'Real-time inventory alerts',
      customer: 'Farma Sur',
      owner: 'u1',
      status: 'ready-to-present',
      priority: 'high',
      notes: 'Ready to present to regional leadership next week.',
      milestones: [{ label: 'Pitch to stakeholders', date: '2025-12-15', done: true }],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid('card'),
      title: 'Metrics dashboard redesign',
      customer: 'Multiple customers',
      owner: 'u3',
      status: 'in-design',
      priority: 'medium',
      notes: 'UX is working on high-fidelity wireframes.',
      milestones: [
        { label: 'Pitch approval', date: '2025-11-20', done: true },
        { label: 'Design delivery', date: '2026-01-05', done: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid('card'),
      title: 'WhatsApp Business integration',
      customer: 'Clínica del Valle',
      owner: 'u2',
      status: 'released',
      priority: 'high',
      notes: 'Shipped in the November release.',
      milestones: [{ label: 'Release', date: '2025-11-28', done: true }],
      createdAt: now,
      updatedAt: now,
    },
  ];
}
