import React, { useState } from 'react';
import {
  FileText,
  BarChart3,
  PieChart,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  AlertCircle,
  Filter,
  Download,
  Printer,
  Calendar,
  Sparkles,
  RefreshCw,
  Layers,
  Award,
  Building2,
  Users,
  FileSpreadsheet,
  ChevronDown,
  ChevronUp,
  Star,
  Eye,
  Settings,
  Send,
  Inbox,
  Zap,
  Bot
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

// --- MOCK ANALYTICS DATA FOR RECHARTS ---
const MONTHLY_TREND_DATA = [
  { month: 'Jan 2026', received: 1850, resolved: 1720, slaCompliant: 92.9 },
  { month: 'Feb 2026', received: 1920, resolved: 1810, slaCompliant: 94.2 },
  { month: 'Mar 2026', received: 2100, resolved: 1980, slaCompliant: 94.3 },
  { month: 'Apr 2026', received: 2050, resolved: 1940, slaCompliant: 94.6 },
  { month: 'May 2026', received: 2280, resolved: 2140, slaCompliant: 93.8 },
  { month: 'Jun 2026', received: 2340, resolved: 2210, slaCompliant: 94.4 },
  { month: 'Jul 2026', received: 2352, resolved: 2240, slaCompliant: 95.2 }
];

const DEPT_COMPLAINTS_DATA = [
  { department: 'Sanitation', received: 4820, resolved: 4680, pending: 140 },
  { department: 'Water Supply', received: 3540, resolved: 3380, pending: 160 },
  { department: 'Electrical', received: 2680, resolved: 2510, pending: 170 },
  { department: 'Engineering', received: 2110, resolved: 1920, pending: 190 },
  { department: 'Town Planning', received: 1240, resolved: 980, pending: 260 },
  { department: 'Revenue', received: 502, resolved: 470, pending: 32 }
];

const CATEGORY_PIE_DATA = [
  { name: 'Sanitation & Health', value: 32, color: '#0B3D91' },
  { name: 'Water Supply & Drains', value: 24, color: '#00897B' },
  { name: 'Electrical & Lighting', value: 18, color: '#D97706' },
  { name: 'Roads & Works', value: 14, color: '#4F46E5' },
  { name: 'Town Planning & Permits', value: 12, color: '#DC2626' }
];

const SLA_COMPLIANCE_TREND = [
  { month: 'Jan', target: 90, actual: 92.9 },
  { month: 'Feb', target: 90, actual: 94.2 },
  { month: 'Mar', target: 90, actual: 94.3 },
  { month: 'Apr', target: 90, actual: 94.6 },
  { month: 'May', target: 90, actual: 93.8 },
  { month: 'Jun', target: 90, actual: 94.4 },
  { month: 'Jul', target: 90, actual: 95.2 }
];

const RESOLUTION_TIME_DATA = [
  { dept: 'Sanitation', mandatedSla: 24, actualAvg: 12.4 },
  { dept: 'Water Supply', mandatedSla: 24, actualAvg: 16.2 },
  { dept: 'Electrical', mandatedSla: 24, actualAvg: 18.5 },
  { dept: 'Engineering', mandatedSla: 48, actualAvg: 26.8 },
  { dept: 'Town Planning', mandatedSla: 48, actualAvg: 68.4 },
  { dept: 'Revenue', mandatedSla: 48, actualAvg: 22.1 }
];

const CITIZEN_SATISFACTION_TREND = [
  { month: 'Jan', rating: 4.45 },
  { month: 'Feb', rating: 4.52 },
  { month: 'Mar', rating: 4.61 },
  { month: 'Apr', rating: 4.68 },
  { month: 'May', rating: 4.72 },
  { month: 'Jun', rating: 4.79 },
  { month: 'Jul', rating: 4.82 }
];

// --- DEPARTMENT TABLE DATA ---
interface DepartmentRow {
  id: string;
  department: string;
  hodName: string;
  totalComplaints: number;
  resolved: number;
  pending: number;
  avgResolutionHours: number;
  slaCompliancePct: number;
  satisfactionRating: number;
  status: 'Excellent' | 'Good' | 'Needs Attention' | 'Critical';
}

const DEPARTMENT_TABLE_DATA: DepartmentRow[] = [
  {
    id: 'DEPT-1',
    department: 'Sanitation & Public Health',
    hodName: 'Dr. A. Srinivas, MHO',
    totalComplaints: 4820,
    resolved: 4680,
    pending: 140,
    avgResolutionHours: 12.4,
    slaCompliancePct: 97.1,
    satisfactionRating: 4.88,
    status: 'Excellent'
  },
  {
    id: 'DEPT-2',
    department: 'Water Supply & Works',
    hodName: 'Er. K. Venkat Rao, SE',
    totalComplaints: 3540,
    resolved: 3380,
    pending: 160,
    avgResolutionHours: 16.2,
    slaCompliancePct: 95.5,
    satisfactionRating: 4.82,
    status: 'Good'
  },
  {
    id: 'DEPT-3',
    department: 'Electrical & Streetlighting',
    hodName: 'Er. R. Prasad, EE',
    totalComplaints: 2680,
    resolved: 2510,
    pending: 170,
    avgResolutionHours: 18.5,
    slaCompliancePct: 93.6,
    satisfactionRating: 4.75,
    status: 'Good'
  },
  {
    id: 'DEPT-4',
    department: 'Engineering & Roads',
    hodName: 'Er. M. Appala Naidu, CE',
    totalComplaints: 2110,
    resolved: 1920,
    pending: 190,
    avgResolutionHours: 26.8,
    slaCompliancePct: 91.0,
    satisfactionRating: 4.60,
    status: 'Needs Attention'
  },
  {
    id: 'DEPT-5',
    department: 'Town Planning & Building',
    hodName: 'Sri G. Ramakrishna, CCP',
    totalComplaints: 1240,
    resolved: 980,
    pending: 260,
    avgResolutionHours: 68.4,
    slaCompliancePct: 79.0,
    satisfactionRating: 4.12,
    status: 'Critical'
  },
  {
    id: 'DEPT-6',
    department: 'Revenue & Property Tax',
    hodName: 'Sri B. Apparao, JC',
    totalComplaints: 502,
    resolved: 470,
    pending: 32,
    avgResolutionHours: 22.1,
    slaCompliancePct: 93.6,
    satisfactionRating: 4.70,
    status: 'Good'
  }
];

export const ReportsAndAnalytics: React.FC = () => {
  // Filter States
  const [isFilterExpanded, setIsFilterExpanded] = useState<boolean>(true);
  const [selectedDateRange, setSelectedDateRange] = useState<string>('30days');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedComplaintType, setSelectedComplaintType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedExportFormat, setSelectedExportFormat] = useState<string>('pdf');

  // UI Feedback States
  const [actionNotification, setActionNotification] = useState<string | null>(null);
  const [selectedReportModal, setSelectedReportModal] = useState<string | null>(null);
  const [directiveDept, setDirectiveDept] = useState<string | null>(null);
  const [directiveNote, setDirectiveNote] = useState<string>('');

  const triggerNotification = (msg: string) => {
    setActionNotification(msg);
    setTimeout(() => {
      setActionNotification(null);
    }, 4000);
  };

  const handleApplyFilters = () => {
    triggerNotification('Filters applied successfully! Dashboard data updated for selected parameters.');
  };

  const handleResetFilters = () => {
    setSelectedDateRange('30days');
    setSelectedDepartment('all');
    setSelectedCategory('all');
    setSelectedComplaintType('all');
    setSelectedStatus('all');
    setSelectedPriority('all');
    setSelectedZone('all');
    setSelectedExportFormat('pdf');
    triggerNotification('Filters reset to default executive settings.');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendDirective = () => {
    if (!directiveNote.trim()) return;
    triggerNotification(`Official Administrative Directive issued to ${directiveDept}. Logged in Government Audit Registry.`);
    setDirectiveDept(null);
    setDirectiveNote('');
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen py-4 px-2 sm:px-4 space-y-6 text-slate-900 font-sans">
      
      {/* Toast Notification */}
      {actionNotification && (
        <div className="fixed top-20 right-6 z-50 bg-[#0B3D91] text-white px-5 py-3 rounded-lg shadow-xl border border-amber-400 flex items-center gap-3 text-xs sm:text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          <span>{actionNotification}</span>
        </div>
      )}

      {/* ========================================================= */}
      {/* 1. PAGE HEADER & COMMISSIONER PROFILE                     */}
      {/* ========================================================= */}
      <header className="bg-white border-b-4 border-[#0B3D91] border-x border-t border-slate-300 rounded-lg p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Header Branding */}
          <div className="flex items-start gap-4">
            {/* AP Govt Emblem Icon Placeholder */}
            <div className="w-16 h-16 bg-[#0B3D91] text-white rounded-lg flex flex-col items-center justify-center p-2 shadow-sm border border-amber-400 shrink-0 text-center">
              <span className="text-[10px] font-black uppercase tracking-tighter text-amber-300">AP GOVT</span>
              <Building2 className="w-6 h-6 text-white my-0.5" />
              <span className="text-[8px] font-bold text-slate-200 uppercase">GVMC</span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0B3D91] uppercase tracking-wider">
                <span>Government of Andhra Pradesh</span>
                <span className="text-slate-300">•</span>
                <span>Greater Visakhapatnam Municipal Corporation</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight mt-0.5">
                Citizen Charter Monitoring System (CCMS)
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-base sm:text-lg font-bold text-slate-800">
                  Reports & Analytics
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-xs sm:text-sm text-slate-600 font-medium">
                  Executive Monitoring Dashboard for Commissioner
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-300 uppercase tracking-wider">
                  Live AP State Data Center Feeds
                </span>
              </div>
            </div>
          </div>

          {/* Top-Right Commissioner Profile Badge */}
          <div className="bg-[#0B3D91] text-white p-3.5 rounded-lg border border-slate-700 shadow-sm flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-full bg-amber-400 text-[#0B3D91] font-black text-lg flex items-center justify-center border-2 border-white shadow-xs">
              IAS
            </div>
            <div className="text-xs">
              <div className="text-amber-300 font-bold uppercase tracking-wider text-[10px]">
                Authorized Executive Role
              </div>
              <div className="font-extrabold text-sm text-white">
                Sri P. Koteswara Rao, IAS
              </div>
              <div className="text-slate-200 font-medium text-[11px]">
                Municipal Commissioner & Special Officer, GVMC
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-300 mt-0.5 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>RBAC Authorized • Level 1 Administrative Access</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* ========================================================= */}
      {/* QUICK ACTIONS BAR                                         */}
      {/* ========================================================= */}
      <section aria-label="Executive Quick Actions" className="bg-white border border-slate-300 rounded-lg p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
          <Settings className="w-4 h-4 text-[#0B3D91]" />
          <span>Executive Actions:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => triggerNotification('Generating Comprehensive Executive Report (PDF)...')}
            className="px-3.5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded border border-blue-950 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            Generate Executive Report
          </button>

          <button
            onClick={() => triggerNotification('Generating Monthly Performance Briefing for AP State Urban Dept...')}
            className="px-3.5 py-2 bg-[#00897B] hover:bg-teal-800 text-white font-bold text-xs rounded border border-teal-900 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-300" />
            Generate Monthly Report
          </button>

          <button
            onClick={() => triggerNotification('Exporting full analytics dataset in .xlsx and .pdf formats...')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            Export Dashboard
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5 text-[#0B3D91]" />
            Print Report
          </button>

          <button
            onClick={() => triggerNotification('Automated Weekly/Monthly Report Dispatch Scheduled to Commissioner Email.')}
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded border border-amber-600 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Clock className="w-3.5 h-3.5 text-slate-950" />
            Schedule Report
          </button>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. TOP KPI CARDS (SIX CARDS)                             */}
      {/* ========================================================= */}
      <section aria-label="Key Performance Indicators" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        
        {/* KPI 1: Total Complaints */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-[#0B3D91] border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Total Complaints
            </span>
            <div className="p-2 bg-blue-50 text-[#0B3D91] rounded-md border border-blue-200">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91]">
            14,892
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+4.2% MoM Volume</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Across 98 Wards in 6 GVMC Zones
          </p>
        </div>

        {/* KPI 2: Complaints Resolved */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-emerald-700 border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Complaints Resolved
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800">
            13,840
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>92.9% Closure Rate</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Resolved per Citizen Charter SLAs
          </p>
        </div>

        {/* KPI 3: Pending Complaints */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-amber-500 border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Pending Complaints
            </span>
            <div className="p-2 bg-amber-50 text-amber-800 rounded-md border border-amber-200">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-800">
            1,052
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>-12.4% vs last month</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Active in Field Engineer Pipelines
          </p>
        </div>

        {/* KPI 4: SLA Compliance % */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-[#00897B] border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              SLA Compliance %
            </span>
            <div className="p-2 bg-teal-50 text-[#00897B] rounded-md border border-teal-200">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#00897B]">
            94.6%
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+2.1% SLA Target met</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            AP Public Services Act Guarantee
          </p>
        </div>

        {/* KPI 5: Citizen Satisfaction */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-amber-600 border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Citizen Satisfaction
            </span>
            <div className="p-2 bg-amber-50 text-amber-700 rounded-md border border-amber-200">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            4.82<span className="text-sm font-normal text-slate-500"> / 5.0</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+0.15 Points Rating Increase</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Post-Resolution Citizen Rating
          </p>
        </div>

        {/* KPI 6: Departments Under Observation */}
        <div className="bg-white p-4.5 rounded-lg border-l-4 border-red-600 border-y border-r border-slate-300 shadow-xs space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Under Observation
            </span>
            <div className="p-2 bg-red-50 text-red-700 rounded-md border border-red-200">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-red-700">
            3 <span className="text-xs font-semibold text-slate-600">Depts</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-red-700">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Requires Action</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Building Permits, Town Plan, Drains
          </p>
        </div>

      </section>

      {/* ========================================================= */}
      {/* AI COMPLAINT PRIORITIZATION ENGINE ANALYTICS              */}
      {/* ========================================================= */}
      <section aria-label="AI Complaint Prioritization Analytics" className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white rounded-lg p-6 border-2 border-amber-500 shadow-md space-y-5">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-700/80 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-amber-500 text-slate-950 font-bold text-[10px] rounded uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 fill-slate-950" /> Live AI Engine
              </span>
              <span className="text-xs font-mono text-cyan-300">GVMC-CCMS-PRIORITY-v2.4</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight mt-1 flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-400" />
              AI Complaint Prioritization & Multi-Criteria Risk Scoring
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Automated Scoring (0–100) combining Complaint Severity (35%), Location Criticality (20%), Category Weight (15%), Public Impact (10%), Repeat History (10%), and SLA Time Remaining (10%).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => triggerNotification('City-wide complaint priorities recalculated with latest ward & traffic data.')}
              className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded shadow flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Recalculate City Priorities
            </button>
          </div>
        </div>

        {/* Priority Level Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-red-950/60 border border-red-500/40 rounded-lg p-4 space-y-1">
            <div className="text-[11px] font-bold text-red-300 uppercase flex justify-between items-center">
              <span>Critical Priority (Score 81-100)</span>
              <span className="px-1.5 py-0.5 bg-red-600 text-white rounded text-[10px]">🚨 Immediate</span>
            </div>
            <div className="text-3xl font-black text-red-400">184</div>
            <div className="text-[11px] text-red-200">12.4% of active complaints</div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '12.4%' }}></div>
            </div>
          </div>

          <div className="bg-orange-950/60 border border-orange-500/40 rounded-lg p-4 space-y-1">
            <div className="text-[11px] font-bold text-orange-300 uppercase flex justify-between items-center">
              <span>High Priority (Score 61-80)</span>
              <span className="px-1.5 py-0.5 bg-orange-600 text-white rounded text-[10px]">⚠️ High Risk</span>
            </div>
            <div className="text-3xl font-black text-orange-400">412</div>
            <div className="text-[11px] text-orange-200">27.7% of active complaints</div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '27.7%' }}></div>
            </div>
          </div>

          <div className="bg-amber-950/60 border border-amber-500/40 rounded-lg p-4 space-y-1">
            <div className="text-[11px] font-bold text-amber-300 uppercase flex justify-between items-center">
              <span>Medium Priority (Score 41-60)</span>
              <span className="px-1.5 py-0.5 bg-amber-600 text-white rounded text-[10px]">⚡ Moderate</span>
            </div>
            <div className="text-3xl font-black text-amber-400">620</div>
            <div className="text-[11px] text-amber-200">41.7% of active complaints</div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '41.7%' }}></div>
            </div>
          </div>

          <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-lg p-4 space-y-1">
            <div className="text-[11px] font-bold text-emerald-300 uppercase flex justify-between items-center">
              <span>Low Priority (Score 0-40)</span>
              <span className="px-1.5 py-0.5 bg-emerald-600 text-white rounded text-[10px]">✅ Standard</span>
            </div>
            <div className="text-3xl font-black text-emerald-400">273</div>
            <div className="text-[11px] text-emerald-200">18.2% of active complaints</div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '18.2%' }}></div>
            </div>
          </div>
        </div>

        {/* Algorithm Weighting Explanation Bar */}
        <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700 space-y-3 text-xs">
          <div className="font-bold text-slate-200 flex items-center justify-between flex-wrap gap-2">
            <span>GVMC Prioritization Formula Weightage Breakdown</span>
            <span className="text-amber-400 font-mono text-[11px]">Score = Σ (Weight_i × ParameterScore_i)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">35%</div>
              <div className="text-slate-300 font-semibold text-[11px]">Severity</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Safety / Contamination</div>
            </div>

            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">20%</div>
              <div className="text-slate-300 font-semibold text-[11px]">Location</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Hospitals / High Density</div>
            </div>

            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">15%</div>
              <div className="text-slate-300 font-semibold text-[11px]">Category</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Water / Health / Drains</div>
            </div>

            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">10%</div>
              <div className="text-slate-300 font-semibold text-[11px]">Public Impact</div>
              <div className="text-[10px] text-slate-400 mt-0.5">&gt;1,000 Citizens Affected</div>
            </div>

            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">10%</div>
              <div className="text-slate-300 font-semibold text-[11px]">Repeat History</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Pothole / Leak Frequency</div>
            </div>

            <div className="bg-slate-800/80 p-2.5 rounded border border-slate-700">
              <div className="text-amber-400 font-extrabold text-sm">10%</div>
              <div className="text-slate-300 font-semibold text-[11px]">SLA Urgency</div>
              <div className="text-[10px] text-slate-400 mt-0.5">&lt;4 Hours Remaining</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. COLLAPSIBLE FILTER PANEL                               */}
      {/* ========================================================= */}
      <section aria-label="Executive Dashboard Filters" className="bg-white border border-slate-300 rounded-lg shadow-xs overflow-hidden">
        <div
          onClick={() => setIsFilterExpanded(!isFilterExpanded)}
          className="bg-slate-100 hover:bg-slate-200 px-5 py-3.5 flex items-center justify-between cursor-pointer transition-colors border-b border-slate-200 select-none"
        >
          <div className="flex items-center gap-2.5">
            <Filter className="w-4 h-4 text-[#0B3D91]" />
            <h2 className="text-sm font-extrabold text-[#0B3D91] uppercase tracking-wider">
              Executive Dashboard Filter Panel
            </h2>
            <span className="text-xs text-slate-500 font-normal">
              (Filter complaints by Date, Department, Category, Status, Ward/Zone, Priority)
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#0B3D91]">
            <span>{isFilterExpanded ? 'Collapse Filters' : 'Expand Filters'}</span>
            {isFilterExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>

        {isFilterExpanded && (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 text-xs">
              
              {/* Date Range */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Date Range
                </label>
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days (Current Month)</option>
                  <option value="quarter">Current Quarter (Q2 FY 2025-26)</option>
                  <option value="fy">Full Financial Year 2025-26</option>
                  <option value="custom">Custom Date Range</option>
                </select>
              </div>

              {/* Department */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Department
                </label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All GVMC Departments</option>
                  <option value="sanitation">Sanitation & Public Health</option>
                  <option value="water">Water Supply & Works</option>
                  <option value="engineering">Engineering & Roads</option>
                  <option value="town_planning">Town Planning & Building</option>
                  <option value="electrical">Electrical & Streetlighting</option>
                  <option value="revenue">Revenue & Property Tax</option>
                </select>
              </div>

              {/* Service Category */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Service Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All Service Categories</option>
                  <option value="water_leaks">Pipeline Leaks & Contamination</option>
                  <option value="garbage">Garbage Collection & Beat Routes</option>
                  <option value="road_potholes">Road Repair & Potholes</option>
                  <option value="streetlights">Streetlight LED Failures</option>
                  <option value="building_approvals">Building Occupancy Permits</option>
                  <option value="tax_assessment">Property Tax Mutation</option>
                </select>
              </div>

              {/* Complaint Type */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Complaint Type
                </label>
                <select
                  value={selectedComplaintType}
                  onChange={(e) => setSelectedComplaintType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All Complaint Types</option>
                  <option value="public">Public Direct Citizen Grievance</option>
                  <option value="vip">VIP / Minister Office Reference</option>
                  <option value="media">Media & Press Mention</option>
                  <option value="spandana">AP Spandana Portal Sync</option>
                </select>
              </div>

              {/* Complaint Status */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Complaint Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending Field Assignment</option>
                  <option value="in_progress">In Progress (Field Engineer)</option>
                  <option value="resolved">Resolved & Closed</option>
                  <option value="escalated">Escalated to Zonal Commissioner</option>
                  <option value="sla_breached">SLA Timeline Breached</option>
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Priority Level
                </label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All Priorities</option>
                  <option value="emergency">Emergency / Critical Alert</option>
                  <option value="high">High Priority</option>
                  <option value="normal">Normal SLA Timeline</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>

              {/* Ward / Zone */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Ward / Zone
                </label>
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="all">All 6 Zones (98 Wards)</option>
                  <option value="zone1">Zone I - Madhurawada (Wards 1-15)</option>
                  <option value="zone2">Zone II - Asilmetta (Wards 16-32)</option>
                  <option value="zone3">Zone III - Gajuwaka (Wards 33-50)</option>
                  <option value="zone4">Zone IV - Anakapalle (Wards 51-68)</option>
                  <option value="zone5">Zone V - Bheemunipatnam (Wards 69-82)</option>
                  <option value="zone6">Zone VI - Pendurthi (Wards 83-98)</option>
                </select>
              </div>

              {/* Export Format */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Export Format
                </label>
                <select
                  value={selectedExportFormat}
                  onChange={(e) => setSelectedExportFormat(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                >
                  <option value="pdf">Official PDF Document (.pdf)</option>
                  <option value="xlsx">Excel Spreadsheet (.xlsx)</option>
                  <option value="csv">Raw Data File (.csv)</option>
                  <option value="gazette">Government Gazette Brief (.pdf)</option>
                </select>
              </div>

            </div>

            {/* Filter Buttons */}
            <div className="flex justify-end items-center gap-3 pt-2 border-t border-slate-200">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded border border-slate-300 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                onClick={handleApplyFilters}
                className="px-6 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded border border-blue-950 flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* 4. AI INSIGHTS PANEL                                      */}
      {/* ========================================================= */}
      <section aria-label="AI Governance Insights" className="bg-white border-2 border-[#0B3D91] rounded-lg p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#0B3D91] text-white p-2 rounded-md">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B3D91]">
                  AI Executive Insights & Decision Support
                </h2>
                <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-600" /> AI-ASSISTED
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Automated statistical anomaly detection & administrative recommendation model
              </p>
            </div>
          </div>

          <button
            onClick={() => triggerNotification('Refreshing AI Anomaly Analysis with current telemetry data...')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded border border-slate-300 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#0B3D91]" />
            Refresh Telemetry Analysis
          </button>
        </div>

        {/* Bullet Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3.5 rounded border-l-4 border-amber-500 border-y border-r border-slate-200 space-y-1">
            <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Water Supply Volume Surge</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Water Supply complaints increased by <strong>14%</strong> this month in Zone-II due to summer pipeline pressure fluctuations.
            </p>
          </div>

          <div className="bg-slate-50 p-3.5 rounded border-l-4 border-emerald-600 border-y border-r border-slate-200 space-y-1">
            <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Sanitation Beat Optimization</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Sanitation department has improved SLA compliance by <strong>8.4%</strong> following automated beat-route allocation.
            </p>
          </div>

          <div className="bg-slate-50 p-3.5 rounded border-l-4 border-red-600 border-y border-r border-slate-200 space-y-1">
            <div className="text-xs font-bold text-red-800 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-red-600" />
              <span>Building Permits Delay Bottleneck</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Building Permissions show repeated delays (Avg resolution <strong>68.4 hours</strong> vs 48-hour charter mandate).
            </p>
          </div>

          <div className="bg-slate-50 p-3.5 rounded border-l-4 border-[#0B3D91] border-y border-r border-slate-200 space-y-1">
            <div className="text-xs font-bold text-[#0B3D91] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#0B3D91]" />
              <span>Electrical Zone-III Recurring Faults</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Electrical services show recurring complaints in Zone-III regarding transformer trip overloads.
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-slate-100 p-2.5 rounded text-[11px] text-slate-600 font-medium italic border border-slate-200 text-center">
          "AI-generated insights are advisory only and do not constitute official Government decisions."
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. EXECUTIVE ALERTS PANEL                                 */}
      {/* ========================================================= */}
      <section aria-label="Executive Critical Alerts" className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-wider">
            Executive Administrative Alerts & SLA Violations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Alert 1 */}
          <div className="bg-red-50 border-l-4 border-red-600 border-y border-r border-red-200 p-4 rounded-r-lg space-y-2">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-xs font-extrabold text-red-900 uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>Repeated SLA Violation</span>
              </div>
              <span className="bg-red-200 text-red-900 text-[10px] font-bold px-2 py-0.5 rounded border border-red-300">
                CRITICAL
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Building Permissions Department SLA Breaches
            </h3>
            <p className="text-xs text-slate-700">
              28 approval files exceeded the 48-hour AP Citizen Charter guarantee in Zone-III Gajuwaka over the past 7 days.
            </p>
            <div className="pt-1 flex justify-between items-center text-[11px]">
              <span className="text-slate-500 font-medium">HOD: Sri G. Ramakrishna, CCP</span>
              <button
                onClick={() => {
                  setDirectiveDept('Town Planning & Building');
                  triggerNotification('Opening Directive Console for Town Planning & Building...');
                }}
                className="text-red-800 hover:text-red-950 font-bold underline cursor-pointer"
              >
                Issue Show-Cause Notice
              </button>
            </div>
          </div>

          {/* Alert 2 */}
          <div className="bg-red-50 border-l-4 border-red-600 border-y border-r border-red-200 p-4 rounded-r-lg space-y-2">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-xs font-extrabold text-red-900 uppercase tracking-wide">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span>Critical Infrastructure Unresolved</span>
              </div>
              <span className="bg-red-200 text-red-900 text-[10px] font-bold px-2 py-0.5 rounded border border-red-300">
                CRITICAL
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Major Water Main Pipeline Burst - Ward 42 (Asilmetta)
            </h3>
            <p className="text-xs text-slate-700">
              Unresolved for over 36 hours. Over 1,200 households affected by supply disruption.
            </p>
            <div className="pt-1 flex justify-between items-center text-[11px]">
              <span className="text-slate-500 font-medium">HOD: Er. K. Venkat Rao, SE Water</span>
              <button
                onClick={() => {
                  setDirectiveDept('Water Supply & Works');
                  triggerNotification('Opening Emergency Directive Console for Water Supply...');
                }}
                className="text-red-800 hover:text-red-950 font-bold underline cursor-pointer"
              >
                Deploy Rapid Repair Team
              </button>
            </div>
          </div>

          {/* Alert 3 */}
          <div className="bg-amber-50 border-l-4 border-amber-500 border-y border-r border-amber-200 p-4 rounded-r-lg space-y-2">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wide">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Intervention Required</span>
              </div>
              <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">
                WARNING
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Town Planning Wing Backlog Accumulation
            </h3>
            <p className="text-xs text-slate-700">
              Pending file count escalated by 22% over past 14 days. Reached Level-3 intervention threshold.
            </p>
            <div className="pt-1 flex justify-between items-center text-[11px]">
              <span className="text-slate-500 font-medium">Zonal Officer: Zone III ZC</span>
              <button
                onClick={() => triggerNotification('Reassigning additional engineering staff to Town Planning Wing.')}
                className="text-amber-900 hover:text-amber-950 font-bold underline cursor-pointer"
              >
                Reallocate Staff Resources
              </button>
            </div>
          </div>

          {/* Alert 4 */}
          <div className="bg-amber-50 border-l-4 border-amber-500 border-y border-r border-amber-200 p-4 rounded-r-lg space-y-2">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>Citizen Charter Violation Notice</span>
              </div>
              <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">
                WARNING
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Birth & Death Certificate Delays - Zone V (Bheemunipatnam)
            </h3>
            <p className="text-xs text-slate-700">
              14 applications pending beyond statutory 7-day guarantee period under AP Services Act.
            </p>
            <div className="pt-1 flex justify-between items-center text-[11px]">
              <span className="text-slate-500 font-medium">HOD: Revenue & Health Officer</span>
              <button
                onClick={() => triggerNotification('Auto-approval directive sent for verified birth/death records.')}
                className="text-amber-900 hover:text-amber-950 font-bold underline cursor-pointer"
              >
                Fast-Track Clearance
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Directives Modal / Form */}
      {directiveDept && (
        <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border-2 border-[#0B3D91] shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-base text-[#0B3D91] flex items-center gap-2">
                <Send className="w-5 h-5 text-amber-500" />
                Issue Official Commissioner Directive
              </h3>
              <button
                onClick={() => setDirectiveDept(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-500 font-medium">Target Department:</span>
                <div className="font-bold text-slate-900 text-sm">{directiveDept}</div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Administrative Directive Note & Show-Cause Order:
                </label>
                <textarea
                  rows={4}
                  value={directiveNote}
                  onChange={(e) => setDirectiveNote(e.target.value)}
                  placeholder="Enter official instructions, SLA deadline mandate, or show-cause notice..."
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-800 font-medium focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDirectiveDept(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded border border-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSendDirective}
                className="px-5 py-2 bg-[#0B3D91] text-white font-bold text-xs rounded border border-blue-950 flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-400" />
                Issue Official Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. ANALYTICS SECTION (SIX CHARTS)                         */}
      {/* ========================================================= */}
      <section aria-label="Analytical Visualizations" className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-300 pb-2">
          <h2 className="text-lg font-extrabold text-[#0B3D91] uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#00897B]" />
            Executive Visual Analytics (CCMS Trends)
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Real-time charts powered by GVMC SLA telemetry engine
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Chart 1: Monthly Complaint Trend (Line Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#0B3D91]" />
                1. Monthly Complaint Volume Trend (Jan - Jul 2026)
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Line Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Comparison of total received public grievances vs successfully closed complaints per month.
            </p>
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MONTHLY_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="received" name="Received Complaints" stroke="#0B3D91" strokeWidth={3} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="resolved" name="Resolved Complaints" stroke="#047857" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Department-wise Complaints (Bar Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#00897B]" />
                2. Department-wise Complaint Breakdown
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Bar Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Distribution of resolved versus pending complaints across core GVMC departments.
            </p>
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPT_COMPLAINTS_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="department" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="resolved" name="Resolved" fill="#00897B" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pending" name="Pending" fill="#D97706" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Complaint Category Distribution (Pie Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <PieChart className="w-4 h-4 text-amber-600" />
                3. Complaint Category Share (% Share)
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Pie Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Proportionate volume of public grievances categorized by functional service domains.
            </p>
            <div className="w-full h-72 pt-2 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={CATEGORY_PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    labelLine={false}
                  >
                    {CATEGORY_PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: SLA Compliance Trend (Area Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                4. SLA Compliance Performance Trend (%)
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Area Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Percentage of complaints resolved strictly within statutory AP Citizen Charter timelines.
            </p>
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SLA_COMPLIANCE_TREND} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[85, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="actual" name="Actual SLA Compliance %" stroke="#047857" fill="#d1fae5" strokeWidth={3} />
                  <Line type="monotone" dataKey="target" name="Mandated Target (90%)" stroke="#dc2626" strokeDasharray="5 5" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 5: Resolution Time Comparison (Bar Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-700" />
                5. Resolution Time Comparison (Mandated vs Actual Hours)
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Bar Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Comparing mandated Citizen Charter SLA hours against actual average resolution speed.
            </p>
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RESOLUTION_TIME_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="dept" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="mandatedSla" name="Mandated SLA (Hours)" fill="#0B3D91" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="actualAvg" name="Actual Avg Speed (Hours)" fill="#D97706" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 6: Citizen Satisfaction Trend (Line Chart) */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                6. Citizen Satisfaction Rating Trend (Out of 5.0)
              </h3>
              <span className="text-[11px] text-slate-500 font-semibold">Line Chart</span>
            </div>
            <p className="text-xs text-slate-600">
              Public feedback rating index recorded after grievance resolution verification.
            </p>
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CITIZEN_SATISFACTION_TREND} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[4.0, 5.0]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '6px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="rating" name="Satisfaction Score" stroke="#D97706" strokeWidth={3} dot={{ r: 5, fill: '#D97706' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. DEPARTMENT PERFORMANCE TABLE                           */}
      {/* ========================================================= */}
      <section aria-label="Department Performance Table" className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#0B3D91]" />
              Department Performance Matrix & HOD Accountability
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Comprehensive operational scorecard across all 6 main municipal departments under AP Citizen Charter guarantee
            </p>
          </div>

          <button
            onClick={() => triggerNotification('Exporting full department performance spreadsheet (.xlsx)...')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded border border-slate-300 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
            Export Matrix (.xlsx)
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0B3D91] text-white font-bold uppercase tracking-wider text-[11px]">
                <th className="p-3 border border-blue-900">Department & HOD</th>
                <th className="p-3 border border-blue-900 text-center">Total Complaints</th>
                <th className="p-3 border border-blue-900 text-center">Resolved</th>
                <th className="p-3 border border-blue-900 text-center">Pending</th>
                <th className="p-3 border border-blue-900 text-center">Avg Speed</th>
                <th className="p-3 border border-blue-900 text-center">SLA Compliance</th>
                <th className="p-3 border border-blue-900 text-center">Satisfaction</th>
                <th className="p-3 border border-blue-900 text-center">Current Status</th>
                <th className="p-3 border border-blue-900 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              {DEPARTMENT_TABLE_DATA.map((row) => {
                let badgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300';
                if (row.status === 'Good') badgeClass = 'bg-teal-100 text-teal-900 border-teal-300';
                if (row.status === 'Needs Attention') badgeClass = 'bg-amber-100 text-amber-900 border-amber-300';
                if (row.status === 'Critical') badgeClass = 'bg-red-100 text-red-900 border-red-300';

                return (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 border border-slate-200">
                      <div className="font-extrabold text-slate-900 text-xs">{row.department}</div>
                      <div className="text-[11px] text-slate-500 font-normal">{row.hodName}</div>
                    </td>
                    <td className="p-3 border border-slate-200 text-center font-bold">
                      {row.totalComplaints.toLocaleString()}
                    </td>
                    <td className="p-3 border border-slate-200 text-center font-bold text-emerald-700">
                      {row.resolved.toLocaleString()}
                    </td>
                    <td className="p-3 border border-slate-200 text-center font-bold text-amber-700">
                      {row.pending.toLocaleString()}
                    </td>
                    <td className="p-3 border border-slate-200 text-center font-semibold">
                      {row.avgResolutionHours} hrs
                    </td>
                    <td className="p-3 border border-slate-200 text-center">
                      <span className={`font-bold ${row.slaCompliancePct >= 90 ? 'text-emerald-700' : 'text-red-700'}`}>
                        {row.slaCompliancePct}%
                      </span>
                    </td>
                    <td className="p-3 border border-slate-200 text-center font-bold">
                      <span className="flex items-center justify-center gap-1 text-amber-600">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        {row.satisfactionRating}
                      </span>
                    </td>
                    <td className="p-3 border border-slate-200 text-center">
                      <span className={`px-2.5 py-1 rounded text-[10px] font-extrabold border uppercase tracking-wider ${badgeClass}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 border border-slate-200 text-center space-x-1">
                      <button
                        onClick={() => triggerNotification(`Viewing detailed SLA audit for ${row.department}...`)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold rounded border border-slate-300 cursor-pointer"
                        title="Audit Department SLA"
                      >
                        Audit
                      </button>
                      <button
                        onClick={() => {
                          setDirectiveDept(row.department);
                          setDirectiveNote(`Administrative review note for ${row.department}: Please resolve all pending SLA breached files immediately.`);
                        }}
                        className="px-2 py-1 bg-[#0B3D91] hover:bg-blue-900 text-white text-[10px] font-bold rounded cursor-pointer"
                        title="Issue Official Directive"
                      >
                        Directive
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. REPORTS SECTION                                        */}
      {/* ========================================================= */}
      <section aria-label="Official Reports Directory" className="bg-white border border-slate-300 rounded-lg p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0B3D91]" />
              Official Government Executive Reports & Publications
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Download certified PDF/Excel analytical documents for official state records & legislative reporting
            </p>
          </div>
          <span className="text-xs font-bold text-[#0B3D91] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded border border-blue-200">
            6 Standard Reports Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Report 1 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Monthly Statutory Document</span>
                <span className="text-emerald-700">Updated Today</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                Citizen Charter Compliance Report
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Comprehensive evaluation of 98 Wards under AP Right to Public Services Act guarantee timelines.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 4.8 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('Citizen Charter Compliance Report')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Citizen Charter Compliance Report (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Citizen Charter Compliance Report (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

          {/* Report 2 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Department Scorecard</span>
                <span className="text-emerald-700">Updated Yesterday</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                Department Performance Report
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Comparative throughput, resolution velocity, and HOD accountability matrices for all 6 wings.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 3.2 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('Department Performance Report')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Department Performance Report (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Department Performance Report (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

          {/* Report 3 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Monthly Statistical Digest</span>
                <span className="text-emerald-700">July 2026 Edition</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                Monthly Complaint Report
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Detailed digest of grievances received, field actions taken, and closing audits for July 2026.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 6.1 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('Monthly Complaint Report')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Monthly Complaint Report (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Monthly Complaint Report (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

          {/* Report 4 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Escalation Audit</span>
                <span className="text-red-700">Action Required</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                SLA Violation & Escalation Report
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Root cause analysis of breached timelines, zonal escalation logs, and delayed work orders.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 2.9 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('SLA Violation Report')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading SLA Violation Report (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading SLA Violation Report (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

          {/* Report 5 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Micro-Level Mapping</span>
                <span className="text-emerald-700">98 Wards Covered</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                Ward-wise Infrastructure Analysis
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Grievance distribution, infrastructure hotspot identification, and ward-level resolution stats.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 8.4 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('Ward-wise Analysis')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Ward-wise Analysis (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Ward-wise Analysis (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

          {/* Report 6 */}
          <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Public Feedback Digest</span>
                <span className="text-amber-700">Rating 4.82/5.0</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0B3D91]">
                Citizen Satisfaction Report
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Demographic feedback analysis, post-resolution ratings, and qualitative public sentiment feedback.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">Size: 2.4 MB • Format: PDF / XLSX</div>
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setSelectedReportModal('Citizen Satisfaction Report')}
                  className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#0B3D91]" /> View
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Citizen Satisfaction Report (PDF)...')}
                  className="flex-1 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> PDF
                </button>
                <button
                  onClick={() => triggerNotification('Downloading Citizen Satisfaction Report (Excel)...')}
                  className="flex-1 py-1.5 bg-[#00897B] hover:bg-teal-800 text-white font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" /> Excel
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Report Preview Modal */}
      {selectedReportModal && (
        <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border-2 border-[#0B3D91] shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Government Document Brief</span>
                <h3 className="font-extrabold text-base text-[#0B3D91]">{selectedReportModal}</h3>
              </div>
              <button
                onClick={() => setSelectedReportModal(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded text-xs space-y-3 leading-relaxed">
              <p className="font-bold text-slate-900">
                Official Summary Brief for Sri P. Koteswara Rao, IAS (Municipal Commissioner, GVMC):
              </p>
              <p>
                This document contains verified administrative telemetry compiled by the Greater Visakhapatnam Municipal Corporation (GVMC) under the AP Right to Public Services Act (Citizen Charter Guarantee).
              </p>
              <div className="bg-white p-3 rounded border border-slate-300 space-y-1 font-mono text-[11px]">
                <div>• Total Document Records Analyzed: 14,892 Grievance Files</div>
                <div>• Time Window: July 1, 2026 – July 31, 2026</div>
                <div>• SLA Guarantee Threshold: 94.6% Compliant</div>
                <div>• Authority: Commissioner Command Center (CCMS Engine)</div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[11px] text-slate-500 font-medium">Digital Signature ID: AP-GVMC-2026-CCMS-SEC-9912</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedReportModal(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded border border-slate-300 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    triggerNotification(`Downloading certified copy of ${selectedReportModal}...`);
                    setSelectedReportModal(null);
                  }}
                  className="px-5 py-2 bg-[#0B3D91] text-white font-bold text-xs rounded border border-blue-950 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" /> Download Official PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Government Footer Disclaimer */}
      <footer className="text-center text-xs text-slate-500 pt-4 pb-2 border-t border-slate-300">
        <p className="font-semibold text-slate-700">
          Government of Andhra Pradesh • Greater Visakhapatnam Municipal Corporation (GVMC)
        </p>
        <p className="text-[11px] mt-0.5">
          Citizen Charter Monitoring System (CCMS) — Authorized Commissioner Executive Console. Powered by AP State Urban Data Infrastructure.
        </p>
      </footer>

    </div>
  );
};
export default ReportsAndAnalytics;
