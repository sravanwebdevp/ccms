export type NotificationType =
  | 'Complaint Update'
  | 'Complaint Assigned'
  | 'Complaint Resolved'
  | 'Complaint Closed'
  | 'SLA Reminder'
  | 'Government Announcement'
  | 'Citizen Charter Update'
  | 'Emergency Alert'
  | 'System Notification';

export type NotificationPriority = 'Low' | 'Medium' | 'High' | 'Emergency';

export type NotificationStatus = 'Read' | 'Unread';

export interface CitizenNotification {
  notification_id: string;
  citizen_id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  status: NotificationStatus;
  related_complaint_id?: string;
  department?: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

export interface NotificationPreferences {
  citizen_id: string;
  channels: {
    email: boolean;
    sms: boolean;
    whatsapp: boolean;
    push: boolean;
  };
  categories: {
    complaintUpdates: boolean;
    governmentAnnouncements: boolean;
    emergencyAlerts: boolean;
    slaReminders: boolean;
    charterUpdates: boolean;
  };
}

export interface NotificationSummaryStats {
  total: number;
  unread: number;
  read: number;
  highPriority: number;
}
