export type RootStackParamList = {
  SignIn: undefined;
  MainTabs: undefined;
  TaskDetail: { taskId: string };
  WorkspaceDetail: { workspaceId: string };
};

export type MainTabsParamList = {
  Home: undefined;
  Workspaces: undefined;
  Notifications: undefined;
  Profile: undefined;
};
