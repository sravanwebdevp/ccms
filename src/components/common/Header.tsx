import React from 'react';
import { UserRole } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { Phone, User, Shield, LogOut, CheckCircle, Clock, FileText, BarChart3, Sparkles, Bell, HelpCircle, Sliders, Building2, AlertTriangle, Zap, Activity, Award } from 'lucide-react';

interface HeaderProps {
  currentUser: UserProfile | null;
  activeRole: UserRole;
  onLogout: () => void;
  onNavigateLogin: (role?: UserRole) => void;
  onNavigateLanding: () => void;
  language: 'en' | 'te' | 'hi';
  onLanguageChange: (lang: 'en' | 'te' | 'hi') => void;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  activeRole,
  onLogout,
  onNavigateLogin,
  onNavigateLanding,
  language,
  onLanguageChange,
  fontSize,
  setFontSize,
  activeTab,
  setActiveTab
}) => {
  return (
    <header className="w-full bg-white text-slate-900 border-b border-slate-300 shadow-sm sticky top-0 z-50">
      {/* Topmost Official Government Bar with Andhra Pradesh Tricolor Stripe */}
      <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 via-white to-green-700"></div>

      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-8 flex flex-wrap justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-4">
          <span className="font-semibold text-amber-400 flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            GOVERNMENT OF ANDHRA PRADESH
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            Municipal Administration & Urban Development Department
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          {/* Toll Free Helpline */}
          <div className="flex items-center space-x-1.5 text-amber-300 font-medium">
            <Phone className="w-3.5 h-3.5" />
            <span>Toll Free Helpline: <strong>1913</strong> / <strong>1800-42500011</strong></span>
          </div>

          <span className="text-slate-600">|</span>

          {/* Accessibility Font Size */}
          <div className="hidden sm:flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            <span className="text-[10px] text-slate-400 mr-1">Font:</span>
            <button
              onClick={() => setFontSize(prev => Math.max(14, prev - 1))}
              className="px-1 hover:text-amber-400 font-bold"
              title="Decrease Font Size"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize(16)}
              className="px-1 hover:text-amber-400 font-bold"
              title="Reset Font Size"
            >
              A
            </button>
            <button
              onClick={() => setFontSize(prev => Math.min(20, prev + 1))}
              className="px-1 hover:text-amber-400 font-bold"
              title="Increase Font Size"
            >
              A+
            </button>
          </div>

          <span className="text-slate-600">|</span>

          {/* Language Switcher */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-1.5 py-0.5 rounded ${language === 'en' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
            >
              English
            </button>
            <button
              onClick={() => onLanguageChange('te')}
              className={`px-1.5 py-0.5 rounded ${language === 'te' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
            >
              తెలుగు
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-1.5 py-0.5 rounded ${language === 'hi' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>

      {/* Main Branding Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Branding */}
        <div className="flex items-center space-x-3 sm:space-x-4 cursor-pointer" onClick={onNavigateLanding}>
          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-900 text-amber-400 rounded-xl flex items-center justify-center shadow-sm">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] sm:text-xs font-black tracking-wider text-[#0B3D91] uppercase flex items-center gap-1.5">
              <span>{language === 'te' ? 'గ్రేటర్ విశాఖపట్నం నగరపాలక సంస్థ' : 'GREATER VISAKHAPATNAM MUNICIPAL CORPORATION (GVMC)'}</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Citizen Charter Monitoring System
              <span className="text-[10px] sm:text-xs font-extrabold px-2 py-0.5 bg-amber-100 text-amber-900 rounded border border-amber-300 shadow-2xs">
                CCMS AP
              </span>
            </h1>
            <div className="text-[11px] sm:text-xs text-slate-600 font-semibold">
              {language === 'te' ? 'పౌర హక్కుల పత్రం & ప్రజా సమస్యల పరిష్కార పోర్టల్' : 'Statutory Service Timeline & Grievance Redressal Mechanism'}
            </div>
          </div>
        </div>

        {/* User Session Info / Role Authentication Status */}
        <div className="flex items-center space-x-3">
          {currentUser ? (
            <div className="bg-slate-50 border border-slate-300 rounded-lg p-2.5 flex items-center space-x-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-blue-900 text-amber-400 font-bold flex items-center justify-center text-xs shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="text-xs space-y-0.5">
                <div className="font-bold text-slate-900 leading-tight">
                  {currentUser.name}
                </div>
                <div className="text-[11px] text-slate-600 flex items-center gap-1.5 font-medium">
                  <span className="px-1.5 py-0.2 bg-blue-100 text-blue-900 rounded font-semibold uppercase text-[10px]">
                    {currentUser.role}
                  </span>
                  <span>{currentUser.designation || currentUser.zone || 'Citizen User'}</span>
                </div>
              </div>

              <div className="border-l border-slate-300 pl-3 flex items-center gap-1.5">
                {currentUser.role === 'citizen' && (
                  <button
                    onClick={() => setActiveTab('profile')}
                    className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded transition-all flex items-center gap-1 cursor-pointer"
                    title="View My Profile"
                  >
                    <User className="w-3.5 h-3.5" />
                    Profile
                  </button>
                )}
                <button
                  onClick={onLogout}
                  className="px-2.5 py-1 bg-slate-200 hover:bg-rose-100 hover:text-rose-700 text-slate-800 font-bold text-xs rounded transition-all flex items-center gap-1 cursor-pointer"
                  title="Logout / Switch Role"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={onNavigateLanding}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded border border-slate-300 transition-all cursor-pointer"
              >
                Home / Landing
              </button>
              <button
                onClick={() => onNavigateLogin('citizen')}
                className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded shadow transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                Portal Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Role-isolated Navigation Menu Bar */}
      <div className="bg-blue-950 text-white border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between">
          <nav className="flex space-x-1 sm:space-x-2 text-sm font-medium overflow-x-auto py-1">
            <button
              onClick={onNavigateLanding}
              className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'landing' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
            >
              Home
            </button>

            {/* UNAUTHENTICATED PUBLIC TABS */}
            {!currentUser && (
              <>
                <button
                  onClick={() => setActiveTab('track')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'track' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <Clock className="w-4 h-4 text-amber-400" />
                  Track Complaint SLA
                </button>

                <button
                  onClick={() => setActiveTab('charter')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'charter' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  Citizen Charter Directory
                </button>
              </>
            )}

            {/* AUTHENTICATED ROLE TABS */}
            {currentUser && currentUser.role === 'citizen' && (
              <>
                <button
                  onClick={() => setActiveTab('portal')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'portal' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  Lodge Grievance
                </button>

                <button
                  onClick={() => setActiveTab('track')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'track' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <Clock className="w-4 h-4 text-amber-400" />
                  Track My Complaint Status
                </button>

                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'notifications' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <Bell className="w-4 h-4 text-amber-400" />
                  Notifications
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'profile' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <User className="w-4 h-4 text-amber-400" />
                  My Profile
                </button>

                <button
                  onClick={() => setActiveTab('charter')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'charter' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  Citizen Charter Directory
                </button>
              </>
            )}

            {currentUser && currentUser.role === 'officer' && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'dashboard' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  Field Officer Work Orders
                </button>

                <button
                  onClick={() => setActiveTab('early-warning')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'early-warning' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Early Warning SLA
                </button>

                <button
                  onClick={() => setActiveTab('sla-risk')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'sla-risk' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  Dynamic SLA Risk Meter
                </button>

                <button
                  onClick={() => setActiveTab('officer-profile')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'officer-profile' || activeTab === 'my-profile' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <User className="w-4 h-4 text-amber-400" />
                  Officer Profile
                </button>
              </>
            )}

            {currentUser && currentUser.role === 'supervisor' && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'dashboard' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  Zonal Multi-Ward Oversight
                </button>

                <button
                  onClick={() => setActiveTab('early-warning')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'early-warning' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Early Warning SLA
                </button>

                <button
                  onClick={() => setActiveTab('sla-risk')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'sla-risk' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  Dynamic SLA Risk Meter
                </button>

                <button
                  onClick={() => setActiveTab('department-health')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'department-health' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Activity className="w-4 h-4 text-amber-400" />
                  Department Health Score
                </button>

                <button
                  onClick={() => setActiveTab('officer-efficiency')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'officer-efficiency' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  Officer Efficiency Score
                </button>

                <button
                  onClick={() => setActiveTab('supervisor-profile')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'supervisor-profile' || activeTab === 'my-profile' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <User className="w-4 h-4 text-amber-400" />
                  Supervisor Profile
                </button>

                <button
                  onClick={() => setActiveTab('track')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'track' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  Lookup Complaint
                </button>
              </>
            )}

            {currentUser && currentUser.role === 'commissioner' && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'dashboard' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  Executive Command Center
                </button>

                <button
                  onClick={() => setActiveTab('department-performance')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'department-performance' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  <Building2 className="w-4 h-4 text-amber-400" />
                  Department Performance
                </button>

                <button
                  onClick={() => setActiveTab('department-health')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'department-health' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Activity className="w-4 h-4 text-amber-400" />
                  Department Health Score
                </button>

                <button
                  onClick={() => setActiveTab('officer-efficiency')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'officer-efficiency' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  Officer Efficiency Score
                </button>

                <button
                  onClick={() => setActiveTab('early-warning')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'early-warning' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Early Warning SLA Engine
                </button>

                <button
                  onClick={() => setActiveTab('sla-risk')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'sla-risk' ? 'bg-amber-500 text-slate-950 font-bold border-t-2 border-slate-900' : 'text-amber-300 hover:bg-blue-900'}`}
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  Dynamic SLA Risk Meter
                </button>

                <button
                  onClick={() => setActiveTab('ai-advisor')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 text-amber-300 hover:bg-blue-900 font-semibold`}
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Gemini Municipal AI Advisor
                </button>

                <button
                  onClick={() => setActiveTab('charter')}
                  className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'charter' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
                >
                  Citizen Charter Master Rules
                </button>
              </>
            )}
            {/* COMMON HELP & FAQ AND SETTINGS BUTTONS */}
            {currentUser && (
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'settings' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
              >
                <Sliders className="w-4 h-4 text-amber-400" />
                Settings
              </button>
            )}
            {(!currentUser || (currentUser.role !== 'officer' && currentUser.role !== 'supervisor')) && (
              <button
                onClick={() => setActiveTab('faq')}
                className={`px-3 py-2 rounded-t-md transition-colors flex items-center gap-1.5 ${activeTab === 'faq' ? 'bg-white text-blue-950 font-bold border-t-2 border-amber-500' : 'text-slate-200 hover:bg-blue-900'}`}
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                Help & FAQ
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
