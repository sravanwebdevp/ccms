import { CitizenNotification, NotificationPreferences } from '../types/notification';

// Helper for dates
const now = new Date();
const minutesAgo = (m: number) => new Date(now.getTime() - m * 60 * 1000).toISOString();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 3600 * 1000).toISOString();

// In-Memory Database Store for Notifications
export const notificationsDatabase: CitizenNotification[] = [
  {
    notification_id: 'NTF-2026-001',
    citizen_id: 'USR-CIT-1001',
    title: 'Emergency Heavy Rainfall & Drainage Alert',
    message: 'GVMC Disaster Management Team warns of heavy rainfall (70mm+) in Coastal Zone 4 (Gajuwaka & Ward 45) over next 12 hours. Emergency response teams and high-capacity dewatering pumps deployed at Rythu Bazar junction.',
    type: 'Emergency Alert',
    priority: 'Emergency',
    status: 'Unread',
    is_read: false,
    department: 'GVMC Disaster Management & Public Health Wing',
    created_at: minutesAgo(15),
    updated_at: minutesAgo(15)
  },
  {
    notification_id: 'NTF-2026-002',
    citizen_id: 'USR-CIT-1001',
    title: 'Field Inspector Dispatched - Major Pipeline Leakage',
    message: 'Assistant Engineer Sri M. Ramesh Babu has performed on-site inspection for Grievance #GVMC-2026-89412 at Rythu Bazar, Ward 45. Replacement 12-inch isolation pipe dispatched from Zonal Store Yard.',
    type: 'Complaint Update',
    priority: 'High',
    status: 'Unread',
    is_read: false,
    related_complaint_id: 'GVMC-2026-89412',
    department: 'Water Works Division',
    created_at: hoursAgo(3),
    updated_at: hoursAgo(3)
  },
  {
    notification_id: 'NTF-2026-003',
    citizen_id: 'USR-CIT-1001',
    title: 'Citizen Charter SLA Reminder - Resolution Target Approaching',
    message: 'Your lodged grievance #GVMC-2026-89412 under Citizen Charter Rule CC-08 (Water Supply Maintenance) has 14 hours remaining within the statutory 24-hour SLA window.',
    type: 'SLA Reminder',
    priority: 'High',
    status: 'Unread',
    is_read: false,
    related_complaint_id: 'GVMC-2026-89412',
    department: 'Citizen Charter Monitoring Cell',
    created_at: hoursAgo(5),
    updated_at: hoursAgo(5)
  },
  {
    notification_id: 'NTF-2026-004',
    citizen_id: 'USR-CIT-1001',
    title: 'Grievance Auto-Assigned under Statutory SLA',
    message: 'Complaint #GVMC-2026-89412 has been auto-assigned to Ward 45 Water Works Assistant Engineer Sri M. Ramesh Babu (Contact: +91 94401 88201) as per Citizen Charter guidelines.',
    type: 'Complaint Assigned',
    priority: 'Medium',
    status: 'Read',
    is_read: true,
    related_complaint_id: 'GVMC-2026-89412',
    department: 'Water Works Division',
    created_at: hoursAgo(9),
    updated_at: hoursAgo(9)
  },
  {
    notification_id: 'NTF-2026-005',
    citizen_id: 'USR-CIT-1001',
    title: 'Complaint Registered Successfully',
    message: 'Your grievance regarding Major Pipeline Leakage in Gajuwaka Main Road has been registered under Docket #GVMC-2026-89412. Track real-time progress via CCMS Portal.',
    type: 'Complaint Update',
    priority: 'Medium',
    status: 'Read',
    is_read: true,
    related_complaint_id: 'GVMC-2026-89412',
    department: 'Water Works Division',
    created_at: hoursAgo(10),
    updated_at: hoursAgo(10)
  },
  {
    notification_id: 'NTF-2026-006',
    citizen_id: 'USR-CIT-1001',
    title: 'GVMC Announcement: Special Property Tax Rebate Drive',
    message: 'Government of Andhra Pradesh announces 5% Early Bird Discount on GVMC Property Tax & Water Charges paid before August 15, 2026 via CCMS Portal or Ward Secretariats.',
    type: 'Government Announcement',
    priority: 'Medium',
    status: 'Unread',
    is_read: false,
    department: 'GVMC Revenue & Finance Wing',
    created_at: daysAgo(1),
    updated_at: daysAgo(1)
  },
  {
    notification_id: 'NTF-2026-007',
    citizen_id: 'USR-CIT-1001',
    title: 'Citizen Charter SLA Gazette Revision 2026',
    message: 'GVMC Municipal Council has updated Citizen Charter Rule CC-02 (Birth & Death Certificate SLA reduced from 7 days to 72 hours) and Rule CC-10 (Streetlight repairs SLA set to 24 hours).',
    type: 'Citizen Charter Update',
    priority: 'Low',
    status: 'Read',
    is_read: true,
    department: 'Council Secretariat Wing',
    created_at: daysAgo(2),
    updated_at: daysAgo(2)
  },
  {
    notification_id: 'NTF-2026-008',
    citizen_id: 'USR-CIT-1001',
    title: 'Complaint Resolved: Pothole Bitumen Patching',
    message: 'Grievance #GVMC-2026-88900 (Pothole Patching near Simhachalam Station Road) has been resolved. Cold mix bitumen compaction completed. Please submit your citizen feedback.',
    type: 'Complaint Resolved',
    priority: 'Medium',
    status: 'Read',
    is_read: true,
    related_complaint_id: 'GVMC-2026-88900',
    department: 'Engineering Department (Roads)',
    created_at: daysAgo(3),
    updated_at: daysAgo(3)
  },
  {
    notification_id: 'NTF-2026-009',
    citizen_id: 'USR-CIT-1001',
    title: 'Complaint Formally Closed',
    message: 'Grievance #GVMC-2026-88900 has been closed following your 5-Star satisfaction rating and feedback.',
    type: 'Complaint Closed',
    priority: 'Low',
    status: 'Read',
    is_read: true,
    related_complaint_id: 'GVMC-2026-88900',
    department: 'Public Relations & Grievance Cell',
    created_at: daysAgo(3),
    updated_at: daysAgo(3)
  },
  {
    notification_id: 'NTF-2026-010',
    citizen_id: 'USR-CIT-1001',
    title: 'Scheduled CCMS Portal Maintenance Notice',
    message: 'GVMC Information Technology Cell will perform routine database indexing and cloud maintenance on Saturday from 01:00 AM to 03:00 AM IST. Emergency telephone helpline 1913 remains active.',
    type: 'System Notification',
    priority: 'Low',
    status: 'Read',
    is_read: true,
    department: 'GVMC IT & e-Governance Cell',
    created_at: daysAgo(4),
    updated_at: daysAgo(4)
  }
];

// User Notification Preferences DB Store
export const notificationPreferencesStore: Record<string, NotificationPreferences> = {
  'USR-CIT-1001': {
    citizen_id: 'USR-CIT-1001',
    channels: {
      email: true,
      sms: true,
      whatsapp: true,
      push: true
    },
    categories: {
      complaintUpdates: true,
      governmentAnnouncements: true,
      emergencyAlerts: true,
      slaReminders: true,
      charterUpdates: true
    }
  }
};
