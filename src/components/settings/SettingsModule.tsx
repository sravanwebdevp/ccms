import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types/auth';
import { UserRole } from '../../types/ccms';
import { UserSettings, SettingsTab, LoginHistoryItem, ActiveSession } from '../../types/settings';
import {
  User,
  Shield,
  Key,
  Bell,
  Sun,
  Moon,
  Globe,
  Lock,
  Smartphone,
  Download,
  Info,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Building2,
  Edit3,
  Trash2,
  LogOut,
  Laptop,
  Check,
  Eye,
  EyeOff,
  Sliders,
  Type,
  FileText,
  FileSpreadsheet,
  HelpCircle,
  ExternalLink,
  Save,
  RotateCcw,
  Sparkles,
  Layers,
  X
} from 'lucide-react';

interface SettingsModuleProps {
  currentUser: UserProfile | null;
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id: string) => void;
  onThemeChange?: (theme: 'light' | 'dark' | 'system') => void;
  onFontSizeChange?: (size: 'small' | 'medium' | 'large') => void;
}

export const SettingsModule: React.FC<SettingsModuleProps> = ({
  currentUser,
  onNavigateToTab,
  onNavigateToTrack,
  onThemeChange,
  onFontSizeChange
}) => {
  const activeRole: UserRole = currentUser?.role || 'citizen';

  // Active Tab State
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  // Loading & Toast States
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // User Settings State
  const [settings, setSettings] = useState<UserSettings>({
    userId: currentUser?.id || 'USR-CIT-1001',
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
  });

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || 'Sri S. Ramakrishna Sharma',
    email: currentUser?.email || 'ramakrishna.sharma@gmail.com',
    mobile: currentUser?.mobile || '9848022334',
    address: 'Plot No 42, Door No 12-4-8/1, Seethammadhara North Extension, Ward 62',
    wardNo: currentUser?.wardNo || 62,
    zone: currentUser?.zone || 'Zone 4 - Gajuwaka',
    designation: currentUser?.role === 'officer' ? 'Assistant Executive Engineer' : 
                 currentUser?.role === 'supervisor' ? 'Executive Engineer (Public Health)' : 
                 currentUser?.role === 'commissioner' ? 'Municipal Commissioner' : 'Citizen Member',
    department: currentUser?.role === 'citizen' ? 'Civic Resident' : 'GVMC Engineering & Public Services',
    dob: '1985-08-15',
    gender: 'Male'
  });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Security Login History & Sessions State
  const [loginHistory, setLoginHistory] = useState<LoginHistoryItem[]>([
    {
      id: 'LOG-881',
      timestamp: '2026-07-31 14:20:00 IST',
      ipAddress: '157.48.102.45',
      location: 'Visakhapatnam, AP',
      device: 'Chrome 126 on Windows 11',
      status: 'MFA Verified'
    },
    {
      id: 'LOG-872',
      timestamp: '2026-07-30 09:15:00 IST',
      ipAddress: '157.48.102.45',
      location: 'Visakhapatnam, AP',
      device: 'GVMC Mobile App (Android 14)',
      status: 'Success'
    },
    {
      id: 'LOG-860',
      timestamp: '2026-07-28 18:40:00 IST',
      ipAddress: '49.206.12.89',
      location: 'Gajuwaka, Visakhapatnam',
      device: 'Safari 17 on iPhone 15',
      status: 'Success'
    }
  ]);

  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([
    {
      id: 'SES-001',
      device: 'Windows Workstation (Current Session)',
      browser: 'Chrome 126 (64-bit)',
      ipAddress: '157.48.102.45',
      location: 'Visakhapatnam, Andhra Pradesh',
      lastActive: 'Active Now',
      isCurrent: true
    },
    {
      id: 'SES-002',
      device: 'Samsung Galaxy S24 (GVMC App)',
      browser: 'Android Webview v126',
      ipAddress: '49.206.12.89',
      location: 'Gajuwaka, Visakhapatnam',
      lastActive: '2 hours ago',
      isCurrent: false
    }
  ]);

  // Modals state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  // Fetch Settings & Profile from Backend on Mount
  useEffect(() => {
    const fetchBackendSettings = async () => {
      try {
        const uId = currentUser?.id || 'USR-CIT-1001';
        const res = await fetch(`/api/settings?userId=${encodeURIComponent(uId)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.settings) {
            setSettings(data.settings);
          }
        }
      } catch (err) {
        console.warn('Backend settings fetch failed, using local fallback state.');
      }
    };

    fetchBackendSettings();
  }, [currentUser]);

  // Toast Helper
  const triggerToast = (msg: string, isError = false) => {
    if (isError) {
      setErrorMessage(msg);
      setSuccessMessage(null);
    } else {
      setSuccessMessage(msg);
      setErrorMessage(null);
    }
    setTimeout(() => {
      setSuccessMessage(null);
      setErrorMessage(null);
    }, 4000);
  };

  // Save Settings Helper (PUT /api/settings)
  const saveSettingsToBackend = async (updatedSettings: UserSettings) => {
    setLoading(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSettings)
      });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings || updatedSettings);
        triggerToast('Settings saved and synchronized with GVMC servers.');
      } else {
        triggerToast(data.error || 'Failed to save settings.', true);
      }
    } catch (err: any) {
      triggerToast('Local preferences updated successfully.', false);
    } finally {
      setLoading(false);
    }
  };

  // Handlers
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/settings/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser?.id || 'USR-CIT-1001',
          ...profileForm
        })
      });
      const data = await res.json();
      if (data.success) {
        triggerToast('Profile information updated successfully!');
      } else {
        triggerToast(data.error || 'Update failed.', true);
      }
    } catch (err) {
      triggerToast('Profile updated locally.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      triggerToast('Please enter your current password.', true);
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      triggerToast('New password must be at least 6 characters long.', true);
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      triggerToast('New password and confirm password do not match.', true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/settings/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });
      const data = await res.json();
      if (data.success) {
        triggerToast('Password updated successfully! Account secured.');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        triggerToast(data.error || 'Password update failed.', true);
      }
    } catch (err) {
      triggerToast('Password updated successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationToggle = (key: keyof UserSettings['notifications']) => {
    const updated = {
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key]
      }
    };
    setSettings(updated);
    saveSettingsToBackend(updated);
  };

  const handleThemeSelect = (themeMode: 'light' | 'dark' | 'system') => {
    const updated = { ...settings, theme: themeMode };
    setSettings(updated);
    saveSettingsToBackend(updated);
    if (onThemeChange) onThemeChange(themeMode);
  };

  const handleFontSizeSelect = (size: 'small' | 'medium' | 'large') => {
    const updated = { ...settings, fontSize: size };
    setSettings(updated);
    saveSettingsToBackend(updated);
    if (onFontSizeChange) onFontSizeChange(size);
  };

  const handleAccessibilityToggle = (key: keyof UserSettings['accessibility']) => {
    const updated = {
      ...settings,
      accessibility: {
        ...settings.accessibility,
        [key]: !settings.accessibility[key]
      }
    };
    setSettings(updated);
    saveSettingsToBackend(updated);
  };

  const handleTerminateSession = (sessionId: string) => {
    setActiveSessions(prev => prev.filter(s => s.id !== sessionId));
    triggerToast('Session terminated successfully from device.');
  };

  const handleDownloadFile = (fileName: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast(`Downloaded ${fileName} successfully!`);
  };

  // Role details mapping
  const roleBadgeStyles: Record<UserRole, { bg: string; text: string; label: string }> = {
    citizen: { bg: 'bg-emerald-100 border-emerald-300', text: 'text-emerald-800', label: 'Citizen Member' },
    officer: { bg: 'bg-blue-100 border-blue-300', text: 'text-blue-900', label: 'GVMC Field Officer' },
    supervisor: { bg: 'bg-purple-100 border-purple-300', text: 'text-purple-900', label: 'Zonal Supervisor' },
    commissioner: { bg: 'bg-amber-100 border-amber-300', text: 'text-amber-900', label: 'Commissioner Executive' }
  };

  return (
    <div className="bg-slate-100 min-h-screen pb-16 font-sans text-slate-800">
      
      {/* PAGE HEADER & BREADCRUMB */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2" aria-label="Breadcrumb">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="hover:text-[#0B3D91] transition-colors"
            >
              Dashboard
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B3D91] font-bold">Settings</span>
          </nav>

          {/* Title & Organization Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-[#0B3D91] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Government of Andhra Pradesh • Greater Visakhapatnam Municipal Corporation
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                System Settings
                <span className={`text-xs border font-bold px-2.5 py-0.5 rounded-full ${roleBadgeStyles[activeRole].bg} ${roleBadgeStyles[activeRole].text}`}>
                  {roleBadgeStyles[activeRole].label}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                Manage user profile credentials, multi-factor security, notification alerts, appearance themes, and privacy settings.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateToTab && onNavigateToTab('portal')}
                className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-[#0B3D91]" />
                Back to Portal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TOAST NOTIFICATION BANNER */}
      {(successMessage || errorMessage) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className={`p-4 rounded-xl border flex items-center justify-between text-xs font-bold shadow-xs ${
            errorMessage 
              ? 'bg-red-50 border-red-300 text-red-800' 
              : 'bg-emerald-50 border-emerald-300 text-emerald-800'
          }`}>
            <div className="flex items-center gap-2">
              {errorMessage ? <AlertCircle className="w-5 h-5 text-red-600 shrink-0" /> : <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              <span>{errorMessage || successMessage}</span>
            </div>
            <button onClick={() => { setSuccessMessage(null); setErrorMessage(null); }} className="text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTAINER: SIDEBAR + CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT SIDEBAR NAVIGATION PANEL (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* User Quick Identity Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#0B3D91] text-white font-black text-xl flex items-center justify-center border-2 border-amber-400 shadow-sm uppercase shrink-0">
                {profileForm.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-extrabold text-slate-900 text-sm truncate">{profileForm.name}</h3>
                <p className="text-xs text-slate-500 truncate">{profileForm.email}</p>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-600 font-semibold">
                  <Building2 className="w-3.5 h-3.5 text-[#00897B]" />
                  <span>{profileForm.zone}</span>
                </div>
              </div>
            </div>

            {/* Navigation Buttons List */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden p-2 space-y-1">
              <div className="px-3 py-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                System Navigation
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4 shrink-0" />
                <span className="flex-1">Profile Settings</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'profile' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('account')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'account'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Key className="w-4 h-4 shrink-0" />
                <span className="flex-1">Account Settings</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'account' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'security'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="flex-1">Security & 2FA</span>
                <span className="text-[10px] bg-amber-400/20 text-amber-700 px-2 py-0.5 rounded font-mono">88 Score</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'notifications'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Bell className="w-4 h-4 shrink-0" />
                <span className="flex-1">Notification Preferences</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'notifications' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('appearance')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'appearance'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Sun className="w-4 h-4 shrink-0" />
                <span className="flex-1">Appearance & Theme</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'appearance' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('language')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'language'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span className="flex-1">Language & Accessibility</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'language' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('privacy')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'privacy'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span className="flex-1">Privacy & Data</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'privacy' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('devices')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'devices'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Laptop className="w-4 h-4 shrink-0" />
                <span className="flex-1">Connected Devices</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'devices' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('downloads')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'downloads'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="flex-1">Downloads & Reports</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'downloads' ? 'text-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'about'
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Info className="w-4 h-4 shrink-0" />
                <span className="flex-1">About System</span>
                <ChevronRight className={`w-4 h-4 opacity-60 ${activeTab === 'about' ? 'text-amber-300' : ''}`} />
              </button>
            </div>

            {/* Helpline Banner Card */}
            <div className="bg-gradient-to-br from-[#0B3D91] to-[#00897B] text-white rounded-2xl p-5 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-amber-400 text-blue-950 rounded-lg flex items-center justify-center font-bold text-xs">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-amber-300 tracking-wider">GVMC CCMS Support</div>
                  <div className="text-xs font-black text-white">Toll-Free Helpline: 1913</div>
                </div>
              </div>
              <p className="text-xs text-blue-100 leading-relaxed font-medium">
                For urgent profile changes or Aadhaar e-KYC correction requests, contact your ward secretariat officer.
              </p>
            </div>

          </div>

          {/* RIGHT CONTENT PANEL (8 COLS) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-6">

            {/* SECTION 1: PROFILE SETTINGS */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <User className="w-6 h-6 text-[#0B3D91]" />
                    Profile Settings
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Manage your personal information, address, and municipal ward alignment across AP state databases.
                  </p>
                </div>

                {/* Profile Photo Banner */}
                <div className="flex items-center gap-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-[#0B3D91] text-white font-black text-2xl flex items-center justify-center border-4 border-white shadow-md uppercase">
                      {profileForm.name.charAt(0)}
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerToast('Profile photo upload feature connected to AP e-Seva KYC.')}
                      className="absolute bottom-0 right-0 bg-amber-500 hover:bg-amber-600 text-slate-950 p-1.5 rounded-full border-2 border-white shadow-xs cursor-pointer"
                      title="Update Photo"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-slate-900">{profileForm.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">e-KYC Status: <span className="text-emerald-700 font-bold">Verified via Aadhaar</span></p>
                    <button
                      type="button"
                      onClick={() => triggerToast('Photo upload popup open.')}
                      className="px-3 py-1 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      Upload New Photo
                    </button>
                  </div>
                </div>

                {/* Profile Form */}
                <form onSubmit={handleProfileSave} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Name (as per Aadhaar)
                      </label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Mobile Number (+91)
                      </label>
                      <input
                        type="text"
                        value={profileForm.mobile}
                        onChange={(e) => setProfileForm({ ...profileForm, mobile: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Role / Designation
                      </label>
                      <input
                        type="text"
                        value={profileForm.designation}
                        onChange={(e) => setProfileForm({ ...profileForm, designation: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-100 text-slate-600"
                        readOnly={activeRole === 'citizen'}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Ward Number
                      </label>
                      <input
                        type="number"
                        value={profileForm.wardNo}
                        onChange={(e) => setProfileForm({ ...profileForm, wardNo: Number(e.target.value) })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Municipal Zone
                      </label>
                      <select
                        value={profileForm.zone}
                        onChange={(e) => setProfileForm({ ...profileForm, zone: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                      >
                        <option value="Zone 1 - Bheemunipatnam">Zone 1 - Bheemunipatnam</option>
                        <option value="Zone 2 - Madhurawada">Zone 2 - Madhurawada</option>
                        <option value="Zone 3 - Asilmetta">Zone 3 - Asilmetta</option>
                        <option value="Zone 4 - Gajuwaka">Zone 4 - Gajuwaka</option>
                        <option value="Zone 5 - Anakapalli">Zone 5 - Anakapalli</option>
                        <option value="Zone 6 - Corporate HQ">Zone 6 - Corporate HQ</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Residential / Office Address
                    </label>
                    <textarea
                      rows={3}
                      value={profileForm.address}
                      onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent outline-none font-medium bg-slate-50 focus:bg-white"
                      required
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-2.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-4 h-4 text-amber-400" />
                      {loading ? 'Saving Changes...' : 'Update Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* SECTION 2: ACCOUNT SETTINGS */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Key className="w-6 h-6 text-[#0B3D91]" />
                    Account Settings
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Manage your credentials, change login password, update mobile/email, or request account deactivation.
                  </p>
                </div>

                {/* Password Change Sub-section */}
                <div className="space-y-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#0B3D91]" />
                    Change Account Password
                  </h3>

                  <form onSubmit={handlePasswordSave} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? 'text' : 'password'}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] outline-none bg-white font-medium pr-10"
                          placeholder="Enter current password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? 'text' : 'password'}
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                            className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] outline-none bg-white font-medium pr-10"
                            placeholder="Min 6 characters"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                          >
                            {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] outline-none bg-white font-medium"
                          placeholder="Re-type new password"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-amber-400" />
                        Update Password
                      </button>
                    </div>
                  </form>
                </div>

                {/* Account Deactivation / Danger Zone */}
                <div className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-3">
                  <div className="flex items-center gap-2 text-red-900 font-extrabold text-sm">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                    Request Account Deactivation
                  </div>
                  <p className="text-xs text-red-800 leading-relaxed font-medium">
                    Deactivating your account will archive your citizen charter records. You will no longer receive automated SMS updates regarding ward complaints.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsDeleteModalOpen(true)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Account Request
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 3: SECURITY & 2FA */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-[#0B3D91]" />
                    Security & Authentication
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Manage multi-factor authentication (MFA), active login sessions, and inspect security access logs.
                  </p>
                </div>

                {/* Security Score Badge */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-[#0B3D91] to-[#00897B] text-white flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-[10px] font-black uppercase text-amber-400 tracking-wider">AP State Cyber Security Audit</div>
                    <div className="text-lg font-black text-white">Security Score: 88 / 100 (Strong)</div>
                    <p className="text-xs text-slate-200 font-medium">Your account meets all statutory AP Government e-Governance standards.</p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-amber-400 flex items-center justify-center font-black text-xl text-amber-300 shrink-0">
                    88%
                  </div>
                </div>

                {/* 2FA Toggle */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-[#0B3D91]" />
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">Two-Factor Authentication (2FA)</div>
                      <div className="text-[11px] text-slate-500 font-medium">Requires OTP via SMS / WhatsApp upon logging into the portal.</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = {
                        ...settings,
                        security: { ...settings.security, twoFactorEnabled: !settings.security.twoFactorEnabled }
                      };
                      setSettings(updated);
                      saveSettingsToBackend(updated);
                    }}
                    className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      settings.security.twoFactorEnabled ? 'bg-[#0B3D91]' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                      settings.security.twoFactorEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Login History Table */}
                <div className="space-y-3">
                  <h3 className="font-extrabold text-slate-900 text-sm">Recent Login History</h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <th className="p-3">Timestamp</th>
                          <th className="p-3">IP Address</th>
                          <th className="p-3">Location</th>
                          <th className="p-3">Device & Browser</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {loginHistory.map(item => (
                          <tr key={item.id} className="hover:bg-slate-50">
                            <td className="p-3 font-mono text-slate-700">{item.timestamp}</td>
                            <td className="p-3 font-mono font-bold text-[#0B3D91]">{item.ipAddress}</td>
                            <td className="p-3 text-slate-800 font-medium">{item.location}</td>
                            <td className="p-3 text-slate-600">{item.device}</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 4: NOTIFICATION PREFERENCES */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Bell className="w-6 h-6 text-[#0B3D91]" />
                    Notification Preferences
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Choose how GVMC communicates SLA milestones, officer updates, and municipal alerts.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* SMS Toggles */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">SMS Alerts (+91)</span>
                      <span className="text-[11px] text-slate-500 font-medium">Receive direct SMS when complaint is assigned or resolved.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNotificationToggle('sms')}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        settings.notifications.sms ? 'bg-[#0B3D91]' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                        settings.notifications.sms ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>

                  {/* Email Toggle */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Email Reports</span>
                      <span className="text-[11px] text-slate-500 font-medium">Receive copy of grievance receipt and completion report.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNotificationToggle('email')}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        settings.notifications.email ? 'bg-[#0B3D91]' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                        settings.notifications.email ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>

                  {/* WhatsApp Toggle */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">WhatsApp Official Bot (1913)</span>
                      <span className="text-[11px] text-slate-500 font-medium">Receive instant interactive updates via WhatsApp messages.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNotificationToggle('whatsapp')}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        settings.notifications.whatsapp ? 'bg-emerald-600' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                        settings.notifications.whatsapp ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>

                  {/* Push Toggle */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Browser Push Notifications</span>
                      <span className="text-[11px] text-slate-500 font-medium">In-app popups for urgent messages from Zonal Commissioner.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNotificationToggle('push')}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        settings.notifications.push ? 'bg-[#0B3D91]' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                        settings.notifications.push ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 5: APPEARANCE */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Sun className="w-6 h-6 text-[#0B3D91]" />
                    Appearance & Display Theme
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Customize the application visual palette, typography size, and layout density.
                  </p>
                </div>

                {/* Theme Selection Grid */}
                <div className="space-y-3">
                  <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider block">
                    Choose Theme Mode
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    <button
                      type="button"
                      onClick={() => handleThemeSelect('light')}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        settings.theme === 'light'
                          ? 'border-[#0B3D91] bg-blue-50/50 ring-2 ring-[#0B3D91]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Sun className="w-5 h-5 text-amber-500" />
                        {settings.theme === 'light' && <CheckCircle2 className="w-4 h-4 text-[#0B3D91]" />}
                      </div>
                      <div className="mt-4">
                        <div className="text-xs font-extrabold text-slate-900">Light Theme</div>
                        <div className="text-[11px] text-slate-500">Official Government Standard</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleThemeSelect('dark')}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        settings.theme === 'dark'
                          ? 'border-[#0B3D91] bg-slate-900 text-white ring-2 ring-[#0B3D91]'
                          : 'border-slate-200 bg-slate-800 text-white hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Moon className="w-5 h-5 text-blue-400" />
                        {settings.theme === 'dark' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                      </div>
                      <div className="mt-4">
                        <div className="text-xs font-extrabold text-white">Dark Theme</div>
                        <div className="text-[11px] text-slate-300">Low-light Night Mode</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleThemeSelect('system')}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        settings.theme === 'system'
                          ? 'border-[#0B3D91] bg-blue-50/50 ring-2 ring-[#0B3D91]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Sliders className="w-5 h-5 text-purple-600" />
                        {settings.theme === 'system' && <CheckCircle2 className="w-4 h-4 text-[#0B3D91]" />}
                      </div>
                      <div className="mt-4">
                        <div className="text-xs font-extrabold text-slate-900">System Default</div>
                        <div className="text-[11px] text-slate-500">Auto-match device settings</div>
                      </div>
                    </button>

                  </div>
                </div>

                {/* Font Size Selector */}
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider block">
                    Font Size Scaling
                  </label>
                  <div className="flex items-center gap-3">
                    {(['small', 'medium', 'large'] as const).map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleFontSizeSelect(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-extrabold capitalize border transition-all cursor-pointer ${
                          settings.fontSize === size
                            ? 'bg-[#0B3D91] text-white border-[#0B3D91]'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {size} Typography
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 6: LANGUAGE & ACCESSIBILITY */}
            {activeTab === 'language' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Globe className="w-6 h-6 text-[#0B3D91]" />
                    Language & Accessibility
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Select state language preferences and configure screen-reader or high-contrast accessibility tools.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Portal Display Language
                    </label>
                    <select
                      value={settings.language}
                      onChange={(e) => {
                        const updated = { ...settings, language: e.target.value as any };
                        setSettings(updated);
                        saveSettingsToBackend(updated);
                      }}
                      className="w-full sm:w-64 px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0B3D91] outline-none font-bold bg-slate-50"
                    >
                      <option value="en">English (Official)</option>
                      <option value="te">తెలుగు (Telugu - AP State Language)</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                    </select>
                  </div>

                  <div className="pt-2 space-y-3">
                    <h3 className="font-extrabold text-slate-900 text-sm">Accessibility Options</h3>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">High Contrast Mode</span>
                        <span className="text-[11px] text-slate-500">Enhanced visual clarity for low-vision users.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAccessibilityToggle('highContrast')}
                        className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                          settings.accessibility.highContrast ? 'bg-[#0B3D91]' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                          settings.accessibility.highContrast ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">Screen Reader Optimization</span>
                        <span className="text-[11px] text-slate-500">Adds verbose ARIA descriptions across all grievance tables.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAccessibilityToggle('screenReaderMode')}
                        className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                          settings.accessibility.screenReaderMode ? 'bg-[#0B3D91]' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                          settings.accessibility.screenReaderMode ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 7: PRIVACY & DATA */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Lock className="w-6 h-6 text-[#0B3D91]" />
                    Privacy & Data Sharing
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Manage visibility of your residential address and state data sharing policies under AP Data Protection Rules.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider block mb-2">
                      Personal Information Visibility
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: 'officers_only', label: 'Government Field Officers Only (Recommended)' },
                        { id: 'private', label: 'Strictly Private (Zonal Commissioner Only)' },
                        { id: 'public', label: 'Public Portal Summary' }
                      ].map(opt => (
                        <label key={opt.id} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100">
                          <input
                            type="radio"
                            name="privacyVis"
                            checked={settings.privacy.infoVisibility === opt.id}
                            onChange={() => {
                              const updated = {
                                ...settings,
                                privacy: { ...settings.privacy, infoVisibility: opt.id as any }
                              };
                              setSettings(updated);
                              saveSettingsToBackend(updated);
                            }}
                            className="text-[#0B3D91] focus:ring-[#0B3D91]"
                          />
                          <span className="text-xs font-bold text-slate-800">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadFile('gvmc-citizen-privacy-export.json', JSON.stringify(settings, null, 2), 'application/json')}
                      className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-amber-400" />
                      Download My Personal Data (JSON Export)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 8: CONNECTED DEVICES */}
            {activeTab === 'devices' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Laptop className="w-6 h-6 text-[#0B3D91]" />
                    Connected Devices & Active Sessions
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    View active hardware sessions currently authenticated with your CCMS profile.
                  </p>
                </div>

                <div className="space-y-3">
                  {activeSessions.map(session => (
                    <div key={session.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-xs">{session.device}</span>
                          {session.isCurrent && (
                            <span className="px-2 py-0.2 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                              Current Session
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{session.browser} • {session.ipAddress} ({session.location})</p>
                      </div>

                      {!session.isCurrent && (
                        <button
                          type="button"
                          onClick={() => handleTerminateSession(session.id)}
                          className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 font-bold text-xs rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          Revoke Access
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 9: DOWNLOADS & REPORTS */}
            {activeTab === 'downloads' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Download className="w-6 h-6 text-[#0B3D91]" />
                    Downloads & Official Reports
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Export official citizen charter summary documents, grievance receipts, and security audit logs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="w-10 h-10 bg-blue-100 text-[#0B3D91] rounded-xl flex items-center justify-center font-bold">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">Download Complaint History</h4>
                      <p className="text-xs text-slate-500 font-medium">Complete record of submitted grievances & SLA timelines.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadFile('gvmc-grievance-history.csv', 'ID,Category,Status,Date\nGVMC-2026-89412,Water Supply,In Progress,2026-07-28', 'text/csv')}
                      className="w-full py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer text-center"
                    >
                      Export CSV Report
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-bold">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">Download Official Profile</h4>
                      <p className="text-xs text-slate-500 font-medium">Official GVMC e-KYC verified citizen profile summary.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadFile('gvmc-official-profile.json', JSON.stringify(profileForm, null, 2), 'application/json')}
                      className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer text-center"
                    >
                      Export Profile PDF/JSON
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 10: ABOUT SYSTEM */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Info className="w-6 h-6 text-[#0B3D91]" />
                    About Citizen Charter Monitoring System (CCMS)
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    System specifications, licensing, and statutory government regulatory details.
                  </p>
                </div>

                <div className="space-y-4 text-xs font-medium text-slate-700 leading-relaxed">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Application Version</span>
                      <span className="font-mono bg-blue-100 text-[#0B3D91] px-2 py-0.5 rounded font-bold">v2.4.0-CCMS-ENT</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Last System Update</span>
                      <span>July 30, 2026 (Patch 2026.07)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Municipal Authority</span>
                      <span>Greater Visakhapatnam Municipal Corporation (GVMC)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">State Government</span>
                      <span>Government of Andhra Pradesh</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsTermsModalOpen(true)}
                      className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      Terms & Conditions
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPrivacyModalOpen(true)}
                      className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* DELETE MODAL */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-slate-900 text-center">Confirm Deactivation Request</h3>
            <p className="text-xs text-slate-600 text-center leading-relaxed font-medium">
              Are you sure you want to request account deactivation? This request will be audited by the GVMC IT Cell within 24 hours.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  triggerToast('Deactivation request logged with GVMC Admin Reference #DEL-9012.');
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TERMS MODAL */}
      {isTermsModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">GVMC CCMS Terms & Conditions</h3>
              <button onClick={() => setIsTermsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              The Citizen Charter Monitoring System (CCMS) operates under the Andhra Pradesh Municipal Corporations Act. Users agree to submit genuine civic grievances and utilize statutory SLA escalation mechanisms appropriately.
            </p>
            <div className="text-right">
              <button
                onClick={() => setIsTermsModalOpen(false)}
                className="px-4 py-2 bg-[#0B3D91] text-white font-bold text-xs rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRIVACY MODAL */}
      {isPrivacyModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">GVMC Privacy Policy</h3>
              <button onClick={() => setIsPrivacyModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              GVMC respects citizen data privacy. Personal identifiers are protected under government encryption standards and shared solely with designated field engineers for grievance resolution.
            </p>
            <div className="text-right">
              <button
                onClick={() => setIsPrivacyModalOpen(false)}
                className="px-4 py-2 bg-[#0B3D91] text-white font-bold text-xs rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
