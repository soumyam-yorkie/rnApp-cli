import {
  HubNotification,
  HubTask,
  TaskStatus,
  UserProfile,
  Workspace,
} from '../types/models';
import {
  defaultUserProfile,
  notifications,
  tasks,
  workspaces,
} from './mockData';

type Session = { token: string; name: string; email: string };

let taskStore = [...tasks];
let workspaceStore = [...workspaces];
let notificationStore = [...notifications];
let profileStore = { ...defaultUserProfile };

const delay = async () => {
  await new Promise(resolve => setTimeout(resolve, 200));
};

export const hubApi = {
  async signIn(email: string, _password: string): Promise<Session> {
    await delay();
    return {
      token: `session-${Date.now()}`,
      email,
      name: email.split('@')[0],
    };
  },
  async getTasks(): Promise<HubTask[]> {
    await delay();
    return taskStore;
  },
  async getTask(taskId: string): Promise<HubTask | undefined> {
    await delay();
    return taskStore.find(task => task.id === taskId);
  },
  async updateTask(
    taskId: string,
    patch: Partial<Pick<HubTask, 'notes' | 'progress'>> & {
      status?: TaskStatus;
    },
  ): Promise<HubTask | undefined> {
    await delay();
    taskStore = taskStore.map(task =>
      task.id === taskId ? { ...task, ...patch } : task,
    );
    return taskStore.find(task => task.id === taskId);
  },
  async getWorkspaces(): Promise<Workspace[]> {
    await delay();
    return workspaceStore;
  },
  async getWorkspace(workspaceId: string): Promise<Workspace | undefined> {
    await delay();
    return workspaceStore.find(workspace => workspace.id === workspaceId);
  },
  async postWorkspaceUpdate(workspaceId: string, message: string) {
    await delay();
    workspaceStore = workspaceStore.map(workspace => {
      if (workspace.id !== workspaceId) {
        return workspace;
      }
      return {
        ...workspace,
        updates: [
          {
            id: `u-${Date.now()}`,
            author: 'You',
            message,
            createdAt: new Date().toISOString(),
          },
          ...workspace.updates,
        ],
      };
    });
  },
  async getNotifications(): Promise<HubNotification[]> {
    await delay();
    return notificationStore;
  },
  async markNotificationRead(id: string) {
    await delay();
    notificationStore = notificationStore.map(notification =>
      notification.id === id ? { ...notification, isRead: true } : notification,
    );
  },
  async getProfile(): Promise<UserProfile> {
    await delay();
    return profileStore;
  },
  async updateProfilePreferences(
    preferences: UserProfile['notificationPreferences'],
  ) {
    await delay();
    profileStore = { ...profileStore, notificationPreferences: preferences };
    return profileStore;
  },
};
