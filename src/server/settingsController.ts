import { UserSettings, UserProfileData, LoginHistoryItem, ActiveSession } from '../types/settings';

// Default mock settings storage in memory
export const userSettingsStore: Record<string, UserSettings> = {
  'USR-CIT-1001': {
    userId: 'USR-CIT-1001',
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    language: 'en',
    accessibility: {
      highContrast: false,
      screenReaderMode: false,
      keyboardNavigation: true
    },
    notifications: {
      email: true,
      sms: true,
      whatsapp: true,
      push: true,
      complaintUpdates: true,
      govAnnouncements: true,
      emergencyAlerts: true
    },
    privacy: {
      infoVisibility: 'officers_only',
      shareWithStateDataCenter: true,
      shareWithGvmcDepts: true,
      activityHistoryEnabled: true
    },
    security: {
      twoFactorEnabled: true,
      twoFactorMethod: 'sms',
      securityScore: 88
    },
    updatedAt: new Date().toISOString()
  }
};

// Default user profile storage
export const userProfileStore: Record<string, UserProfileData> = {
  'USR-CIT-1001': {
    id: 'USR-CIT-1001',
    name: 'Sri S. Ramakrishna Sharma',
    email: 'ramakrishna.sharma@gmail.com',
    mobile: '9848022334',
    role: 'citizen',
    address: 'Plot No 42, Door No 12-4-8/1, Seethammadhara North Extension, Ward 62',
    wardNo: 62,
    zone: 'Zone 4 - Gajuwaka',
    dob: '1985-08-15',
    gender: 'Male',
    avatarUrl: ''
  },
  'USR-OFF-2002': {
    id: 'USR-OFF-2002',
    name: 'Sri M. Ramesh Babu',
    email: 'ramesh.babu@gvmc.gov.in',
    mobile: '9440188220',
    role: 'officer',
    designation: 'Assistant Executive Engineer',
    department: 'Water Works Division',
    address: 'GVMC Zonal Office, Zone 4 - Gajuwaka, Visakhapatnam',
    wardNo: 62,
    zone: 'Zone 4 - Gajuwaka'
  },
  'USR-[#SUP-3003]': {
    id: 'USR-[#SUP-3003]',
    name: 'Smt. K. Anjaneyulu',
    email: 'k.anjaneyulu@gvmc.gov.in',
    mobile: '9849100223',
    role: 'supervisor',
    designation: 'Executive Engineer (Public Health)',
    department: 'Public Health & Sanitation',
    address: 'GVMC Head Office, Asilmetta, Visakhapatnam',
    zone: 'Zone 4 & 5 Supervision'
  },
  'USR-[#COMM-4004]': {
    id: 'USR-[#COMM-4004]',
    name: 'Dr. P. Mallikarjuna Rao, IAS',
    email: 'commissioner@gvmc.gov.in',
    mobile: '9440001000',
    role: 'commissioner',
    designation: 'Municipal Commissioner',
    department: 'Executive Command Center',
    address: 'GVMC Headquarters, Tenneti Bhavan, Visakhapatnam'
  }
};

// Sample Login History Data
export const sampleLoginHistory: LoginHistoryItem[] = [
  {
    id: 'LOG-881',
    timestamp: '2026-07-31T14:20:00Z',
    ipAddress: '157.48.102.45',
    location: 'Visakhapatnam, Andhra Pradesh',
    device: 'Chrome 126 on Windows 11',
    status: 'MFA Verified'
  },
  {
    id: 'LOG-872',
    timestamp: '2026-07-30T09:15:00Z',
    ipAddress: '157.48.102.45',
    location: 'Visakhapatnam, Andhra Pradesh',
    device: 'GVMC Mobile App (Android 14)',
    status: 'Success'
  },
  {
    id: 'LOG-860',
    timestamp: '2026-07-28T18:40:00Z',
    ipAddress: '49.206.12.89',
    location: 'Gajuwaka, Visakhapatnam',
    device: 'Safari 17 on iPhone 15',
    status: 'Success'
  },
  {
    id: 'LOG-845',
    timestamp: '2026-07-25T11:05:00Z',
    ipAddress: '182.73.91.12',
    location: 'Hyderabad, Telangana',
    device: 'Firefox 125 on Linux',
    status: 'Success'
  }
];

// Sample Active Sessions
export const sampleActiveSessions: ActiveSession[] = [
  {
    id: 'SES-001',
    device: 'Windows Desktop (Workstation)',
    browser: 'Chrome 126 (Official Build)',
    ipAddress: '157.48.102.45',
    location: 'Visakhapatnam, AP, India',
    lastActive: 'Active Now',
    isCurrent: true
  },
  {
    id: 'SES-002',
    device: 'GVMC Citizen Portal App',
    browser: 'Android 14 (Samsung Galaxy S24)',
    ipAddress: '49.206.12.89',
    location: 'Gajuwaka, Visakhapatnam',
    lastActive: '2 hours ago',
    isCurrent: false
  }
];
