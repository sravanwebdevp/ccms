import React, { useState } from 'react';
import { UserProfile } from '../../types/auth';
import { Grievance } from '../../types/ccms';
import {
  Building2,
  User,
  Shield,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Lock,
  Eye,
  EyeOff,
  FileText,
  Bell,
  Key,
  Upload,
  Download,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  MessageSquare,
  HelpCircle,
  Sparkles,
  X,
  FileCheck,
  Check,
  Info,
  RefreshCw,
  LogOut,
  Layers,
  Activity,
  Award
} from 'lucide-react';

interface CitizenProfileProps {
  currentUser: UserProfile | null;
  grievances?: Grievance[];
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id: string) => void;
}

export const CitizenProfile: React.FC<CitizenProfileProps> = ({
  currentUser,
  grievances = [],
  onNavigateToTab,
  onNavigateToTrack
}) => {
  // Eye toggle for Aadhaar mask
  const [showAadhaar, setShowAadhaar] = useState(false);

  // Modals state
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [selectedDocForView, setSelectedDocForView] = useState<any>(null);
  const [selectedComplaintModal, setSelectedComplaintModal] = useState<Grievance | null>(null);

  // Notification Preferences State
  const [notificationSettings, setNotificationSettings] = useState({
    sms: true,
    email: true,
    whatsapp: true,
    push: true,
    complaintUpdates: true,
    govAnnouncements: false
  });
  const [preferenceSaveSuccess, setPreferenceSaveSuccess] = useState(false);

  // Form State for Edit Profile
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || 'Sri S. Ramakrishna Sharma',
    mobile: currentUser?.mobile || '9848022334',
    email: currentUser?.email || 'ramakrishna.sharma@gmail.com',
    address: 'Plot No 42, Door No 12-4-8/1, Seethammadhara North Extension',
    wardNo: currentUser?.wardNo || 62,
    zone: currentUser?.zone || 'Zone 4 - Gajuwaka',
    dob: '1985-08-15',
    gender: 'Male'
  });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState('');
  const [passwordErrorMsg, setPasswordErrorMsg] = useState('');

  // Sample Documents List
  const [documents, setDocuments] = useState([
    {
      id: 'DOC-01',
      name: 'Aadhaar Card (Identity Proof)',
      category: 'Identity Proof',
      uploadDate: '15 Jan 2024',
      fileSize: '1.2 MB',
      fileType: 'PDF',
      status: 'Verified',
      verifiedBy: 'GVMC e-KYC Portal'
    },
    {
      id: 'DOC-02',
      name: 'Electricity Bill APCPDCL (Address Proof)',
      category: 'Address Proof',
      uploadDate: '15 Jan 2024',
      fileSize: '850 KB',
      fileType: 'JPG',
      status: 'Verified',
      verifiedBy: 'AP State Data Center'
    },
    {
      id: 'DOC-03',
      name: 'GVMC Property Tax Receipt 2025-26',
      category: 'Property Tax',
      uploadDate: '10 Apr 2025',
      fileSize: '2.1 MB',
      fileType: 'PDF',
      status: 'Verified',
      verifiedBy: 'GVMC Revenue Dept'
    },
    {
      id: 'DOC-04',
      name: 'House Water Meter Sanction Order',
      category: 'Water Works',
      uploadDate: '02 Jun 2026',
      fileSize: '1.8 MB',
      fileType: 'PDF',
      status: 'Pending Audit',
      verifiedBy: 'AEE Water Works'
    }
  ]);

  // Handle Notification Toggle
  const handleToggleNotification = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSavePreferences = () => {
    setPreferenceSaveSuccess(true);
    setTimeout(() => setPreferenceSaveSuccess(false), 3000);
  };

  // Handle Password Save
  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordErrorMsg('');
    setPasswordSuccessMsg('');

    if (!passwordForm.currentPassword) {
      setPasswordErrorMsg('Please enter current password.');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordErrorMsg('New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordErrorMsg('New password and confirm password do not match.');
      return;
    }

    setPasswordSuccessMsg('Password updated successfully! Your account is secure.');
    setTimeout(() => {
      setIsChangePasswordOpen(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordSuccessMsg('');
    }, 1500);
  };

  // Handle Edit Profile Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditProfileOpen(false);
    alert('Profile updated successfully! All GVMC records synchronized.');
  };

  // Filter complaints for current user or show sample realistic data
  const userGrievances = grievances.length > 0 ? grievances.slice(0, 5) : [
    {
      id: 'GVMC-2026-89412',
      serviceId: 'CC-01',
      category: 'Water Supply & Sewerage',
      department: 'Water Works Division',
      description: 'Major drinking water pipeline leakage near Sector 4 Park.',
      location: 'Ward 62, Sector 4, Door No 12-4-8',
      wardNo: 62,
      zone: 'Zone 4 - Gajuwaka',
      citizenName: profileForm.name,
      citizenMobile: profileForm.mobile,
      status: 'In Progress' as const,
      priority: 'High' as const,
      createdAt: '2026-07-28T10:30:00Z',
      assignedOfficerName: 'Sri M. Ramesh Babu',
      assignedOfficerRole: 'Assistant Executive Engineer',
      assignedOfficerPhone: '9440188220',
      slaHours: 24,
      timeline: []
    },
    {
      id: 'GVMC-2026-77310',
      serviceId: 'CC-10',
      category: 'Street Lighting & Electrical',
      department: 'Electrical Division',
      description: 'LED streetlight blinking and completely unlit on Street 5.',
      location: 'Ward 62, Street 5, Near Pole #45',
      wardNo: 62,
      zone: 'Zone 4 - Gajuwaka',
      citizenName: profileForm.name,
      citizenMobile: profileForm.mobile,
      status: 'Resolved' as const,
      priority: 'Standard' as const,
      createdAt: '2026-07-20T14:15:00Z',
      assignedOfficerName: 'Sri K. Prakash',
      assignedOfficerRole: 'Junior Engineer Electrical',
      slaHours: 24,
      timeline: []
    },
    {
      id: 'GVMC-2026-61094',
      serviceId: 'CC-03',
      category: 'Revenue & Trade Licensing',
      department: 'Revenue Department',
      description: 'Trade license renewal certificate copy request.',
      location: 'Commercial Complex, Sector 2',
      wardNo: 62,
      zone: 'Zone 4 - Gajuwaka',
      citizenName: profileForm.name,
      citizenMobile: profileForm.mobile,
      status: 'Closed' as const,
      priority: 'Standard' as const,
      createdAt: '2026-07-12T09:00:00Z',
      assignedOfficerName: 'Sri T. Appala Swamy',
      assignedOfficerRole: 'Revenue Inspector',
      slaHours: 168,
      timeline: []
    }
  ];

  const totalSubmitted = 12;
  const totalResolved = 10;
  const totalInProgress = 2;
  const avgSlaTime = '18.5 Hours';

  return (
    <div className="bg-slate-100 min-h-screen pb-16 font-sans text-slate-800">
      
      {/* PAGE HEADER BAR */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2" aria-label="Breadcrumb">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('landing')}
              className="hover:text-[#0B3D91] transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="hover:text-[#0B3D91] transition-colors"
            >
              Citizen Dashboard
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B3D91] font-bold">My Profile</span>
          </nav>

          {/* Title Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-[#0B3D91] uppercase tracking-widest mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Government of Andhra Pradesh • GVMC CCMS
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                Citizen Official Profile
                <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  e-KYC Verified
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                Manage your statutory municipal identity, linked ward services, notification alerts, and security credentials.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateToTab && onNavigateToTab('portal')}
                className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#0B3D91]" />
                Lodge Grievance
              </button>
              <button
                type="button"
                onClick={() => onNavigateToTab && onNavigateToTab('track')}
                className="px-3.5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <Clock className="w-4 h-4 text-amber-400" />
                Track Complaint SLA
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">

        {/* TOP SECTION: PROFILE OVERVIEW & COMPLETION (GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT 8 COLS: PROFILE OVERVIEW CARD */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            {/* Header Gradient */}
            <div className="bg-gradient-to-r from-[#0B3D91] via-blue-900 to-[#00897B] p-6 text-white relative">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative group">
                    <div className="w-20 h-20 rounded-full bg-white text-[#0B3D91] font-black text-2xl flex items-center justify-center border-4 border-white shadow-md uppercase select-none">
                      {profileForm.name.charAt(0)}
                    </div>
                    <button
                      type="button"
                      onClick={() => alert('Change profile picture feature connected to AP e-Seva portal.')}
                      className="absolute bottom-0 right-0 bg-amber-500 hover:bg-amber-600 text-white p-1.5 rounded-full border-2 border-white shadow-xs transition-colors cursor-pointer"
                      title="Update Profile Photo"
                      aria-label="Update Profile Photo"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Citizen Basic Info */}
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                      {profileForm.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100">
                      <span className="font-mono bg-white/20 px-2 py-0.5 rounded text-white font-bold">
                        ID: {currentUser?.id || 'GVMC-CIT-984802'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-300" />
                        {profileForm.zone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Top Action Buttons */}
                <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEditProfileOpen(true)}
                    className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-lg border border-white/30 backdrop-blur-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-amber-300" />
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsChangePasswordOpen(true)}
                    className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Security
                  </button>
                </div>

              </div>
            </div>

            {/* Profile Detail Fields Grid */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <Phone className="w-4 h-4 text-[#0B3D91] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Mobile Number</span>
                    <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      +91 {profileForm.mobile}
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.2 rounded border border-emerald-300">
                        OTP Verified
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <Mail className="w-4 h-4 text-[#0B3D91] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Email Address</span>
                    <span className="text-sm font-bold text-slate-900">{profileForm.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <ShieldCheck className="w-4 h-4 text-[#0B3D91] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Aadhaar Number (e-KYC)</span>
                    <div className="text-sm font-mono font-bold text-slate-900 flex items-center gap-2">
                      {showAadhaar ? '8942-5501-4821' : 'XXXX-XXXX-4821'}
                      <button
                        type="button"
                        onClick={() => setShowAadhaar(!showAadhaar)}
                        className="text-slate-500 hover:text-[#0B3D91] p-1 transition-colors cursor-pointer"
                        title={showAadhaar ? 'Hide Aadhaar' : 'Show Masked Aadhaar'}
                      >
                        {showAadhaar ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <Calendar className="w-4 h-4 text-[#0B3D91] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Date of Birth & Gender</span>
                    <span className="text-sm font-bold text-slate-900">{profileForm.dob} ({profileForm.gender})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <MapPin className="w-4 h-4 text-[#00897B] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Residential Address</span>
                    <span className="text-xs font-bold text-slate-900 leading-snug block">{profileForm.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <Building2 className="w-4 h-4 text-[#00897B] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Municipal Jurisdiction</span>
                    <span className="text-xs font-bold text-[#0B3D91] block">Ward No. {profileForm.wardNo} • {profileForm.zone}</span>
                    <span className="text-[10px] text-slate-500 font-medium">Greater Visakhapatnam Municipal Corporation</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <Award className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Account Status & Enrollment</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Active & Verified
                      </span>
                      <span className="text-xs text-slate-500 font-medium">Since 12 Jan 2024</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT 4 COLS: PROFILE COMPLETION & CHARTER GUARANTEE */}
          <div className="lg:col-span-4 space-y-6">

            {/* Profile Completion Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Profile Completion
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">AP Public Service Citizen Score</p>
                </div>
                <span className="text-2xl font-black text-[#0B3D91]">92%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200">
                <div className="bg-gradient-to-r from-emerald-500 via-teal-600 to-[#0B3D91] h-full rounded-full transition-all duration-500" style={{ width: '92%' }}></div>
              </div>

              {/* Missing Information Items */}
              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Suggested Enhancements:</div>
                
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg flex items-start justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-amber-900 block">Property Tax Door No.</span>
                    <span className="text-[11px] text-amber-800">Link house assessment to auto-fill Ward 62.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert('Redirecting to GVMC Property Tax Assessment Link Portal...')}
                    className="px-2 py-1 bg-amber-600 text-white font-bold text-[10px] rounded hover:bg-amber-700 transition-colors shrink-0 cursor-pointer"
                  >
                    Link Now
                  </button>
                </div>

                <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-lg flex items-start justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-blue-900 block">Emergency Contact</span>
                    <span className="text-[11px] text-blue-800">Add secondary mobile number for SMS SLA alerts.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsEditProfileOpen(true)}
                    className="px-2 py-1 bg-[#0B3D91] text-white font-bold text-[10px] rounded hover:bg-blue-900 transition-colors shrink-0 cursor-pointer"
                  >
                    Add Number
                  </button>
                </div>
              </div>
            </div>

            {/* Statutory Guarantee Badge */}
            <div className="bg-gradient-to-br from-slate-900 to-[#0B3D91] text-white rounded-2xl p-5 border border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-amber-400 text-blue-950 rounded-lg flex items-center justify-center font-bold shadow-sm">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider block">AP Right to Public Services</span>
                  <span className="text-xs font-bold text-white">Statutory Citizen Guarantee</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Under GVMC Citizen Charter Act, every submitted grievance is bound to statutory turnaround limits (12 Hours to 15 Days). Overdue cases auto-escalate to Zonal Commissioner.
              </p>
              <div className="pt-1 flex items-center justify-between text-xs text-amber-300 font-bold border-t border-white/10">
                <span>Direct Helpline: 1913</span>
                <span className="text-white text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono">Toll Free</span>
              </div>
            </div>

          </div>

        </div>

        {/* ACCOUNT SUMMARY KPI CARDS */}
        <div className="space-y-3">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#0B3D91]" />
            Grievance & Service Activity Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Complaints */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Submitted</span>
                <span className="text-3xl font-black text-slate-900 mt-1 block">{totalSubmitted}</span>
                <span className="text-[11px] font-medium text-slate-500">All Municipal Categories</span>
              </div>
              <div className="w-12 h-12 bg-blue-50 text-[#0B3D91] rounded-xl flex items-center justify-center font-bold border border-blue-200 shrink-0">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            {/* Resolved Complaints */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Resolved</span>
                <span className="text-3xl font-black text-emerald-700 mt-1 block">{totalResolved}</span>
                <span className="text-[11px] font-semibold text-emerald-600">83.3% Resolution Rate</span>
              </div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center font-bold border border-emerald-200 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>

            {/* Complaints In Progress */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">In Progress</span>
                <span className="text-3xl font-black text-amber-700 mt-1 block">{totalInProgress}</span>
                <span className="text-[11px] font-semibold text-amber-600">Active Field Officers Assigned</span>
              </div>
              <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center font-bold border border-amber-200 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
            </div>

            {/* Average SLA Speed */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#00897B] uppercase tracking-wider block">Average SLA Time</span>
                <span className="text-2xl font-black text-[#00897B] mt-1 block">{avgSlaTime}</span>
                <span className="text-[11px] font-semibold text-teal-700">100% Within Charter Limit</span>
              </div>
              <div className="w-12 h-12 bg-teal-50 text-[#00897B] rounded-xl flex items-center justify-center font-bold border border-teal-200 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

          </div>
        </div>

        {/* RECENT COMPLAINTS TABLE */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-0">
          <div className="p-5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0B3D91]" />
                Recent Submitted Complaints & Statutory Requests
              </h3>
              <p className="text-xs text-slate-500 font-medium">Track progress, assigned officers, and SLA completion notes.</p>
            </div>
            
            <button
              type="button"
              onClick={() => onNavigateToTab && onNavigateToTab('track')}
              className="px-3.5 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              View All Grievances
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs font-bold uppercase border-b border-slate-200">
                  <th className="py-3 px-4">Complaint ID</th>
                  <th className="py-3 px-4">Department & Category</th>
                  <th className="py-3 px-4">Date Submitted</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Current Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {userGrievances.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-[#0B3D91] block">{item.id}</span>
                      <span className="text-[10px] text-slate-500 font-medium">SLA: {item.slaHours}h</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.category}</div>
                      <div className="text-xs text-slate-500 font-medium">{item.department}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {new Date(item.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        item.priority === 'High' ? 'bg-red-100 text-red-800 border border-red-200' :
                        item.priority === 'Medium' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold ${
                        item.status === 'Resolved' || item.status === 'Closed'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : item.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-blue-100 text-blue-900 border border-blue-300'
                      }`}>
                        {item.status === 'Resolved' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />}
                        {item.status === 'In Progress' && <Clock className="w-3.5 h-3.5 text-amber-700" />}
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          if (onNavigateToTrack) {
                            onNavigateToTrack(item.id);
                          } else {
                            setSelectedComplaintModal(item);
                          }
                        }}
                        className="px-3 py-1 bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-[#0B3D91] font-bold text-xs rounded transition-colors cursor-pointer border border-slate-300 inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* REGISTERED MUNICIPAL SERVICES GRID */}
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#00897B]" />
              Linked Registered Municipal Services
            </h2>
            <p className="text-xs text-slate-500 font-medium">Services associated with your Ward 62 residential property assessment & identity.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Water Supply */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3 hover:border-blue-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-blue-50 text-[#0B3D91] rounded-lg flex items-center justify-center font-bold">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  Active
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">Drinking Water Supply</h4>
                <p className="text-xs text-slate-500 font-medium">Connection #WS-104928</p>
                <p className="text-[11px] text-slate-600 mt-1">Gajuwaka Reservoir Meter • No Dues</p>
              </div>
              <button
                type="button"
                onClick={() => alert('Water Works connection details and pressure log available in GVMC Water Portal.')}
                className="w-full py-1.5 px-2 bg-slate-50 hover:bg-blue-50 text-[#0B3D91] font-bold text-xs rounded border border-slate-200 transition-colors cursor-pointer text-center"
              >
                View Meter Log
              </button>
            </div>

            {/* Property Tax */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3 hover:border-blue-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  Paid 2025-26
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">Property Tax Assessment</h4>
                <p className="text-xs text-slate-500 font-medium">Assessment #PT-88912</p>
                <p className="text-[11px] text-slate-600 mt-1">Ward 62 North Sector • Paid ₹3,450</p>
              </div>
              <button
                type="button"
                onClick={() => alert('Property tax receipt downloaded.')}
                className="w-full py-1.5 px-2 bg-slate-50 hover:bg-emerald-50 text-emerald-800 font-bold text-xs rounded border border-slate-200 transition-colors cursor-pointer text-center"
              >
                Tax Receipt
              </button>
            </div>

            {/* Birth Certificate */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3 hover:border-blue-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-amber-50 text-amber-800 rounded-lg flex items-center justify-center font-bold">
                  <FileCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  2 Linked
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">Vital Statistics (Birth/Death)</h4>
                <p className="text-xs text-slate-500 font-medium">Digital Certificates</p>
                <p className="text-[11px] text-slate-600 mt-1">Digitally Signed by Registrar</p>
              </div>
              <button
                type="button"
                onClick={() => alert('Download digital birth certificate with QR code.')}
                className="w-full py-1.5 px-2 bg-slate-50 hover:bg-amber-50 text-amber-900 font-bold text-xs rounded border border-slate-200 transition-colors cursor-pointer text-center"
              >
                Download PDF
              </button>
            </div>

            {/* Solid Waste Management */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3 hover:border-blue-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-teal-50 text-[#00897B] rounded-lg flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  Daily Active
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">Solid Waste & RFID Bin</h4>
                <p className="text-xs text-slate-500 font-medium">Doorstep Collection Tag #4501</p>
                <p className="text-[11px] text-slate-600 mt-1">Regular Garbage Collection Active</p>
              </div>
              <button
                type="button"
                onClick={() => alert('RFID Sanitation Scanner Log verified for Ward 62.')}
                className="w-full py-1.5 px-2 bg-slate-50 hover:bg-teal-50 text-[#00897B] font-bold text-xs rounded border border-slate-200 transition-colors cursor-pointer text-center"
              >
                Scan History
              </button>
            </div>

          </div>
        </div>

        {/* NOTIFICATION PREFERENCES & SECURITY SETTINGS (GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT 6 COLS: NOTIFICATION PREFERENCES */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#0B3D91]" />
                  Notification & Communication Preferences
                </h3>
                <p className="text-xs text-slate-500 font-medium">Control how GVMC sends statutory SLA alerts and updates.</p>
              </div>
            </div>

            {preferenceSaveSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-lg text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                Notification preferences saved successfully!
              </div>
            )}

            <div className="space-y-3 text-xs">
              
              {/* SMS Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-[#0B3D91]" />
                  <div>
                    <span className="font-bold text-slate-900 block">SMS Notifications</span>
                    <span className="text-[11px] text-slate-500">Instant SMS on grievance registration & status changes.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('sms')}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    notificationSettings.sms ? 'bg-[#0B3D91]' : 'bg-slate-300'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                    notificationSettings.sms ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Email Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#0B3D91]" />
                  <div>
                    <span className="font-bold text-slate-900 block">Email Alerts</span>
                    <span className="text-[11px] text-slate-500">Detailed resolution reports and official receipts via email.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('email')}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    notificationSettings.email ? 'bg-[#0B3D91]' : 'bg-slate-300'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                    notificationSettings.email ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* WhatsApp Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="font-bold text-slate-900 block">WhatsApp Official Updates</span>
                    <span className="text-[11px] text-slate-500">GVMC WhatsApp Bot (1913) direct ticket tracking.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('whatsapp')}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    notificationSettings.whatsapp ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                    notificationSettings.whatsapp ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Push Notifications */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-amber-600" />
                  <div>
                    <span className="font-bold text-slate-900 block">Push Notifications</span>
                    <span className="text-[11px] text-slate-500">Real-time web app alerts when officer updates complaint.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('push')}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    notificationSettings.push ? 'bg-amber-600' : 'bg-slate-300'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                    notificationSettings.push ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

            </div>

            <button
              type="button"
              onClick={handleSavePreferences}
              className="w-full py-2.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition-colors shadow-2xs cursor-pointer text-center"
            >
              Save Notification Preferences
            </button>
          </div>

          {/* RIGHT 6 COLS: SECURITY SETTINGS & LOGIN HISTORY */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#00897B]" />
                  Security Settings & Active Sessions
                </h3>
                <p className="text-xs text-slate-500 font-medium">Manage access credentials, password, and active logins.</p>
              </div>
            </div>

            <div className="space-y-3">
              
              {/* Change Password Card */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Key className="w-4 h-4 text-[#0B3D91]" />
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">Change Account Password</span>
                    <span className="text-[11px] text-slate-500">Last changed 45 days ago</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(true)}
                  className="px-3 py-1.5 bg-[#0B3D91] text-white font-bold text-xs rounded-lg hover:bg-blue-900 transition-colors cursor-pointer shrink-0"
                >
                  Update
                </button>
              </div>

              {/* 2FA Card */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">Two-Factor Authentication (2FA)</span>
                    <span className="text-[11px] text-slate-500">Aadhaar Mobile OTP authentication</span>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full border border-amber-300">
                  Coming Soon
                </span>
              </div>

              {/* Login History / Active Session */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block">Active Login Sessions</span>
                
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block">Chrome on Windows 11 (This Device)</span>
                      <span className="text-[10px] text-slate-500">IP: 182.72.109.4 • Visakhapatnam, AP</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Active Now
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-700 block">GVMC Citizen App (Android)</span>
                      <span className="text-[10px] text-slate-500">Yesterday at 18:40 • Gajuwaka Zone</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert('Session revoked.')}
                    className="text-[10px] text-red-700 font-bold hover:underline cursor-pointer"
                  >
                    Revoke
                  </button>
                </div>
              </div>

            </div>

            <button
              type="button"
              onClick={() => alert('Logged out from all other active browser sessions.')}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center border border-slate-300"
            >
              Sign Out from All Other Devices
            </button>
          </div>

        </div>

        {/* DOCUMENTS SECTION */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#0B3D91]" />
                Uploaded Citizen Statutory Documents
              </h3>
              <p className="text-xs text-slate-500 font-medium">Identity, address, property deeds and water connection approvals for automatic ward validation.</p>
            </div>

            <button
              type="button"
              onClick={() => alert('Upload new statutory document modal opened.')}
              className="px-3.5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer self-start sm:self-auto"
            >
              <Upload className="w-4 h-4 text-amber-400" />
              Upload New Document
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {documents.map((doc) => (
              <div key={doc.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 hover:border-blue-300 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="p-2 bg-blue-100 text-[#0B3D91] rounded-lg">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    doc.status === 'Verified'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-amber-100 text-amber-800 border-amber-300'
                  }`}>
                    {doc.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs line-clamp-2">{doc.name}</h4>
                  <div className="text-[10px] text-slate-500 font-medium mt-1">Uploaded: {doc.uploadDate} • {doc.fileSize}</div>
                  <div className="text-[10px] text-[#0B3D91] font-semibold mt-0.5">Verified: {doc.verifiedBy}</div>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setSelectedDocForView(doc)}
                    className="flex-1 py-1 px-2 bg-white hover:bg-[#0B3D91] hover:text-white text-[#0B3D91] font-bold text-xs rounded border border-slate-300 transition-colors text-center cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => alert(`Re-upload document requested for ${doc.name}`)}
                    className="py-1 px-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded transition-colors cursor-pointer"
                    title="Update Document"
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS BAR */}
        <div className="bg-gradient-to-r from-blue-950 via-[#0B3D91] to-teal-900 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-black text-white">Citizen Quick Actions</h3>
            <p className="text-xs text-blue-100">Access GVMC citizen charter guarantees, track SLA progress, or download records.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Register New Complaint
            </button>
            <button
              type="button"
              onClick={() => onNavigateToTab && onNavigateToTab('track')}
              className="px-4 py-2.5 bg-white hover:bg-slate-100 text-[#0B3D91] font-black text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-amber-600" />
              Track Complaint SLA
            </button>
            <button
              type="button"
              onClick={() => alert('Generating complete citizen complaint history statement PDF...')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/30 backdrop-blur-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-300" />
              Download Complaint History (PDF)
            </button>
          </div>
        </div>

        {/* BOTTOM AUXILIARY SECTION (CHARTER TIPS, ANNOUNCEMENTS, EMERGENCY CONTACTS) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Charter Tips */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 font-black text-slate-900 text-sm border-b border-slate-200 pb-2">
              <ShieldCheck className="w-4 h-4 text-[#0B3D91]" />
              Citizen Charter Guarantees
            </div>
            <ul className="text-xs text-slate-600 space-y-2 list-disc pl-4 font-medium">
              <li>Drinking water pipeline leakages guaranteed fix within <strong>24 Hours</strong>.</li>
              <li>Birth & Death certificate issuance within <strong>3 Days</strong>.</li>
              <li>Streetlight LED fixture replacement within <strong>24 Hours</strong>.</li>
              <li>Overdue cases auto-escalate to Zonal Commissioner with penal alerts.</li>
            </ul>
          </div>

          {/* Announcements */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 font-black text-slate-900 text-sm border-b border-slate-200 pb-2">
              <Bell className="w-4 h-4 text-amber-600" />
              GVMC Public Announcements
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2 bg-amber-50 rounded border border-amber-200">
                <span className="font-bold text-amber-900 block">Property Tax Early Bird Offer</span>
                <span className="text-[11px] text-amber-800">5% discount on early tax payment extended to Aug 15.</span>
              </div>
              <div className="p-2 bg-blue-50 rounded border border-blue-200">
                <span className="font-bold text-blue-900 block">Ward 62 Water Main Cleaning</span>
                <span className="text-[11px] text-blue-800">Pipeline desilting scheduled Aug 2 between 6 AM - 10 AM.</span>
              </div>
            </div>
          </div>

          {/* Emergency Helpline Contacts */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 font-black text-slate-900 text-sm border-b border-slate-200 pb-2">
              <Phone className="w-4 h-4 text-emerald-600" />
              GVMC Emergency Helplines
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                <span className="font-bold text-slate-800">Grievance Toll-Free:</span>
                <span className="font-mono font-black text-[#0B3D91] text-sm">1913</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                <span className="font-bold text-slate-800">Water Supply Helpline:</span>
                <span className="font-mono font-bold text-slate-900">0891-2746111</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                <span className="font-bold text-slate-800">GVMC Disaster Room:</span>
                <span className="font-mono font-bold text-slate-900">0891-2565454</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0B3D91] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-base">
                <Edit3 className="w-5 h-5 text-amber-400" />
                Edit Citizen Profile Information
              </div>
              <button
                type="button"
                onClick={() => setIsEditProfileOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Citizen Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="text"
                    value={profileForm.mobile}
                    onChange={(e) => setProfileForm({ ...profileForm, mobile: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Residential Address</label>
                <textarea
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  rows={2}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ward Number</label>
                  <input
                    type="number"
                    value={profileForm.wardNo}
                    onChange={(e) => setProfileForm({ ...profileForm, wardNo: parseInt(e.target.value) || 62 })}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">GVMC Zone</label>
                  <input
                    type="text"
                    value={profileForm.zone}
                    onChange={(e) => setProfileForm({ ...profileForm, zone: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded-lg shadow-2xs transition-colors cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHANGE PASSWORD MODAL */}
      {isChangePasswordOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-base">
                <Lock className="w-5 h-5 text-amber-400" />
                Change Security Password
              </div>
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="p-6 space-y-4 text-xs">
              {passwordErrorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg text-xs font-bold">
                  {passwordErrorMsg}
                </div>
              )}
              {passwordSuccessMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-bold">
                  {passwordSuccessMsg}
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  placeholder="Enter current password"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  placeholder="At least 6 characters"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0B3D91] outline-none"
                  placeholder="Re-enter new password"
                  required
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded-lg shadow-2xs transition-colors cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DOCUMENT MODAL */}
      {selectedDocForView && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0B3D91] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                <FileCheck className="w-5 h-5 text-amber-400" />
                Statutory Document Preview
              </div>
              <button
                type="button"
                onClick={() => setSelectedDocForView(null)}
                className="text-white/80 hover:text-white p-1 rounded transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-center">
                <div className="w-12 h-12 bg-blue-100 text-[#0B3D91] rounded-full flex items-center justify-center mx-auto">
                  <FileText className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm">{selectedDocForView.name}</h4>
                <p className="text-slate-500 font-medium">{selectedDocForView.category} • {selectedDocForView.fileSize}</p>
                <div className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                  Status: {selectedDocForView.status} ({selectedDocForView.verifiedBy})
                </div>
              </div>

              <div className="space-y-1 bg-slate-100 p-3 rounded-lg text-[11px] font-mono text-slate-700">
                <div>Document ID: {selectedDocForView.id}</div>
                <div>Upload Timestamp: {selectedDocForView.uploadDate}</div>
                <div>Checksum: 8f921a40b938c1a892</div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDocForView(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert(`Downloading ${selectedDocForView.name}...`);
                    setSelectedDocForView(null);
                  }}
                  className="px-4 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
