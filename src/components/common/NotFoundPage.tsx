import React, { useState, useEffect } from 'react';
import { 
  Home, 
  User, 
  Building2, 
  Lock, 
  PhoneCall, 
  HelpCircle, 
  Search, 
  FileText, 
  CheckSquare, 
  SearchCode, 
  BookOpen, 
  BarChart3, 
  Bell, 
  UserCheck, 
  Settings, 
  ChevronDown, 
  ChevronUp, 
  AlertTriangle, 
  Copy, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

interface NotFoundPageProps {
  currentPath?: string;
  onNavigateHome?: () => void;
  onNavigateToTab?: (tab: string) => void;
  onNavigateLogin?: (role?: string) => void;
  onNavigateToTrack?: (id: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  currentPath,
  onNavigateHome,
  onNavigateToTab,
  onNavigateLogin,
  onNavigateToTrack
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showTechInfo, setShowTechInfo] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Generate deterministic/unique reference ID and timestamp
  const timestampIso = new Date().toISOString();
  const formattedTimestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  const requestedUrl = currentPath 
    ? (currentPath.startsWith('http') ? currentPath : `${window.location.origin}${currentPath}`)
    : window.location.href;

  // Generate Reference ID
  const referenceId = `REF-404-GVMC-${Math.floor(100000 + Math.random() * 900000)}`;

  // Automatically log 404 occurrence to backend audit logger
  useEffect(() => {
    fetch('/api/log-404', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: requestedUrl,
        path: currentPath || window.location.pathname,
        requestId: referenceId,
        referrer: document.referrer || 'Direct / Internal Route',
        userAgent: navigator.userAgent,
        timestamp: timestampIso
      })
    }).catch(err => {
      console.warn('Backend 404 audit log dispatch failed:', err);
    });
  }, [requestedUrl, currentPath, referenceId, timestampIso]);

  const handleCopyRef = () => {
    navigator.clipboard.writeText(referenceId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (onNavigateToTab) {
      onNavigateToTab('faq');
    } else if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <div id="not-found-page-root" className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      
      {/* Top Banner / Header Bar */}
      <header className="bg-white border-b-4 border-[#0B3D91] shadow-xs sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* Government Branding */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-900 text-amber-400 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Building2 className="w-6 h-6" />
            </div>

            <div className="text-left border-l border-slate-300 pl-3">
              <div className="text-[10px] sm:text-xs font-black text-[#0B3D91] uppercase tracking-wider">
                Government of Andhra Pradesh
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-800 leading-tight">
                Greater Visakhapatnam Municipal Corporation (GVMC)
              </div>
              <div className="text-[11px] font-bold text-[#00897B] hidden sm:block">
                Citizen Charter Monitoring System (CCMS)
              </div>
            </div>
          </div>

          {/* Quick Return to Home Button */}
          <div>
            <button
              onClick={() => onNavigateHome ? onNavigateHome() : (onNavigateToTab && onNavigateToTab('landing'))}
              className="py-2 px-4 bg-[#0B3D91] hover:bg-blue-900 active:bg-blue-950 text-white font-bold text-xs rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-amber-300" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        
        {/* Main 404 Banner & Illustration */}
        <section className="bg-white rounded-2xl border border-slate-300 shadow-md p-6 sm:p-10 text-center relative overflow-hidden">
          
          {/* Decorative Government Accent Stripe */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#0B3D91] via-[#00897B] to-emerald-600"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-4">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-xs font-black uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                <span>Error Code: 404 • Resource Not Found</span>
              </div>

              <h1 className="text-5xl sm:text-7xl font-black text-[#0B3D91] tracking-tight">
                404
              </h1>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Oops! Page Not Found
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                The page you are looking for may have been moved, deleted, or the URL may be incorrect. Please use one of the options below to continue using the Citizen Charter Monitoring System.
              </p>

              {/* Search Bar Section */}
              <div className="pt-2">
                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-stretch gap-2 max-w-lg mx-auto lg:mx-0">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search services, complaints, departments or pages..."
                      className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:bg-white shadow-2xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-2.5 px-6 bg-[#00897B] hover:bg-teal-800 active:bg-teal-900 text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </button>
                </form>
              </div>

            </div>

            {/* Right Illustration: Government Building & Digital Services SVG */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="w-full max-w-xs sm:max-w-sm bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs relative">
                
                <svg viewBox="0 0 320 260" className="w-full h-auto drop-shadow-xs" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Base Platform */}
                  <ellipse cx="160" cy="225" rx="130" ry="20" fill="#E2E8F0" />
                  
                  {/* Government Building Pillars & Pediment */}
                  <path d="M70 200 H250 V210 H70 Z" fill="#0B3D91" />
                  <path d="M80 140 H95 V200 H80 Z" fill="#1E40AF" />
                  <path d="M120 140 H135 V200 H120 Z" fill="#1E40AF" />
                  <path d="M185 140 H200 V200 H185 Z" fill="#1E40AF" />
                  <path d="M225 140 H240 V200 H225 Z" fill="#1E40AF" />
                  
                  {/* Entablature */}
                  <rect x="75" y="125" width="170" height="15" fill="#0B3D91" rx="2" />
                  
                  {/* Triangular Pediment */}
                  <path d="M160 80 L65 125 H255 Z" fill="#00897B" />
                  
                  {/* AP Emblem / Government Star inside Pediment */}
                  <circle cx="160" cy="108" r="10" fill="#F59E0B" />
                  <path d="M160 102 L162 106 L166 107 L163 110 L164 114 L160 112 L156 114 L157 110 L154 107 L158 106 Z" fill="#FFFFFF" />

                  {/* Flag Pole on Building Dome */}
                  <line x1="160" y1="80" x2="160" y2="55" stroke="#475569" strokeWidth="3" />
                  <path d="M160 55 L182 62 L160 70 Z" fill="#F97316" />

                  {/* Floating Digital Services Gear & File Not Found Warning Badge */}
                  <g className="animate-pulse">
                    <rect x="200" y="30" width="90" height="80" rx="10" fill="#FFFFFF" stroke="#EF4444" strokeWidth="3" shadow="2xs" />
                    <circle cx="245" cy="60" r="18" fill="#FEE2E2" />
                    <text x="245" y="66" textAnchor="middle" fill="#DC2626" fontSize="20" fontWeight="900">!</text>
                    <text x="245" y="96" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">404: NO FILE</text>
                  </g>

                  {/* Search Lens overlaying building */}
                  <circle cx="95" cy="75" r="28" fill="#FFFFFF" stroke="#00897B" strokeWidth="4" />
                  <circle cx="95" cy="75" r="18" fill="#CCFBF1" />
                  <line x1="114" y1="94" x2="135" y2="115" stroke="#00897B" strokeWidth="6" strokeLinecap="round" />
                  <path d="M87 75 H103 M95 67 V83" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                </svg>

                <div className="mt-2 text-center">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Municipal E-Governance Portal
                  </span>
                  <span className="text-xs font-extrabold text-[#0B3D91]">
                    GVMC Citizen Charter Verification
                  </span>
                </div>

              </div>
            </div>

          </div>

        </section>

        {/* Quick Actions Section */}
        <section className="space-y-4">
          <div className="border-b border-slate-300 pb-2 flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0B3D91] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#00897B]" />
              <span>Recommended Quick Actions</span>
            </h3>
            <span className="text-xs font-semibold text-slate-500">Official Municipal Navigation</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            
            {/* 1. Go to Home */}
            <button
              onClick={() => onNavigateHome ? onNavigateHome() : (onNavigateToTab && onNavigateToTab('landing'))}
              className="p-4 bg-white hover:bg-blue-50 active:bg-blue-100 border border-slate-200 hover:border-[#0B3D91] rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0B3D91] group-hover:scale-110 transition-transform flex items-center justify-center">
                <Home className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-[#0B3D91]">
                🏠 Go to Home
              </span>
            </button>

            {/* 2. Citizen Dashboard */}
            <button
              onClick={() => onNavigateToTab ? onNavigateToTab('portal') : (onNavigateLogin && onNavigateLogin('citizen'))}
              className="p-4 bg-white hover:bg-emerald-50 active:bg-emerald-100 border border-slate-200 hover:border-emerald-600 rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 group-hover:scale-110 transition-transform flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800">
                👤 Citizen Dashboard
              </span>
            </button>

            {/* 3. Official Dashboard */}
            <button
              onClick={() => onNavigateToTab ? onNavigateToTab('dashboard') : (onNavigateLogin && onNavigateLogin('officer'))}
              className="p-4 bg-white hover:bg-teal-50 active:bg-teal-100 border border-slate-200 hover:border-[#00897B] rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 text-[#00897B] group-hover:scale-110 transition-transform flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-[#00897B]">
                🏢 Official Dashboard
              </span>
            </button>

            {/* 4. Login Page */}
            <button
              onClick={() => onNavigateLogin ? onNavigateLogin('citizen') : (onNavigateHome && onNavigateHome())}
              className="p-4 bg-white hover:bg-amber-50 active:bg-amber-100 border border-slate-200 hover:border-amber-500 rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 group-hover:scale-110 transition-transform flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-amber-800">
                🔐 Login Page
              </span>
            </button>

            {/* 5. Contact Support */}
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="p-4 bg-white hover:bg-purple-50 active:bg-purple-100 border border-slate-200 hover:border-purple-600 rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-800 group-hover:scale-110 transition-transform flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-purple-800">
                📞 Contact Support
              </span>
            </button>

            {/* 6. Help & FAQ */}
            <button
              onClick={() => onNavigateToTab ? onNavigateToTab('faq') : (onNavigateHome && onNavigateHome())}
              className="p-4 bg-white hover:bg-[#0B3D91]/10 active:bg-[#0B3D91]/20 border border-slate-200 hover:border-[#0B3D91] rounded-xl shadow-xs transition-all cursor-pointer text-center group flex flex-col items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0B3D91] group-hover:scale-110 transition-transform flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-extrabold text-slate-900 group-hover:text-[#0B3D91]">
                ❓ Help & FAQ
              </span>
            </button>

          </div>
        </section>

        {/* Popular Links Section */}
        <section className="space-y-4">
          <div className="border-b border-slate-300 pb-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0B3D91]">
              Popular Municipal Links & Services
            </h3>
            <p className="text-xs text-slate-500">Select any service below to proceed directly</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Citizen Services */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#0B3D91] shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-blue-50 text-[#0B3D91] rounded-lg">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#0B3D91]">
                  Citizen Services
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Lodge grievances, request municipal water, street light, or sanitation services.
              </p>
              <div className="text-xs font-extrabold text-[#0B3D91] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Access Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 2. Register Complaint */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#00897B] shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-teal-50 text-[#00897B] rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#00897B]">
                  Register Complaint
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                File a new docket under statutory Citizen Charter binding 24h / 48h SLA timeline.
              </p>
              <div className="text-xs font-extrabold text-[#00897B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Lodge Grievance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 3. Track Complaint */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('track')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-amber-500 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-amber-50 text-amber-800 rounded-lg">
                  <SearchCode className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-800">
                  Track Complaint
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Enter your 14-character Docket ID or registered mobile number to view live SLA timer.
              </p>
              <div className="text-xs font-extrabold text-amber-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Track Live SLA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 4. Citizen Charter */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('charter')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-600 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-lg">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-indigo-700">
                  Citizen Charter
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Review statutory resolution deadlines, department rules, and officer accountabilities.
              </p>
              <div className="text-xs font-extrabold text-indigo-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 5. Reports & Analytics */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('dashboard')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-blue-700 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-blue-50 text-blue-800 rounded-lg">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-800">
                  Reports & Analytics
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Inspect Ward performance scores, officer compliance rankings, and resolution metrics.
              </p>
              <div className="text-xs font-extrabold text-blue-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 6. Notifications */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('notifications')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-purple-600 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-purple-50 text-purple-700 rounded-lg">
                  <Bell className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-purple-700">
                  Notifications
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Check real-time SMS, WhatsApp, and in-app updates for your active grievances.
              </p>
              <div className="text-xs font-extrabold text-purple-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Alerts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 7. Profile */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('profile')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-emerald-800">
                  Profile
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Manage your registered contact information, address, and Ward Secretarial area.
              </p>
              <div className="text-xs font-extrabold text-emerald-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Edit Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 8. Settings */}
            <div 
              onClick={() => onNavigateToTab && onNavigateToTab('profile')}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-700 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-slate-100 text-slate-800 rounded-lg">
                  <Settings className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-slate-900">
                  Settings
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Configure security preferences, password change, and communication channel toggles.
              </p>
              <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Manage Settings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>
        </section>

        {/* Technical Information Expandable Section */}
        <section className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <button
            onClick={() => setShowTechInfo(!showTechInfo)}
            className="w-full flex items-center justify-between text-left text-xs font-bold text-slate-600 hover:text-[#0B3D91] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Technical Information</span>
            </div>
            {showTechInfo ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showTechInfo && (
            <div className="mt-3 pt-3 border-t border-slate-200 text-xs font-mono space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500">Requested URL:</span>
                <span className="text-slate-900 font-semibold break-all">{requestedUrl}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500">Error Code:</span>
                <span className="text-rose-700 font-bold">404 (HTTP_NOT_FOUND)</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500">Timestamp (IST):</span>
                <span className="text-slate-800 font-semibold">{formattedTimestamp}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500">Audit Reference ID:</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#0B3D91] font-bold">{referenceId}</span>
                  <button
                    onClick={handleCopyRef}
                    className="p-1 hover:bg-slate-200 rounded text-slate-600 cursor-pointer"
                    title="Copy Reference ID"
                  >
                    {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 font-sans italic border-t border-slate-200">
                Logged automatically to GVMC CCMS Security & Audit Server. No personal information is logged.
              </div>
            </div>
          )}
        </section>

      </main>

      {/* Support Modal */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-[#0B3D91] font-black text-base">
                <PhoneCall className="w-5 h-5 text-[#00897B]" />
                <span>GVMC Citizen Support</span>
              </div>
              <button
                onClick={() => setIsContactModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              If you require immediate assistance regarding municipal complaints or portal navigation, contact GVMC Command Center through any of the following channels:
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 flex items-start gap-3">
                <PhoneCall className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-amber-900">24x7 Toll-Free Citizen Helpline</div>
                  <div className="text-slate-700 font-bold text-sm">1913 / 1800-42500011</div>
                </div>
              </div>

              <div className="p-3 bg-teal-50 rounded-lg border border-teal-200 flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#00897B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-[#00897B]">Central Command Control Center</div>
                  <div className="text-slate-700">GVMC Main Office, Tenneti Bhavan, Beach Road, Visakhapatnam</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsContactModalOpen(false)}
                className="py-2 px-5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-lg cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Government Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t-4 border-[#0B3D91] mt-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-950 rounded-lg border border-amber-500/50 flex items-center justify-center text-amber-400 font-black">
                404
              </div>
              <div>
                <div className="font-bold text-white text-sm">
                  Government of Andhra Pradesh
                </div>
                <div className="text-amber-400 font-semibold text-xs">
                  Greater Visakhapatnam Municipal Corporation (GVMC)
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-300 font-medium">
              <button onClick={() => onNavigateToTab && onNavigateToTab('faq')} className="hover:text-amber-400 cursor-pointer">
                Privacy Policy
              </button>
              <span>•</span>
              <button onClick={() => onNavigateToTab && onNavigateToTab('faq')} className="hover:text-amber-400 cursor-pointer">
                Accessibility
              </button>
              <span>•</span>
              <button onClick={() => onNavigateToTab && onNavigateToTab('faq')} className="hover:text-amber-400 cursor-pointer">
                Terms & Conditions
              </button>
              <span>•</span>
              <button onClick={() => setIsContactModalOpen(true)} className="hover:text-amber-400 cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-400 text-[11px] text-center">
            <div>
              © 2026 GVMC. All Rights Reserved. Citizen Charter Monitoring System (CCMS).
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Designed for GVMC Municipal Administration & Urban Development Department</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};
