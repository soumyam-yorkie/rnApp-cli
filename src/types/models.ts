export type TaskStatus = 'Todo' | 'In Progress' | 'Blocked' | 'Done';
export type TaskPriority = 'Critical' | 'Warning' | 'Normal';

export type HubTask = {
  id: string;
  title: string;
  dueDate: string;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  notes: string;
  workspaceId: string;
};

export type WorkspaceUpdate = {
  id: string;
  author: string;
  message: string;
  createdAt: string;
};

export type Workspace = {
  id: string;
  name: string;
  stage: 'Planning' | 'Execution' | 'Review';
  description: string;
  updates: WorkspaceUpdate[];
};

export type HubNotification = {
  id: string;
  type: 'task' | 'workspace';
  title: string;
  body: string;
  createdAt: string;
  taskId?: string;
  workspaceId?: string;
  isRead: boolean;
};

export type UserProfile = {
  id: string;
  name: string;
  role: string;
  email: string;
  notificationPreferences: {
    taskAssignments: boolean;
    mentions: boolean;
    dueReminders: boolean;
    quietHours: string;
  };
};
