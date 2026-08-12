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
  Plus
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
  Cell
} from 'recharts';
import {
  OfficerProfileData,
  OfficerPerformanceMetrics,
  OfficerResponsibilities,
  OfficerActivityLog,
  TrainingCertification,
  OfficerAccountSecurity,
  OfficialDocumentItem,
  NotificationPreferences,
  WorkPerformanceChartData
} from '../../types/officerProfile';
import { UserProfile } from '../../types/auth';

interface OfficerProfileModuleProps {
  currentUser?: UserProfile | null;
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id: string) => void;
}

export const OfficerProfileModule: React.FC<OfficerProfileModuleProps> = ({
  currentUser,
  onNavigateToTab,
  onNavigateToTrack
}) => {
  // State
  const [profile, setProfile] = useState<OfficerProfileData | null>(null);
  const [performance, setPerformance] = useState<OfficerPerformanceMetrics | null>(null);
  const [responsibilities, setResponsibilities] = useState<OfficerResponsibilities | null>(null);
  const [activities, setActivities] = useState<OfficerActivityLog[]>([]);
  const [certifications, setCertifications] = useState<TrainingCertification[]>([]);
  const [security, setSecurity] = useState<OfficerAccountSecurity | null>(null);
  const [documents, setDocuments] = useState<OfficialDocumentItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    email_alerts: true,
    sms_alerts: true,
    push_notifications: true,
    complaint_assignment_alerts: true,
    sla_alerts: true,
    government_circulars: false
  });
  const [chartData, setChartData] = useState<WorkPerformanceChartData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [previewDoc, setPreviewDoc] = useState<OfficialDocumentItem | null>(null);

  // Edit Profile Form State
  const [editForm, setEditForm] = useState({
    bio: '',
    mobile_number: '',
    official_email: '',
    office_location: '',
    ward_assigned: ''
  });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Fetch all officer profile data from REST APIs
  useEffect(() => {
    fetchOfficerData();
  }, []);

  const fetchOfficerData = async () => {
    setIsLoading(true);
    try {
      // Profile API
      const profRes = await fetch('/api/officer/profile');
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
          ward_assigned: data.profile?.ward_assigned || ''
        });
      }

      // Performance API
      const perfRes = await fetch('/api/officer/performance');
      if (perfRes.ok) {
        const data = await perfRes.json();
        setPerformance(data.performance);
        setChartData(data.chartData);
      }

      // Activities API
      const actRes = await fetch('/api/officer/activity');
      if (actRes.ok) {
        const data = await actRes.json();
        setActivities(data.activities);
      }

      // Documents API
      const docRes = await fetch('/api/officer/documents');
      if (docRes.ok) {
        const data = await docRes.json();
        setDocuments(data.documents);
      }

      // Security & Notifications (simulated endpoint or local default sync)
      setSecurity({
        two_factor_enabled: true,
        security_score: 94,
        last_password_changed: '2026-06-10',
        login_history: [
          { id: 'LOG-01', ip: '103.112.44.18', device: 'GVMC Field Tablet (Android)', timestamp: '2026-07-31 08:30 IST', location: 'Gajuwaka, Visakhapatnam', status: 'Success' },
          { id: 'LOG-02', ip: '103.112.44.18', device: 'Chrome Browser (Windows 11)', timestamp: '2026-07-30 09:12 IST', location: 'Corporate HQ, Visakhapatnam', status: 'Success' },
          { id: 'LOG-03', ip: '182.74.12.90', device: 'Mobile Safari (iOS)', timestamp: '2026-07-28 14:05 IST', location: 'Visakhapatnam', status: 'Success' }
        ],
        active_devices: [
          { id: 'DEV-01', device_name: 'GVMC Field Rugged Tablet Tab-S8', browser: 'CCMS Mobile App v3.2', ip_address: '103.112.44.18', location: 'Gajuwaka Zone 4', last_active: 'Active Now', is_current: true },
          { id: 'DEV-02', device_name: 'Desktop Workstation AEE-Z4', browser: 'Chrome 126.0 (Windows)', ip_address: '10.14.201.55', location: 'Ward 62 Office', last_active: '2 hours ago', is_current: false }
        ]
      });

    } catch (err) {
      console.error('Failed to load officer profile data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Profile Save
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/officer/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data.profile);
        setIsEditModalOpen(false);
        showToast('Officer Profile updated successfully');
        fetchOfficerData();
      }
    } catch (err) {
      showToast('Error saving profile modifications');
    }
  };

  // Password Change Save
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
      const res = await fetch('/api/officer/security', {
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
      const res = await fetch('/api/officer/security', {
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

  // Toggle Notifications
  const handleNotificationToggle = async (key: keyof NotificationPreferences) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    try {
      await fetch('/api/officer/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      showToast('Notification preferences updated');
    } catch (err) {
      showToast('Error saving notification preferences');
    }
  };

  // Revoke device
  const handleRevokeDevice = async (deviceId: string) => {
    if (!security) return;
    try {
      const res = await fetch('/api/officer/security', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ revoke_device_id: deviceId })
      });
      if (res.ok) {
        setSecurity(prev => prev ? {
          ...prev,
          active_devices: prev.active_devices.filter(d => d.id !== deviceId)
        } : null);
        showToast('Session revoked from device');
      }
    } catch (err) {
      showToast('Error revoking device');
    }
  };

  // Print Profile
  const handlePrintProfile = () => {
    window.print();
  };

  // Download Profile Summary
  const handleDownloadProfile = () => {
    const jsonStr = JSON.stringify({ profile, performance, responsibilities }, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GVMC_Officer_Profile_${profile?.employee_id || 'OFFICER'}.json`;
    a.click();
    showToast('Officer Profile downloaded');
  };

  const COLORS = ['#0B3D91', '#00897B', '#E65100', '#6A1B9A'];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-3">
        <RefreshCw className="w-8 h-8 text-blue-900 animate-spin" />
        <p className="text-sm font-semibold text-slate-700">Loading Officer Profile & Security Vault...</p>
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
            Access Role: <span className="uppercase font-black text-blue-900">Officer Only</span>
          </div>
        </div>

        {/* Title, Subtitle & Breadcrumb */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1 font-medium">
              <span className="hover:underline cursor-pointer" onClick={() => onNavigateToTab?.('dashboard')}>Dashboard</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>Officer</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-blue-950 font-bold">My Profile</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Officer Profile</h2>
            <p className="text-xs text-slate-500 font-medium">
              Officer Information & Account Management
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
            {/* Photo & Badge */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <img
                  src={profile.profile_photo}
                  alt={profile.full_name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-900 shadow-md"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-500 border-2 border-white w-5 h-5 rounded-full flex items-center justify-center title='Active Duty'">
                  <Check className="w-3 h-3 text-white stroke-[3]" />
                </span>
              </div>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                {profile.employment_status} Officer
              </span>
            </div>

            {/* Officer Details Grid */}
            <div className="flex-1 w-full space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-black text-blue-950">{profile.full_name}</h3>
                  <span className="bg-blue-100 text-blue-900 border border-blue-300 text-xs font-black px-2.5 py-0.5 rounded">
                    EMP ID: {profile.employee_id}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-600 mt-0.5">{profile.designation}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Department</span>
                    <strong className="text-slate-900 font-bold">{profile.department}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Office Location</span>
                    <strong className="text-slate-900 font-bold">{profile.office_location}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Ward / Zone Assigned</span>
                    <strong className="text-slate-900 font-bold">{profile.zone} ({profile.ward_assigned})</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Official Email</span>
                    <a href={`mailto:${profile.official_email}`} className="text-blue-700 hover:underline font-bold">
                      {profile.official_email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Mobile Number</span>
                    <strong className="text-slate-900 font-bold">{profile.mobile_number}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Date of Joining</span>
                    <strong className="text-slate-900 font-bold">{profile.joining_date}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2 col-span-1 md:col-span-2 lg:col-span-3">
                  <User className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-500 font-medium block">Reporting Supervisor</span>
                    <strong className="text-slate-900 font-bold">{profile.reporting_supervisor}</strong>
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

      {/* PERFORMANCE SUMMARY KPI CARDS */}
      {performance && (
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-900" />
            Performance Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <span className="text-xs text-slate-500 font-medium block">Total Assigned</span>
              <div className="text-2xl font-black text-slate-900 mt-1">{performance.total_assigned}</div>
              <span className="text-[10px] text-slate-400 font-semibold">Total Work Orders</span>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-4 shadow-xs bg-emerald-50/20">
              <span className="text-xs text-emerald-800 font-medium block">Resolved</span>
              <div className="text-2xl font-black text-emerald-700 mt-1">{performance.complaints_resolved}</div>
              <span className="text-[10px] text-emerald-600 font-bold">97.2% Closed</span>
            </div>

            <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-xs bg-amber-50/20">
              <span className="text-xs text-amber-800 font-medium block">Pending</span>
              <div className="text-2xl font-black text-amber-700 mt-1">{performance.pending_complaints}</div>
              <span className="text-[10px] text-amber-600 font-bold">Active in Field</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <span className="text-xs text-slate-500 font-medium block">Avg Resolution Time</span>
              <div className="text-2xl font-black text-blue-950 mt-1">{performance.average_resolution_time_hours}h</div>
              <span className="text-[10px] text-emerald-600 font-bold">Within SLA Target</span>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs bg-blue-50/20">
              <span className="text-xs text-blue-900 font-medium block">SLA Compliance</span>
              <div className="text-2xl font-black text-blue-900 mt-1">{performance.sla_compliance_percent}%</div>
              <span className="text-[10px] text-blue-700 font-bold">Target: &gt;90%</span>
            </div>

            <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-xs bg-amber-50/30">
              <span className="text-xs text-amber-900 font-medium block flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                Citizen Rating
              </span>
              <div className="text-2xl font-black text-amber-800 mt-1">{performance.citizen_satisfaction} / 5.0</div>
              <span className="text-[10px] text-amber-700 font-bold">High Citizen Approval</span>
            </div>
          </div>
        </div>
      )}

      {/* ASSIGNED RESPONSIBILITIES & QUICK ACTIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ASSIGNED RESPONSIBILITIES (2 cols) */}
        {responsibilities && (
          <div className="lg:col-span-2 bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
              <Briefcase className="w-5 h-5 text-blue-900" />
              Assigned Responsibilities
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Assigned Departments */}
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

              {/* Assigned Services */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Assigned Services
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-slate-800">
                  {responsibilities.assigned_services.map((svc, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                      {svc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Current Workload Meter */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-blue-950 uppercase tracking-wider">Current Workload Index</span>
                <span className="font-extrabold text-blue-900">
                  {responsibilities.current_workload.active_cases} / {responsibilities.current_workload.max_capacity} Active Cases ({responsibilities.current_workload.load_percentage}% Capacity)
                </span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2.5">
                <div
                  className="bg-blue-900 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${responsibilities.current_workload.load_percentage}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Workload status is within normal capacity. Officer is ready for priority escalations.
              </span>
            </div>

            {/* Priority Cases */}
            <div>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Priority Cases
              </span>
              <div className="space-y-2">
                {responsibilities.priority_cases.map((pc) => (
                  <div key={pc.id} className="bg-white border border-rose-200 rounded-lg p-3 flex justify-between items-center text-xs shadow-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-blue-950">{pc.grievance_no}</span>
                        <span className="bg-rose-100 text-rose-800 font-extrabold px-2 py-0.5 rounded text-[10px]">
                          {pc.priority} Priority
                        </span>
                      </div>
                      <p className="text-slate-700 font-semibold mt-0.5">{pc.category} (Ward {pc.ward})</p>
                    </div>
                    <div className="text-right">
                      <span className="text-rose-700 font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {pc.sla_hours_remaining}h left
                      </span>
                      <button
                        onClick={() => onNavigateToTrack?.(pc.grievance_no)}
                        className="text-blue-800 hover:underline font-bold text-[11px] mt-0.5 block"
                      >
                        Inspect SLA Case →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
                <span>View Assigned Complaints</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateToTab?.('dashboard')}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors shadow-xs"
              >
                <span>Update Complaint Status</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => showToast('Generating Officer Performance Report (PDF)...')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors"
              >
                <span>Generate Performance Report</span>
                <Download className="w-4 h-4 text-slate-600" />
              </button>

              <button
                onClick={() => showToast('Activity log exported to CSV.')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-lg flex items-center justify-between transition-colors"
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
                <span>Complaint Assignment Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.complaint_assignment_alerts}
                  onChange={() => handleNotificationToggle('complaint_assignment_alerts')}
                  className="w-4 h-4 text-blue-900 rounded accent-blue-900 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span>SLA Warning Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.sla_alerts}
                  onChange={() => handleNotificationToggle('sla_alerts')}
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
            </div>
          </div>
        </div>
      </div>

      {/* WORK PERFORMANCE CHARTS */}
      {chartData && (
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Activity className="w-5 h-5 text-blue-900" />
            Work Performance Trends
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Monthly Complaint Resolution */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Monthly Complaint Resolution (Assigned vs Resolved)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData.monthlyResolution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Bar dataKey="assigned" name="Assigned" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="resolved" name="Resolved" fill="#0B3D91" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: SLA Compliance Trend */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                SLA Compliance Trend (%)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData.slaComplianceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis domain={[80, 100]} style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="slaPercent" name="SLA %" stroke="#00897B" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="targetPercent" name="Target %" stroke="#e11d48" strokeDasharray="5 5" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Citizen Satisfaction Trend */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Citizen Satisfaction Trend (Rating out of 5)
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData.satisfactionTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" style={{ fontSize: '11px' }} />
                    <YAxis domain={[3.5, 5]} style={{ fontSize: '11px' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="rating" name="Rating" stroke="#d97706" fill="#fef3c7" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Workload Distribution */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Workload Category Distribution
              </h4>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData.workloadDistribution}
                      dataKey="count"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ category, percentage }) => `${category} (${percentage}%)`}
                    >
                      {chartData.workloadDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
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
          Recent Activities History
        </h3>

        <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {activities.map((act) => (
            <div key={act.id} className="relative flex items-start gap-3">
              <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-blue-900 ring-4 ring-white" />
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
          Certifications & Training
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div key={cert.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-2 text-xs">
              <div className="flex justify-between items-start gap-2">
                <strong className="text-slate-900 font-bold text-sm">{cert.title}</strong>
                <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                  cert.category === 'Government Certification' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                  cert.category === 'Completed Training' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                  cert.category === 'Skill Program' ? 'bg-blue-100 text-blue-900 border border-blue-300' :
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
                <p className="text-purple-800 font-bold text-[11px]">Scheduled Date: {cert.scheduled_date}</p>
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
              Account Security & Access Credentials
            </h3>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Security Score:</span>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 font-black px-2.5 py-0.5 rounded text-xs">
                {security.security_score} / 100 (Excellent)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Security Options */}
            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 font-bold block">Password Security</strong>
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
                  <span className="text-slate-500">OTP via registered official mobile number</span>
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
                  Active Connected Devices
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
                Login History
              </strong>
              <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Timestamp</th>
                      <th className="p-2.5">Device</th>
                      <th className="p-2.5">IP / Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {security.login_history.map((lh) => (
                      <tr key={lh.id}>
                        <td className="p-2.5 font-medium">{lh.timestamp}</td>
                        <td className="p-2.5">{lh.device}</td>
                        <td className="p-2.5 text-[11px]">{lh.ip} ({lh.location})</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OFFICIAL DOCUMENTS */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <FileText className="w-5 h-5 text-blue-900" />
          Uploaded Official Documents
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                Edit Officer Profile Information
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
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Official Email Address</label>
                <input
                  type="email"
                  value={editForm.official_email}
                  onChange={(e) => setEditForm({ ...editForm, official_email: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Office Location</label>
                <input
                  type="text"
                  value={editForm.office_location}
                  onChange={(e) => setEditForm({ ...editForm, office_location: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Assigned Wards / Jurisdiction</label>
                <input
                  type="text"
                  value={editForm.ward_assigned}
                  onChange={(e) => setEditForm({ ...editForm, ward_assigned: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Bio / Responsibilities Brief</label>
                <textarea
                  rows={3}
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-4 py-2 rounded"
                >
                  Save Profile Changes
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
                <Lock className="w-5 h-5 text-blue-900" />
                Change Password Credentials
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
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-900 outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-4 py-2 rounded"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DOCUMENT PREVIEW MODAL */}
      {previewDoc && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-2xl p-6 space-y-4 animate-scale-in">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-blue-950 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-900" />
                Document Preview: {previewDoc.title}
              </h3>
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-100 border border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-center space-y-3 min-h-[250px]">
              <ShieldCheck className="w-16 h-16 text-blue-900" />
              <h4 className="text-base font-bold text-slate-900">{previewDoc.title}</h4>
              <p className="text-xs text-slate-600">
                Document Number: <strong>{previewDoc.doc_number}</strong> • Issue Date: {previewDoc.issue_date}
              </p>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
                VERIFIED GOVERNMENT DOCUMENT
              </span>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
              <button
                onClick={() => setPreviewDoc(null)}
                className="bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded text-xs"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  showToast(`Downloading ${previewDoc.title}...`);
                  setPreviewDoc(null);
                }}
                className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-4 py-2 rounded text-xs flex items-center gap-1"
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
