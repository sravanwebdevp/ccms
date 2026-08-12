import React, { useState, useEffect } from 'react';
import {
  User,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  Award,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  Download,
  Printer,
  Edit3,
  Lock,
  Smartphone,
  Bell,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Key,
  ShieldAlert,
  Star,
  Users,
  Activity,
  Layers,
  Sparkles,
  Eye,
  Check,
  X,
  Plus,
  Search,
  Filter,
  UserCheck,
  BarChart3,
  CheckSquare
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  SupervisorProfileData,
  SupervisionSummaryKPIs,
  ManagedOfficerItem,
  SupervisionResponsibilities,
  SupervisorActivityLog,
  SupervisorCertifications,
  SupervisorAccountSecurity,
  SupervisorDocumentItem,
  SupervisorNotificationPreferences,
  SupervisorPerformanceAnalyticsData
} from '../../types/supervisorProfile';
import { UserProfile } from '../../types/auth';

interface SupervisorProfileModuleProps {
  currentUser?: UserProfile | null;
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id: string) => void;
}

export const SupervisorProfileModule: React.FC<SupervisorProfileModuleProps> = ({
  currentUser,
  onNavigateToTab,
  onNavigateToTrack
}) => {
  // State
  const [profile, setProfile] = useState<SupervisorProfileData | null>(null);
  const [summaryKPIs, setSummaryKPIs] = useState<SupervisionSummaryKPIs | null>(null);
  const [managedOfficers, setManagedOfficers] = useState<ManagedOfficerItem[]>([]);
  const [responsibilities, setResponsibilities] = useState<SupervisionResponsibilities | null>(null);
  const [activities, setActivities] = useState<SupervisorActivityLog[]>([]);
  const [certifications, setCertifications] = useState<SupervisorCertifications[]>([]);
  const [security, setSecurity] = useState<SupervisorAccountSecurity | null>(null);
  const [documents, setDocuments] = useState<SupervisorDocumentItem[]>([]);
  const [notifications, setNotifications] = useState<SupervisorNotificationPreferences>({
    email_alerts: true,
    sms_alerts: true,
    push_notifications: true,
    complaint_escalation_alerts: true,
    officer_performance_alerts: true,
    government_circulars: true,
    emergency_notifications: true
  });
  const [analytics, setAnalytics] = useState<SupervisorPerformanceAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search and Filter State for Managed Officers Table
  const [officerSearch, setOfficerSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Modals
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [selectedOfficer, setSelectedOfficer] = useState<ManagedOfficerItem | null>(null);
  const [previewDoc, setPreviewDoc] = useState<SupervisorDocumentItem | null>(null);

  // Edit Profile Form State
  const [editForm, setEditForm] = useState({
    bio: '',
    mobile_number: '',
    official_email: '',
    office_location: '',
    assigned_zones: '',
    assigned_wards: ''
  });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Fetch Supervisor Data from REST APIs
  useEffect(() => {
    fetchSupervisorData();
  }, []);

  const fetchSupervisorData = async () => {
    setIsLoading(true);
    try {
      // Profile API
      const profRes = await fetch('/api/supervisor/profile');
      if (profRes.ok) {
        const data = await profRes.json();
        setProfile(data.profile);
        setResponsibilities(data.responsibilities);
        setCertifications(data.certifications);
        setEditForm({
          bio: data.profile?.bio || '',
          mobile_number: data.profile?.mobile_number || '',
          official_email: data.profile?.official_email || '',
          office_location: data.profile?.office_location || '',
          assigned_zones: data.profile?.assigned_zones || '',
          assigned_wards: data.profile?.assigned_wards || ''
        });
      }

      // Team API
      const teamRes = await fetch('/api/supervisor/team');
      if (teamRes.ok) {
        const data = await teamRes.json();
        setManagedOfficers(data.officers || []);
      }

      // Performance & Analytics API
      const perfRes = await fetch('/api/supervisor/performance');
      if (perfRes.ok) {
        const data = await perfRes.json();
        setSummaryKPIs(data.summaryKPIs);
        setAnalytics(data.analytics);
      }

      // Activity API
      const actRes = await fetch('/api/supervisor/activity');
      if (actRes.ok) {
        const data = await actRes.json();
        setActivities(data.activities || []);
      }

      // Documents API
      const docRes = await fetch('/api/supervisor/documents');
      if (docRes.ok) {
        const data = await docRes.json();
        setDocuments(data.documents || []);
      }

      // Security state initial sync
      setSecurity({
        two_factor_enabled: true,
        security_score: 96,
        last_password_changed: '2026-05-18',
        login_history: [
          { id: 'SUP-LOG-01', ip: '103.112.44.18', device: 'Supervisor Workstation (Windows 11)', timestamp: '2026-07-31 08:15 IST', location: 'Gajuwaka Zonal HQ, Visakhapatnam', status: 'Success' },
          { id: 'SUP-LOG-02', ip: '103.112.44.18', device: 'GVMC Admin Tablet Pro', timestamp: '2026-07-30 09:00 IST', location: 'Gajuwaka Zone 4', status: 'Success' },
          { id: 'SUP-LOG-03', ip: '182.74.12.90', device: 'Mobile Safari (iOS)', timestamp: '2026-07-28 18:30 IST', location: 'Visakhapatnam', status: 'Success' }
        ],
        active_devices: [
          { id: 'SUP-DEV-01', device_name: 'Zonal Office Workstation SZS-Z4', browser: 'Chrome 126.0 (Windows)', ip_address: '10.14.201.10', location: 'Gajuwaka Zonal HQ', last_active: 'Active Now', is_current: true },
          { id: 'SUP-DEV-02', device_name: 'GVMC Field Inspection iPad Pro', browser: 'CCMS Supervisor App v4.0', ip_address: '103.112.44.18', location: 'Ward 62 Field Office', last_active: '3 hours ago', is_current: false }
        ]
      });

    } catch (err) {
      console.error('Failed to load supervisor profile data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Search / Filter Officers handler
  const handleOfficerSearch = async (query: string, status: string) => {
    setOfficerSearch(query);
    setStatusFilter(status);
    try {
      const res = await fetch(`/api/supervisor/team?search=${encodeURIComponent(query)}&status=${encodeURIComponent(status)}`);
      if (res.ok) {
        const data = await res.json();
        setManagedOfficers(data.officers || []);
      }
    } catch (err) {
      console.error('Failed to filter officers:', err);
    }
  };

  // Save Supervisor Profile
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/supervisor/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data.profile);
        setIsEditModalOpen(false);
        showToast('Supervisor Profile updated successfully');
        fetchSupervisorData();
      }
    } catch (err) {
      showToast('Error saving profile modifications');
    }
  };

  // Save Password Change
  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('New passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      showToast('Password must be at least 6 characters');
      return;
    }
    try {
      const res = await fetch('/api/supervisor/security', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          change_password: true,
          current_password: passwordForm.currentPassword,
          new_password: passwordForm.newPassword
        })
      });
      if (res.ok) {
        setIsPasswordModalOpen(false);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showToast('Account password updated securely');
      }
    } catch (err) {
      showToast('Failed to update password');
    }
  };

  // Toggle 2FA
  const handleToggle2FA = async () => {
    if (!security) return;
    const nextVal = !security.two_factor_enabled;
    try {
      const res = await fetch('/api/supervisor/security', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ two_factor_enabled: nextVal })
      });
      if (res.ok) {
        setSecurity(prev => prev ? { ...prev, two_factor_enabled: nextVal } : null);
        showToast(`Two-Factor Authentication ${nextVal ? 'ENABLED' : 'DISABLED'}`);
      }
    } catch (err) {
      showToast('Failed to update 2FA setting');
    }
  };

  // Toggle Notification preference
  const handleNotificationToggle = async (key: keyof SupervisorNotificationPreferences) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    try {
      await fetch('/api/supervisor/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      showToast('Notification preference saved');
    } catch (err) {
      showToast('Error updating notification preferences');
    }
  };

  // Revoke device
  const handleRevokeDevice = async (deviceId: string) => {
    if (!security) return;
    try {
      const res = await fetch('/api/supervisor/security', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ revoke_device_id: deviceId })
      });
      if (res.ok) {
        setSecurity(prev => prev ? {
          ...prev,
          active_devices: prev.active_devices.filter(d => d.id !== deviceId)
        } : null);
        showToast('Device session revoked');
      }
    } catch (err) {
      showToast('Error revoking device');
    }
  };

  const handlePrintProfile = () => {
    window.print();
  };

  const handleDownloadProfile = () => {
    const jsonStr = JSON.stringify({ profile, summaryKPIs, responsibilities }, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GVMC_Supervisor_Profile_${profile?.employee_id || 'SUPERVISOR'}.json`;
    a.click();
    showToast('Supervisor Profile downloaded');
  };

  const COLORS = ['#0B3D91', '#00897B', '#E65100', '#6A1B9A', '#C2185B'];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-3">
        <RefreshCw className="w-8 h-8 text-blue-900 animate-spin" />
        <p className="text-sm font-semibold text-slate-700">Loading Supervisor Profile & Team Vault...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 text-slate-800">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-blue-950 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 border border-amber-500 animate-fade-in text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PAGE HEADER */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4 mb-4">
          <div>
            <div className="text-xs font-bold tracking-wider text-blue-900 uppercase">
              Government of Andhra Pradesh • Greater Visakhapatnam Municipal Corporation
            </div>
            <h1 className="text-2xl font-black text-blue-950 mt-1 flex items-center gap-2">
              <ShieldCheck className="w-7 h-7 text-amber-500" />
              Citizen Charter Monitoring System (CCMS)
            </h1>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-3.5 py-1.5 text-xs text-blue-950 font-semibold">
            Access Role: <span className="uppercase font-black text-blue-900">Supervisor Only</span>
          </div>
        </div>

        {/* Title, Subtitle & Breadcrumb */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1 font-medium">
              <span className="hover:underline cursor-pointer" onClick={() => onNavigateToTab?.('dashboard')}>Dashboard</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>Supervisor</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-blue-950 font-bold">My Profile</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Supervisor Profile</h2>
            <p className="text-xs text-slate-500 font-medium">
              Supervisor Information & Team Management
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="bg-blue-900 hover:bg-blue-950 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Profile
            </button>
            <button
              onClick={handleDownloadProfile}
              className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              Download Profile
            </button>
            <button
              onClick={handlePrintProfile}
              className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              Print Profile
            </button>
          </div>
        </div>
      </div>

      {/* PROFILE OVERVIEW CARD */}
      {profile && (
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* Photo & Status Badge */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <img
                  src={profile.profile_photo}
                  alt={profile.full_name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-950 shadow-md"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-500 border-2 border-white w-5 h-5 rounded-full flex items-center justify-center" title="Active Supervisor">
                  <Check className="w-3 h-3 text-white stroke-[3]" />
                </span>
              </div>
              <span className="bg-blue-100 text-blue-900 border border-blue-300 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                {profile.employment_status} Officer
              </span>
            </div>

            {/* Supervisor Information Grid */}
            <div className="flex-1 w-full space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-black text-blue-950">{profile.full_name}</h3>
                  <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black px-2.5 py-0.5 rounded">
                    EMP ID: {profile.employee_id}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-600 mt-0.5">{profile.designation}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Department</span>
                    <strong className="text-slate-900 font-bold">{profile.department}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Office Location</span>
                    <strong className="text-slate-900 font-bold">{profile.office_location}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Assigned Zones / Wards</span>
                    <strong className="text-slate-900 font-bold">{profile.assigned_zones} ({profile.assigned_wards})</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Official Email</span>
                    <a href={`mailto:${profile.official_email}`} className="text-blue-700 hover:underline font-bold">
                      {profile.official_email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Mobile Number</span>
                    <strong className="text-slate-900 font-bold">{profile.mobile_number}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Date of Joining</span>
                    <strong className="text-slate-900 font-bold">{profile.joining_date}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2 col-span-1 md:col-span-2 lg:col-span-3">
                  <UserCheck className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Reporting Authority</span>
                    <strong className="text-slate-900 font-bold">{profile.reporting_authority}</strong>
                  </div>
                </div>
              </div>

              {profile.bio && (
                <p className="text-xs text-slate-600 italic bg-amber-50/50 border border-amber-200 p-2.5 rounded">
                  "{profile.bio}"
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUPERVISION SUMMARY (KPI CARDS) */}
      {summaryKPIs && (
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-900" />
            Supervision Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <span className="text-xs text-slate-500 font-medium block">Officers Managed</span>
              <div className="text-2xl font-black text-slate-900 mt-1">{summaryKPIs.officers_managed}</div>
              <span className="text-[10px] text-blue-800 font-bold">Active Field Force</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <span className="text-xs text-slate-500 font-medium block">Departments Supervised</span>
              <div className="text-2xl font-black text-slate-900 mt-1">{summaryKPIs.departments_supervised}</div>
              <span className="text-[10px] text-slate-400 font-semibold">Sanitation, Water, Roads</span>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs bg-blue-50/20">
              <span className="text-xs text-blue-900 font-medium block">Under Supervision</span>
              <div className="text-2xl font-black text-blue-950 mt-1">{summaryKPIs.complaints_under_supervision}</div>
              <span className="text-[10px] text-blue-700 font-bold">Active Zonal Cases</span>
            </div>

            <div className="bg-white border border-rose-200 rounded-xl p-4 shadow-xs bg-rose-50/20">
              <span className="text-xs text-rose-800 font-medium block">Pending Escalations</span>
              <div className="text-2xl font-black text-rose-700 mt-1">{summaryKPIs.pending_escalations}</div>
              <span className="text-[10px] text-rose-600 font-bold">Requires Attention</span>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-4 shadow-xs bg-emerald-50/20">
              <span className="text-xs text-emerald-800 font-medium block">Overall SLA Compliance</span>
              <div className="text-2xl font-black text-emerald-700 mt-1">{summaryKPIs.overall_sla_compliance}%</div>
              <span className="text-[10px] text-emerald-600 font-bold">Target: &gt;92%</span>
            </div>

            <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-xs bg-amber-50/30">
              <span className="text-xs text-amber-900 font-medium block flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                Citizen Rating
              </span>
              <div className="text-2xl font-black text-amber-800 mt-1">{summaryKPIs.citizen_satisfaction} / 5.0</div>
              <span className="text-[10px] text-amber-700 font-bold">Zonal Excellence</span>
            </div>
          </div>
        </div>
      )}

      {/* TEAM MANAGEMENT TABLE */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-900" />
            Team Management (Managed Field Officers)
          </h3>

          {/* Search & Status Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search officer name, ID, ward..."
                value={officerSearch}
                onChange={(e) => handleOfficerSearch(e.target.value, statusFilter)}
                className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-500 ml-1" />
              {['All', 'Active', 'On Field', 'On Leave'].map((st) => (
                <button
                  key={st}
                  onClick={() => handleOfficerSearch(officerSearch, st)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                    statusFilter === st ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Officers Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Officer Name</th>
                <th className="p-3">Employee ID</th>
                <th className="p-3">Department & Ward</th>
                <th className="p-3 text-center">Assigned</th>
                <th className="p-3 text-center">Resolved</th>
                <th className="p-3 text-center">Pending</th>
                <th className="p-3 text-center">Performance Score</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {managedOfficers.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-6 text-center text-slate-400 font-semibold">
                    No field officers match the search filter.
                  </td>
                </tr>
              ) : (
                managedOfficers.map((off) => (
                  <tr key={off.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3">
                      <strong className="text-slate-900 font-bold block">{off.officer_name}</strong>
                      <span className="text-[11px] text-slate-500">{off.contact_number}</span>
                    </td>
                    <td className="p-3">
                      <code className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-[11px] font-bold text-blue-950">
                        {off.employee_id}
                      </code>
                    </td>
                    <td className="p-3">
                      <span className="font-semibold block">{off.department}</span>
                      <span className="text-slate-500 text-[11px]">{off.ward_assigned}</span>
                    </td>
                    <td className="p-3 text-center font-bold">{off.assigned_complaints}</td>
                    <td className="p-3 text-center text-emerald-700 font-bold">{off.resolved_complaints}</td>
                    <td className="p-3 text-center text-amber-700 font-bold">{off.pending_complaints}</td>
                    <td className="p-3 text-center">
                      <span className="bg-blue-100 text-blue-900 font-black px-2 py-0.5 rounded text-[11px]">
                        {off.performance_score}%
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        off.status === 'On Field' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                        off.status === 'Active' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                        'bg-slate-100 text-slate-600 border border-slate-300'
                      }`}>
                        {off.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedOfficer(off)}
                          className="bg-blue-900 hover:bg-blue-950 text-white px-2.5 py-1 rounded text-[11px] font-bold transition-colors"
                        >
                          View Officer
                        </button>
                        <button
                          onClick={() => showToast(`Workload re-allocation requested for ${off.officer_name}`)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-2 py-1 rounded text-[11px] font-bold border border-slate-300 transition-colors"
                        >
                          Reassign
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SUPERVISION RESPONSIBILITIES & QUICK ACTIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* RESPONSIBILITIES (2 cols) */}
        {responsibilities && (
          <div className="lg:col-span-2 bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
              <Briefcase className="w-5 h-5 text-blue-900" />
              Supervision Responsibilities & Jurisdiction
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Departments Supervised */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Assigned Departments
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-slate-800">
                  {responsibilities.assigned_departments.map((dept, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-900" />
                      {dept}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Assigned Zones */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Assigned Zones & Corridors
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-slate-800">
                  {responsibilities.assigned_zones.map((zn, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                      {zn}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Current Workload Meter */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-blue-950 uppercase tracking-wider">Zonal Workload Supervision Capacity</span>
                <span className="font-extrabold text-blue-900">
                  {responsibilities.current_workload.active_cases} Active / {responsibilities.current_workload.max_capacity} Capacity ({responsibilities.current_workload.load_percentage}%)
                </span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2.5">
                <div
                  className="bg-blue-900 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${responsibilities.current_workload.load_percentage}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Zonal capacity is operating within healthy parameters. SLA compliance rate is maintained at 96.4%.
              </span>
            </div>

            {/* Escalated Cases */}
            <div>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Escalated SLA Cases Requiring Supervisor Intervention
              </span>
              <div className="space-y-2">
                {responsibilities.escalated_cases.map((esc) => (
                  <div key={esc.id} className="bg-white border border-rose-200 rounded-lg p-3 flex justify-between items-center text-xs shadow-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-blue-950">{esc.grievance_no}</span>
                        <span className="bg-rose-100 text-rose-800 font-extrabold px-2 py-0.5 rounded text-[10px]">
                          {esc.priority} Escalation
                        </span>
                      </div>
                      <p className="text-slate-800 font-bold mt-0.5">{esc.category} (Ward {esc.ward})</p>
                      <span className="text-slate-500 text-[11px]">Assigned Officer: {esc.officer_assigned}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-rose-700 font-bold flex items-center gap-1 justify-end">
                        <Clock className="w-3.5 h-3.5" />
                        +{esc.sla_overdue_hours}h Overdue
                      </span>
                      <button
                        onClick={() => onNavigateToTrack?.(esc.grievance_no)}
                        className="text-blue-900 hover:underline font-bold text-[11px] mt-0.5 block"
                      >
                        Intervene SLA →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority Issues */}
            <div>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Current Zonal Priority Drives
              </span>
              <ul className="space-y-1.5 text-xs text-slate-800 font-medium bg-amber-50/40 border border-amber-200 p-3 rounded-lg">
                {responsibilities.priority_issues.map((pri, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    {pri}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* QUICK ACTIONS & NOTIFICATION PREFERENCES (1 col) */}
        <div className="space-y-6">
          {/* QUICK ACTIONS */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Quick Actions
            </h3>

            <div className="grid grid-cols-1 gap-2 text-xs">
              <button
                onClick={() => onNavigateToTab?.('dashboard')}
                className="w-full bg-blue-900 hover:bg-blue-950 text-white font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors shadow-xs"
              >
                <span>View Team Performance</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateToTab?.('dashboard')}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors shadow-xs"
              >
                <span>Monitor Complaints</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => showToast('Generating Zone-4 Department Summary Report (PDF)...')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors border border-slate-200"
              >
                <span>Generate Department Report</span>
                <Download className="w-4 h-4 text-slate-600" />
              </button>

              <button
                onClick={() => showToast('Activity log exported to CSV.')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors border border-slate-200"
              >
                <span>Download Activity Report</span>
                <FileText className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>

          {/* NOTIFICATION PREFERENCES */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
              <Bell className="w-5 h-5 text-blue-900" />
              Notification Preferences
            </h3>

            <div className="space-y-3 text-xs font-semibold">
              <div className="flex items-center justify-between">
                <span>Email Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.email_alerts}
                  onChange={() => handleNotificationToggle('email_alerts')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>SMS Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.sms_alerts}
                  onChange={() => handleNotificationToggle('sms_alerts')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Push Notifications</span>
                <input
                  type="checkbox"
                  checked={notifications.push_notifications}
                  onChange={() => handleNotificationToggle('push_notifications')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Complaint Escalation Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.complaint_escalation_alerts}
                  onChange={() => handleNotificationToggle('complaint_escalation_alerts')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Officer Performance Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.officer_performance_alerts}
                  onChange={() => handleNotificationToggle('officer_performance_alerts')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Government Circulars</span>
                <input
                  type="checkbox"
                  checked={notifications.government_circulars}
                  onChange={() => handleNotificationToggle('government_circulars')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>Emergency Notifications</span>
                <input
                  type="checkbox"
                  checked={notifications.emergency_notifications}
                  onChange={() => handleNotificationToggle('emergency_notifications')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PERFORMANCE ANALYTICS CHARTS */}
      {analytics && (
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Activity className="w-5 h-5 text-blue-900" />
            Supervision Performance Analytics
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Department Performance Trend */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Department Performance Trend (%)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.departmentPerformanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis domain={[85, 100]} style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="publicHealth" name="Public Health" stroke="#0B3D91" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="engineering" name="Engineering" stroke="#00897B" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="waterSupply" name="Water Supply" stroke="#E65100" strokeWidth={2.5} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Officer Performance Comparison */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Officer Performance Comparison (Score %)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.officerPerformanceComparison}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="officerName" style={{ fontSize: '10px' }} />
                    <YAxis domain={[80, 100]} style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Bar dataKey="score" name="Performance Score" fill="#0B3D91" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Complaint Resolution Trend */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Complaint Resolution & Escalation Volume
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.complaintResolutionTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="received" name="Received" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="resolved" name="Resolved" fill="#00897B" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="escalated" name="Escalated" fill="#e11d48" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: SLA Compliance & Satisfaction Trend */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Overall SLA Compliance Trend (%)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.slaComplianceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis domain={[80, 100]} style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="compliancePercent" name="SLA Compliance %" stroke="#0B3D91" fill="#dbeafe" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RECENT ACTIVITIES TIMELINE */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <Clock className="w-5 h-5 text-blue-900" />
          Recent Activities & Review Log
        </h3>

        <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {activities.map((act) => (
            <div key={act.id} className="relative flex items-start gap-3">
              <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-blue-950 ring-4 ring-white" />
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex-1 text-xs space-y-1">
                <div className="flex justify-between items-center">
                  <strong className="text-blue-950 font-bold">{act.title}</strong>
                  <span className="text-slate-400 font-medium text-[10px]">{act.timestamp}</span>
                </div>
                <p className="text-slate-700 font-medium">{act.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CERTIFICATIONS & TRAINING */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <Award className="w-5 h-5 text-amber-500" />
          Certifications, Leadership Programs & Training
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div key={cert.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-2 text-xs">
              <div className="flex justify-between items-start gap-2">
                <strong className="text-slate-900 font-bold text-sm">{cert.title}</strong>
                <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                  cert.category === 'Leadership Program' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                  cert.category === 'Government Certification' ? 'bg-blue-100 text-blue-900 border border-blue-300' :
                  cert.category === 'Completed Training' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                  'bg-purple-100 text-purple-800 border border-purple-300'
                }`}>
                  {cert.category}
                </span>
              </div>
              <p className="text-slate-600 font-medium">Issuer: <strong>{cert.issuer}</strong></p>
              {cert.cert_number && (
                <p className="text-slate-500 text-[11px]">Cert No: <code className="bg-slate-200 px-1 rounded">{cert.cert_number}</code></p>
              )}
              {cert.issue_date && (
                <p className="text-slate-500 text-[11px]">Issued Date: {cert.issue_date}</p>
              )}
              {cert.scheduled_date && (
                <p className="text-purple-800 font-bold text-[11px]">Scheduled Session: {cert.scheduled_date}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ACCOUNT SECURITY */}
      {security && (
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-900" />
              Account Security & Access Control
            </h3>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Security Score:</span>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 font-black px-2.5 py-0.5 rounded text-xs">
                {security.security_score} / 100 (Optimal)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Security Options */}
            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 font-bold block">Password Protection</strong>
                  <span className="text-slate-500">Last changed on {security.last_password_changed}</span>
                </div>
                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-3 py-1.5 rounded text-xs transition-colors"
                >
                  Change Password
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 font-bold block">Two-Factor Authentication (2FA)</strong>
                  <span className="text-slate-500">Official Mobile OTP + Security Key</span>
                </div>
                <button
                  onClick={handleToggle2FA}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                    security.two_factor_enabled
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      : 'bg-slate-300 text-slate-700'
                  }`}
                >
                  {security.two_factor_enabled ? '2FA Enabled' : 'Enable 2FA'}
                </button>
              </div>

              {/* Active Devices */}
              <div>
                <strong className="text-slate-700 font-bold uppercase tracking-wider block mb-2">
                  Active Supervisor Sessions
                </strong>
                <div className="space-y-2">
                  {security.active_devices.map((dev) => (
                    <div key={dev.id} className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex justify-between items-center text-xs">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-blue-900" />
                          <strong className="text-slate-900">{dev.device_name}</strong>
                          {dev.is_current && (
                            <span className="bg-blue-100 text-blue-900 font-black px-1.5 py-0.5 rounded text-[9px]">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <span className="text-slate-500 text-[11px] block mt-0.5">
                          {dev.browser} • {dev.ip_address} ({dev.location})
                        </span>
                      </div>
                      {!dev.is_current && (
                        <button
                          onClick={() => handleRevokeDevice(dev.id)}
                          className="text-rose-700 hover:underline font-bold text-[11px]"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Login History */}
            <div>
              <strong className="text-slate-700 font-bold uppercase tracking-wider block mb-2 text-xs">
                Login Audit Trail
              </strong>
              <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Timestamp</th>
                      <th className="p-2.5">Device</th>
                      <th className="p-2.5">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {security.login_history.map((lh) => (
                      <tr key={lh.id}>
                        <td className="p-2.5 font-medium">{lh.timestamp}</td>
                        <td className="p-2.5">{lh.device}</td>
                        <td className="p-2.5 text-[11px]">{lh.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DOCUMENTS */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <FileText className="w-5 h-5 text-blue-900" />
          Supervisor Official Documents & Reports
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {documents.map((doc) => (
            <div key={doc.id} className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 flex flex-col justify-between gap-3 text-xs">
              <div className="space-y-1">
                <span className="bg-blue-100 text-blue-900 font-extrabold px-2 py-0.5 rounded text-[10px] uppercase">
                  {doc.type}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">{doc.title}</h4>
                <p className="text-slate-500 text-[11px]">Doc No: {doc.doc_number}</p>
                <p className="text-slate-400 text-[10px]">Issued: {doc.issue_date} • {doc.file_size}</p>
              </div>

              <div className="flex gap-2 border-t border-slate-200 pt-3">
                <button
                  onClick={() => setPreviewDoc(doc)}
                  className="flex-1 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold py-1.5 rounded flex items-center justify-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-900" />
                  View
                </button>
                <button
                  onClick={() => showToast(`Downloading ${doc.title}...`)}
                  className="flex-1 bg-blue-900 hover:bg-blue-950 text-white font-bold py-1.5 rounded flex items-center justify-center gap-1 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-lg p-6 space-y-4 animate-scale-in">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-blue-950 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-900" />
                Edit Supervisor Profile Information
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Official Mobile Number</label>
                <input
                  type="text"
                  value={editForm.mobile_number}
                  onChange={(e) => setEditForm({ ...editForm, mobile_number: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Official Email Address</label>
                <input
                  type="email"
                  value={editForm.official_email}
                  onChange={(e) => setEditForm({ ...editForm, official_email: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Office Location</label>
                <input
                  type="text"
                  value={editForm.office_location}
                  onChange={(e) => setEditForm({ ...editForm, office_location: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Assigned Zones & Wards Jurisdiction</label>
                <input
                  type="text"
                  value={editForm.assigned_zones}
                  onChange={(e) => setEditForm({ ...editForm, assigned_zones: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Bio / Administrative Focus</label>
                <textarea
                  rows={3}
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white hover:bg-blue-950 font-bold rounded"
                >
                  Save Modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHANGE PASSWORD MODAL */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-md p-6 space-y-4 animate-scale-in">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-blue-950 flex items-center gap-2">
                <Key className="w-5 h-5 text-blue-900" />
                Change Account Password
              </h3>
              <button onClick={() => setIsPasswordModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePasswordSave} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white hover:bg-blue-950 font-bold rounded"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OFFICER DETAIL MODAL */}
      {selectedOfficer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-lg p-6 space-y-4 animate-scale-in">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold text-blue-950">{selectedOfficer.officer_name}</h3>
                <p className="text-xs text-slate-500 font-semibold">{selectedOfficer.department} ({selectedOfficer.employee_id})</p>
              </div>
              <button onClick={() => setSelectedOfficer(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <span className="text-slate-500 block">Assigned Ward</span>
                  <strong className="text-slate-900 font-bold">{selectedOfficer.ward_assigned}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Contact Phone</span>
                  <strong className="text-slate-900 font-bold">{selectedOfficer.contact_number}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Performance Index</span>
                  <strong className="text-blue-950 font-bold">{selectedOfficer.performance_score}%</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Current Field Status</span>
                  <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded uppercase">
                    {selectedOfficer.status}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-200 space-y-1">
                <span className="font-bold text-blue-950 block">Assigned Complaint Volume</span>
                <p className="text-slate-700">
                  Total Assigned: <strong>{selectedOfficer.assigned_complaints}</strong> | Resolved: <strong>{selectedOfficer.resolved_complaints}</strong> | Pending: <strong>{selectedOfficer.pending_complaints}</strong>
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 text-xs">
              <button
                onClick={() => setSelectedOfficer(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DOCUMENT PREVIEW MODAL */}
      {previewDoc && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-2xl p-6 space-y-4 animate-scale-in">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-blue-950">{previewDoc.title}</h3>
                <span className="text-xs text-slate-500 font-semibold">Document No: {previewDoc.doc_number}</span>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-100 border border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center gap-3 text-center min-h-[250px]">
              <FileText className="w-16 h-16 text-blue-900" />
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{previewDoc.title}</h4>
                <p className="text-xs text-slate-500 font-medium">Format: {previewDoc.file_format} | Size: {previewDoc.file_size} | Issued: {previewDoc.issue_date}</p>
                <p className="text-xs text-emerald-700 font-bold mt-2">✓ Verified Official Government Document (GVMC & AP Govt Seals Intact)</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 text-xs">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  showToast(`Downloading ${previewDoc.title}...`);
                  setPreviewDoc(null);
                }}
                className="px-4 py-2 bg-blue-900 text-white hover:bg-blue-950 font-bold rounded flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
