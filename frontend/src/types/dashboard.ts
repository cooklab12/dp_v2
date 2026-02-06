// Dashboard types

export interface UserDashboard {
  pendingActions: PendingAction[];
  myRules: MyRule[];
  recentActivity: Activity[];
  bookmarks: Bookmark[];
  notifications: Notification[];
  summaryMetrics: SummaryMetrics;
}

export interface PendingAction {
  id: string;
  type: string;
  title: string;
  description: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  actionUrl: string;
}

export interface MyRule {
  id: string;
  name: string;
  status: string;
  lastRun: string;
  passRate: number;
}

export interface Activity {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  icon: string;
}

export interface Bookmark {
  id: string;
  name: string;
  type: string;
  domain: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'ERROR' | 'SUCCESS' | 'INFO' | 'WARNING';
  timestamp: string;
  read: boolean;
}

export interface SummaryMetrics {
  myRulesCount: number;
  pendingApprovals: number;
  activePipelines: number;
  bookmarksCount: number;
  unreadNotifications: number;
}
