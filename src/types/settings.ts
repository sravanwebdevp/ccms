export type SettingsTab = 
  | 'profile'
  | 'account'
  | 'security'
  | 'notifications'
  | 'appearance'
  | 'language'
  | 'privacy'
  | 'devices'
  | 'downloads'
  | 'about';

export interface UserSettings {
  userId: string;
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  compactMode: boolean;
  language: 'en' | 'te' | 'hi';
  accessibility: {
    highContrast: boolean;
    screenReaderMode: boolean;
    keyboardNavigation: boolean;
  };
  notifications: {
    email: boolean;
    sms: boolean;
    whatsapp: boolean;
    push: boolean;
    complaintUpdates: boolean;
    govAnnouncements: boolean;
    emergencyAlerts: boolean;
  };
  privacy: {
    infoVisibility: 'public' | 'officers_only' | 'private';
    shareWithStateDataCenter: boolean;
    shareWithGvmcDepts: boolean;
    activityHistoryEnabled: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
    twoFactorMethod: 'sms' | 'totp' | 'ekyc';
    securityScore: number;
  };
  updatedAt: string;
}

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'citizen' | 'officer' | 'supervisor' | 'commissioner';
  address: string;
  wardNo?: number;
  zone?: string;
  designation?: string;
  department?: string;
  avatarUrl?: string;
  dob?: string;
  gender?: string;
}

export interface LoginHistoryItem {
  id: string;
  timestamp: string;
  ipAddress: string;
  location: string;
  device: string;
  status: 'Success' | 'Failed' | 'MFA Verified';
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  ipAddress: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}
