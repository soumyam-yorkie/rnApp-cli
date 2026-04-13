import {
  HubNotification,
  HubTask,
  TaskStatus,
  UserProfile,
  Workspace,
} from '../types/models';

export const tasks: HubTask[] = [
  {
    id: 'task-1',
    title: 'Finalize GTM discovery summary',
    dueDate: '2026-04-18',
    status: 'In Progress',
    priority: 'Critical',
    progress: 70,
    notes: 'Need final review from RevOps.',
    workspaceId: 'ws-1',
  },
  {
    id: 'task-2',
    title: 'Prepare pricing model v2 inputs',
    dueDate: '2026-04-20',
    status: 'Todo',
    priority: 'Warning',
    progress: 20,
    notes: 'Collect baseline data from analytics.',
    workspaceId: 'ws-2',
  },
  {
    id: 'task-3',
    title: 'Follow-up on migration blockers',
    dueDate: '2026-04-12',
    status: 'Blocked',
    priority: 'Critical',
    progress: 45,
    notes: 'Waiting for API keys from security.',
    workspaceId: 'ws-1',
  },
];

export const workspaces: Workspace[] = [
  {
    id: 'ws-1',
    name: 'Patriot Pay Billing Rollout',
    stage: 'Execution',
    description: 'Launch checklist and cross-team execution updates.',
    updates: [
      {
        id: 'u-1',
        author: 'Ava',
        message: 'Completed test migration for staging cohort.',
        createdAt: '2026-04-12T09:22:00Z',
      },
      {
        id: 'u-2',
        author: 'Noah',
        message: 'Pending production keys before next deploy.',
        createdAt: '2026-04-12T13:10:00Z',
      },
    ],
  },
  {
    id: 'ws-2',
    name: 'Q2 Pricing & Packaging',
    stage: 'Planning',
    description: 'Modeling options for SMB and enterprise segments.',
    updates: [
      {
        id: 'u-3',
        author: 'Mia',
        message: 'Draft assumptions synced with finance.',
        createdAt: '2026-04-11T17:42:00Z',
      },
    ],
  },
];

export const notifications: HubNotification[] = [
  {
    id: 'n-1',
    type: 'task',
    title: 'Task reassigned',
    body: 'Finalize GTM discovery summary moved to your queue.',
    createdAt: '2026-04-13T08:40:00Z',
    taskId: 'task-1',
    isRead: false,
  },
  {
    id: 'n-2',
    type: 'workspace',
    title: 'Workspace update',
    body: 'Patriot Pay Billing Rollout has a new blocker note.',
    createdAt: '2026-04-13T07:11:00Z',
    workspaceId: 'ws-1',
    isRead: false,
  },
];

export const defaultUserProfile: UserProfile = {
  id: 'user-1',
  name: 'Jordan York',
  role: 'Practice Lead',
  email: 'jordan@york.ie',
  notificationPreferences: {
    taskAssignments: true,
    mentions: true,
    dueReminders: true,
    quietHours: '22:00-07:00',
  },
};

export const statusOrder: TaskStatus[] = [
  'Todo',
  'In Progress',
  'Blocked',
  'Done',
];
