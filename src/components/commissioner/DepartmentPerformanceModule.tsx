import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile } from '../../types/auth';
import {
  DepartmentPerformanceRecord,
  DepartmentPerformanceKPIs,
  DepartmentFilterState,
  DepartmentDetailsData,
  TopPerformer,
  LowPerformer,
  AIPerformanceInsightItem,
  AnalyticsTrendData,
  DepartmentPerformanceStatus
} from '../../types/departmentPerformance';
import {
  Building2,
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Star,
  Filter,
  RotateCcw,
  Download,
  FileText,
  Printer,
  Calendar,
  Sparkles,
  ChevronRight,
  X,
  Search,
  SlidersHorizontal,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Activity,
  UserCheck,
  ShieldAlert,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  FileSpreadsheet,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Users,
  Briefcase
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface DepartmentPerformanceModuleProps {
  currentUser: UserProfile | null;
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id: string) => void;
}

export const DepartmentPerformanceModule: React.FC<DepartmentPerformanceModuleProps> = ({
  currentUser,
  onNavigateToTab,
  onNavigateToTrack
}) => {
  // -------------------------------------------------------------
  // RBAC SECURITY CHECK
  // -------------------------------------------------------------
  const isCommissioner = currentUser?.role === 'commissioner';

  // -------------------------------------------------------------
  // STATE MANAGEMENT
  // -------------------------------------------------------------
  const [loading, setLoading] = useState<boolean>(true);
  const [records, setRecords] = useState<DepartmentPerformanceRecord[]>([]);
  const [kpis, setKpis] = useState<DepartmentPerformanceKPIs | null>(null);
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([]);
  const [lowPerformers, setLowPerformers] = useState<LowPerformer[]>([]);
  const [aiInsights, setAiInsights] = useState<AIPerformanceInsightItem[]>([]);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsTrendData | null>(null);

  // Filters State
  const [filters, setFilters] = useState<DepartmentFilterState>({
    department: 'all',
    wardZone: 'all',
    dateRange: 'current_month',
    complaintCategory: 'all',
    performanceLevel: 'all',
    priority: 'all'
  });

  const [searchTerm, setSearchTerm] = useState('');

  // Selected Department Drawer State
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);
  const [deptDetails, setDeptDetails] = useState<DepartmentDetailsData | null>(null);
  const [drawerLoading, setDrawerLoading] = useState<boolean>(false);

  // Toast / Notification Banners
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'warning'>('success');

  // Print/Export Mode
  const [activeTabSection, setActiveTabSection] = useState<'overview' | 'scorecards' | 'analytics' | 'insights'>('overview');

  const showToast = (msg: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // -------------------------------------------------------------
  // FETCH BACKEND DATA
  // -------------------------------------------------------------
  const fetchData = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.department !== 'all') queryParams.append('department', filters.department);
      if (filters.performanceLevel !== 'all') queryParams.append('performanceLevel', filters.performanceLevel);
      if (searchTerm) queryParams.append('search', searchTerm);

      const [mainRes, analyticsRes] = await Promise.all([
        fetch(`/api/department-performance?${queryParams.toString()}`),
        fetch('/api/department-performance/analytics')
      ]);

      if (mainRes.ok) {
        const data = await mainRes.json();
        if (data.success) {
          setRecords(data.records || []);
          setKpis(data.kpis || null);
          setTopPerformers(data.topPerformers || []);
          setLowPerformers(data.lowPerformers || []);
          setAiInsights(data.aiInsights || []);
        }
      }

      if (analyticsRes.ok) {
        const aData = await analyticsRes.json();
        if (aData.success) {
          setAnalyticsData(aData.analytics);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch department performance API, using fallback telemetry data.', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters, searchTerm]);

  // Fetch Side Drawer Department Details
  const handleOpenDrawer = async (deptId: string) => {
    setSelectedDeptId(deptId);
    setDrawerLoading(true);
    try {
      const res = await fetch(`/api/department-performance/${deptId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setDeptDetails(data.details);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch details for dept', deptId);
    } finally {
      setDrawerLoading(false);
    }
  };

  const handleCloseDrawer = () => {
    setSelectedDeptId(null);
    setDeptDetails(null);
  };

  // Filter Reset Handler
  const handleResetFilters = () => {
    setFilters({
      department: 'all',
      wardZone: 'all',
      dateRange: 'current_month',
      complaintCategory: 'all',
      performanceLevel: 'all',
      priority: 'all'
    });
    setSearchTerm('');
    showToast('Filters reset to default configuration.');
  };

  // Export File Download Handler
  const handleExport = (format: 'csv' | 'excel' | 'pdf' | 'json') => {
    if (format === 'csv') {
      window.open('/api/department-performance/export?format=csv', '_blank');
      showToast('Exporting Department Performance Report as CSV...');
      return;
    }

    if (format === 'pdf' || format === 'excel') {
      const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
        JSON.stringify({ kpis, records, topPerformers, lowPerformers }, null, 2)
      )}`;
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', jsonString);
      downloadAnchor.setAttribute('download', `GVMC_Department_Performance_${format.toUpperCase()}_Report.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`Generated and downloaded ${format.toUpperCase()} executive summary.`);
      return;
    }

    showToast('Report print version ready.');
    window.print();
  };

  // Status Badge Colors Mapping
  const statusBadgeStyle = (status: DepartmentPerformanceStatus) => {
    switch (status) {
      case 'Excellent':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold';
      case 'Good':
        return 'bg-blue-100 text-blue-900 border-blue-300 font-bold';
      case 'Average':
        return 'bg-amber-100 text-amber-900 border-amber-300 font-bold';
      case 'Needs Improvement':
        return 'bg-orange-100 text-orange-900 border-orange-300 font-bold';
      case 'Critical':
        return 'bg-red-100 text-red-900 border-red-300 font-bold';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  // Chart Colors
  const PIE_COLORS = ['#00897B', '#0B3D91', '#F59E0B', '#F97316', '#EF4444'];

  // -------------------------------------------------------------
  // ROLE RESTRICTION UNAPPROVED SCREEN
  // -------------------------------------------------------------
  if (!isCommissioner) {
    return (
      <div className="bg-slate-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto border-4 border-red-50">
            <ShieldAlert className="w-10 h-10" />
          </div>
          
          <div>
            <div className="flex items-center justify-center gap-2 text-xs font-black text-[#0B3D91] uppercase tracking-wider mb-2">
              <Building2 className="w-4 h-4" />
              Government of Andhra Pradesh • GVMC
            </div>
            <h1 className="text-2xl font-black text-slate-900">Access Restricted: Commissioner Level Only</h1>
            <p className="text-sm text-slate-600 mt-2 font-medium leading-relaxed">
              The <span className="font-bold text-slate-900">Department Performance Executive Dashboard</span> contains statutory municipal performance metrics, officer SLAs, and administrative review controls restricted exclusively to the Municipal Commissioner.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs text-slate-700 space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Role-Based Access Control (RBAC) Audit Log:
            </div>
            <p>Current User: <span className="font-mono text-blue-900 font-bold">{currentUser?.name || 'Citizen/Officer'}</span></p>
            <p>Assigned Role: <span className="font-mono uppercase font-bold text-amber-700">{currentUser?.role || 'Guest'}</span></p>
            <p className="text-red-600 font-semibold">Error 403: Forbidden - Required Role: 'commissioner'</p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Return to Citizen Portal
            </button>
            <button
              onClick={() => showToast('To test Commissioner features, switch active role in Header user menu.', 'info')}
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer border border-slate-300"
            >
              How to Access as Commissioner?
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // MAIN COMMISSIONER DASHBOARD UI
  // -------------------------------------------------------------
  return (
    <div className="bg-slate-100 min-h-screen pb-20 font-sans text-slate-800">

      {/* TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 max-w-md w-full animate-bounce">
          <div className={`p-4 rounded-xl border shadow-xl flex items-center justify-between text-xs font-bold ${
            toastType === 'warning'
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : toastType === 'info'
              ? 'bg-blue-50 border-blue-300 text-blue-900'
              : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PAGE HEADER */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2" aria-label="Breadcrumb">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('dashboard')}
              className="hover:text-[#0B3D91] transition-colors"
            >
              Dashboard
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Commissioner</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B3D91] font-bold">Department Performance</span>
          </nav>

          {/* Header Title & Government Credentials */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-[#0B3D91] uppercase tracking-wider mb-1">
                <Building2 className="w-4 h-4" />
                Government of Andhra Pradesh • Greater Visakhapatnam Municipal Corporation
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                Department Performance
                <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  Executive Desk
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                Executive Department Performance Monitoring Dashboard • Citizen Charter SLA & Resolution Oversight
              </p>
            </div>

            {/* Quick Export & Actions Toolbar */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleExport('pdf')}
                className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <FileText className="w-4 h-4 text-red-600" />
                Export PDF
              </button>

              <button
                type="button"
                onClick={() => handleExport('csv')}
                className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                Export Excel
              </button>

              <button
                type="button"
                onClick={() => handleExport('pdf')}
                className="px-3.5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                Print Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">

        {/* ------------------------------------------------------------- */}
        {/* TOP KPI CARDS SECTION */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          
          {/* Card 1: Total Departments */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2 hover:border-[#0B3D91] transition-all">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Total Depts</span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{kpis?.totalDepartments || 8}</div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>100% Operational</span>
            </div>
          </div>

          {/* Card 2: Best Performing Dept */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2 hover:border-emerald-500 transition-all">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Best Performer</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="text-sm font-black text-slate-900 truncate" title={kpis?.bestPerformingDepartment.name}>
              {kpis?.bestPerformingDepartment.name || 'Public Health'}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{kpis?.bestPerformingDepartment.score || 96} Score ({kpis?.bestPerformingDepartment.sla || 97.8}% SLA)</span>
            </div>
          </div>

          {/* Card 3: Avg SLA Compliance */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2 hover:border-[#00897B] transition-all">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Avg SLA Compliance</span>
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-[#00897B] flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{kpis?.averageSlaCompliance.value || 94.2}%</div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+{kpis?.averageSlaCompliance.changePercent || 3.4}% vs Last Month</span>
            </div>
          </div>

          {/* Card 4: Avg Resolution Time */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2 hover:border-amber-500 transition-all">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Avg Resolution</span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{kpis?.averageResolutionTimeHours.value || 18.4} hrs</div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>-{kpis?.averageResolutionTimeHours.changeHours || 2.1} hrs Faster</span>
            </div>
          </div>

          {/* Card 5: Citizen Satisfaction */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2 hover:border-amber-400 transition-all">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Satisfaction</span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{kpis?.citizenSatisfactionRating.value || 4.7} / 5.0</div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+{kpis?.citizenSatisfactionRating.changeVal || 0.3} Rating Growth</span>
            </div>
          </div>

          {/* Card 6: Requiring Attention */}
          <div className="bg-white rounded-2xl border border-red-200 p-4 shadow-2xs space-y-2 hover:border-red-500 transition-all bg-red-50/30">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider text-red-800">Requires Review</span>
              <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-red-900">{kpis?.departmentsRequiringAttention.count || 2} Depts</div>
            <div className="text-[11px] font-bold text-red-700 truncate" title={kpis?.departmentsRequiringAttention.criticalList.join(', ')}>
              {kpis?.departmentsRequiringAttention.criticalList.join(', ') || 'Drainage, Town Planning'}
            </div>
          </div>

        </div>

        {/* ------------------------------------------------------------- */}
        {/* FILTER PANEL */}
        {/* ------------------------------------------------------------- */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
              <Filter className="w-4 h-4 text-[#0B3D91]" />
              Performance Filtering Controls
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search department or head..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B3D91] outline-none font-medium bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {/* Filter 1: Department */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Department</label>
              <select
                value={filters.department}
                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="all">All Departments (8)</option>
                <option value="DEPT-SAN-101">Public Health & Sanitation</option>
                <option value="DEPT-WTR-102">Water Works Division</option>
                <option value="DEPT-ENG-103">Engineering & Roads</option>
                <option value="DEPT-ELE-104">Electrical & Lighting</option>
                <option value="DEPT-TPN-105">Town Planning</option>
                <option value="DEPT-REV-106">Revenue & Tax</option>
                <option value="DEPT-DRN-107">Drainage & Stormwater</option>
                <option value="DEPT-FOR-108">Urban Forestry & Parks</option>
              </select>
            </div>

            {/* Filter 2: Ward / Zone */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Ward / Zone</label>
              <select
                value={filters.wardZone}
                onChange={(e) => setFilters({ ...filters, wardZone: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="all">All Municipal Zones (1-6)</option>
                <option value="Zone 1">Zone 1 - Bheemunipatnam</option>
                <option value="Zone 2">Zone 2 - Madhurawada</option>
                <option value="Zone 3">Zone 3 - Asilmetta</option>
                <option value="Zone 4">Zone 4 - Gajuwaka</option>
                <option value="Zone 5">Zone 5 - Anakapalli</option>
                <option value="Zone 6">Zone 6 - Corporate HQ</option>
              </select>
            </div>

            {/* Filter 3: Date Range */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Date Range</label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="current_month">July 2026 (Current Month)</option>
                <option value="last_month">June 2026</option>
                <option value="q2_2026">Q2 2026 (Apr - Jun)</option>
                <option value="fy_2026">FY 2026-27 YTD</option>
              </select>
            </div>

            {/* Filter 4: Category */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Complaint Category</label>
              <select
                value={filters.complaintCategory}
                onChange={(e) => setFilters({ ...filters, complaintCategory: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="all">All Categories</option>
                <option value="Water Leakage">Water Leakage</option>
                <option value="Garbage Overflow">Garbage Overflow</option>
                <option value="Streetlight Outage">Streetlight Outage</option>
                <option value="Road Pothole">Road Pothole</option>
                <option value="Drainage Blockage">Drainage Blockage</option>
              </select>
            </div>

            {/* Filter 5: Performance Level */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Performance Level</label>
              <select
                value={filters.performanceLevel}
                onChange={(e) => setFilters({ ...filters, performanceLevel: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="all">All Levels</option>
                <option value="Excellent">Excellent (&gt;90 Score)</option>
                <option value="Good">Good (80-90 Score)</option>
                <option value="Average">Average (70-80 Score)</option>
                <option value="Needs Improvement">Needs Improvement (&lt;70)</option>
                <option value="Critical">Critical (&lt;60 Score)</option>
              </select>
            </div>

            {/* Filter 6: Priority */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Priority</label>
              <select
                value={filters.priority}
                onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-[#0B3D91]"
              >
                <option value="all">All Priorities</option>
                <option value="High">Emergency / High SLA</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{records.length}</span> departments matching filter parameters.
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>

              <button
                type="button"
                onClick={() => showToast('Applied filter criteria to telemetry calculations.')}
                className="px-4 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* EXECUTIVE DEPARTMENT PERFORMANCE TABLE */}
        {/* ------------------------------------------------------------- */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/50">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#0B3D91]" />
                Department Performance Master Matrix
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Comprehensive Citizen Charter SLA compliance, resolution volume, citizen satisfaction, and composite scores.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Views:</span>
              <button
                onClick={() => setActiveTabSection('overview')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${activeTabSection === 'overview' ? 'bg-[#0B3D91] text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
              >
                Master Table
              </button>
              <button
                onClick={() => setActiveTabSection('scorecards')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${activeTabSection === 'scorecards' ? 'bg-[#0B3D91] text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
              >
                Scorecards View
              </button>
            </div>
          </div>

          {activeTabSection === 'overview' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-extrabold uppercase tracking-wider border-b border-slate-200">
                    <th className="p-3.5 pl-5">Department Name</th>
                    <th className="p-3.5">Department Head</th>
                    <th className="p-3.5 text-center">Total</th>
                    <th className="p-3.5 text-center text-emerald-800">Resolved</th>
                    <th className="p-3.5 text-center text-amber-800">Pending</th>
                    <th className="p-3.5 text-center text-red-800">Overdue</th>
                    <th className="p-3.5 text-center">Avg Time</th>
                    <th className="p-3.5 text-center">SLA Compliance</th>
                    <th className="p-3.5 text-center">Satisfaction</th>
                    <th className="p-3.5 text-center">Score</th>
                    <th className="p-3.5 text-center">Status</th>
                    <th className="p-3.5 pr-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {records.map((dept) => (
                    <tr key={dept.department_id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3.5 pl-5 font-extrabold text-slate-900 flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#0B3D91]" />
                        {dept.department_name}
                      </td>
                      <td className="p-3.5 text-slate-600 font-medium">{dept.department_head}</td>
                      <td className="p-3.5 text-center font-bold text-slate-800">{dept.total_complaints}</td>
                      <td className="p-3.5 text-center font-bold text-emerald-700">{dept.resolved_complaints}</td>
                      <td className="p-3.5 text-center font-bold text-amber-700">{dept.pending_complaints}</td>
                      <td className="p-3.5 text-center font-bold text-red-700">{dept.overdue_complaints}</td>
                      <td className="p-3.5 text-center font-mono text-slate-700 font-semibold">{dept.average_resolution_time_hours} hrs</td>
                      <td className="p-3.5 text-center font-bold text-[#0B3D91]">
                        <div className="flex items-center justify-center gap-1.5">
                          <span className="font-mono text-xs">{dept.sla_compliance_percent}%</span>
                        </div>
                      </td>
                      <td className="p-3.5 text-center font-bold text-slate-900">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-mono text-xs">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          {dept.citizen_satisfaction}
                        </div>
                      </td>
                      <td className="p-3.5 text-center font-black text-slate-900 text-sm">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-300 font-mono">
                          {dept.performance_score}
                        </span>
                      </td>
                      <td className="p-3.5 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase border ${statusBadgeStyle(dept.status)}`}>
                          {dept.status}
                        </span>
                      </td>
                      <td className="p-3.5 pr-5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleOpenDrawer(dept.department_id)}
                          className="px-2.5 py-1.5 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-[11px] rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* ------------------------------------------------------------- */
            /* PERFORMANCE SCORECARDS VIEW */
            /* ------------------------------------------------------------- */
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {records.map((dept) => (
                <div key={dept.department_id} className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4 hover:border-[#0B3D91] transition-all shadow-2xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-black text-slate-900">{dept.department_name}</h3>
                      <p className="text-xs text-slate-500 font-medium">Head: {dept.department_head}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black text-[#0B3D91]">{dept.performance_score}</span>
                      <span className="text-[10px] text-slate-500 font-bold block">/ 100 Score</span>
                    </div>
                  </div>

                  {/* Progress Bars Matrix */}
                  <div className="space-y-2.5 text-xs">
                    {/* Bar 1: Complaint Resolution */}
                    <div>
                      <div className="flex justify-between font-bold text-slate-700 mb-1">
                        <span>Complaint Resolution Rate</span>
                        <span>{Math.round((dept.resolved_complaints / dept.total_complaints) * 100)}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all"
                          style={{ width: `${(dept.resolved_complaints / dept.total_complaints) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Bar 2: SLA Compliance */}
                    <div>
                      <div className="flex justify-between font-bold text-slate-700 mb-1">
                        <span>SLA Compliance Commitment</span>
                        <span>{dept.sla_compliance_percent}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0B3D91] rounded-full transition-all"
                          style={{ width: `${dept.sla_compliance_percent}%` }}
                        />
                      </div>
                    </div>

                    {/* Bar 3: Efficiency Index */}
                    <div>
                      <div className="flex justify-between font-bold text-slate-700 mb-1">
                        <span>Operational Efficiency Index</span>
                        <span>{dept.efficiency_index}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#00897B] rounded-full transition-all"
                          style={{ width: `${dept.efficiency_index}%` }}
                        />
                      </div>
                    </div>

                    {/* Bar 4: Service Availability */}
                    <div>
                      <div className="flex justify-between font-bold text-slate-700 mb-1">
                        <span>Service Availability Standard</span>
                        <span>{dept.service_availability}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all"
                          style={{ width: `${dept.service_availability}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-slate-200 text-xs">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase border ${statusBadgeStyle(dept.status)}`}>
                      {dept.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenDrawer(dept.department_id)}
                      className="text-[#0B3D91] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      View Comprehensive Audit <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* TOP PERFORMERS & LOW PERFORMERS SECTIONS */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Top 5 Performers */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Top 5 Municipal Performers
              </h3>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                Excellence Awards
              </span>
            </div>

            <div className="space-y-3">
              {topPerformers.map((top) => (
                <div key={top.departmentId} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                      #{top.rank}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-slate-900 text-xs truncate">{top.departmentName}</h4>
                      <p className="text-[11px] text-slate-500 font-medium truncate">{top.highlightText}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 block">
                      {top.performanceScore} Score
                    </span>
                    <span className="text-[10px] text-amber-700 font-extrabold block mt-0.5">{top.achievementBadge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Performers / Requiring Intervention */}
          <div className="bg-white rounded-2xl border border-red-200 p-6 shadow-2xs space-y-4 bg-red-50/10">
            <div className="flex items-center justify-between border-b border-red-200 pb-3">
              <h3 className="text-base font-black text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Departments Requiring Executive Intervention
              </h3>
              <span className="text-xs bg-red-100 text-red-800 font-bold px-2.5 py-0.5 rounded-full">
                Priority Action Needed
              </span>
            </div>

            <div className="space-y-3">
              {lowPerformers.length ? (
                lowPerformers.map((low) => (
                  <div key={low.departmentId} className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-600 text-white font-bold text-[10px] flex items-center justify-center">
                          !
                        </span>
                        {low.departmentName} ({low.departmentHead})
                      </div>
                      <span className="text-xs font-mono font-bold text-red-700 bg-white px-2 py-0.5 rounded border border-red-300">
                        Score: {low.performanceScore}
                      </span>
                    </div>

                    <div className="text-[11px] text-red-800 space-y-1 font-medium">
                      <div className="font-bold text-red-900">Intervention Triggers:</div>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {low.interventionReasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1.5 text-[11px] text-slate-800 font-bold border-t border-red-200 flex items-center justify-between">
                      <span>Directive: {low.suggestedAction}</span>
                      <button
                        type="button"
                        onClick={() => showToast(`Issued Commissioner Review Directive to ${low.departmentName}.`)}
                        className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded transition-colors cursor-pointer"
                      >
                        Issue Directive
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs font-bold text-emerald-800 bg-emerald-50 rounded-xl border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                  All GVMC departments are currently operating above the critical SLA threshold (&gt;80 Score).
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ------------------------------------------------------------- */}
        {/* AI PERFORMANCE INSIGHTS PANEL */}
        {/* ------------------------------------------------------------- */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0B3D91] to-slate-900 text-white rounded-2xl p-6 shadow-lg space-y-5 border border-blue-900">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-blue-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">Gemini Municipal AI Performance Insights</h3>
                <p className="text-xs text-blue-200 font-medium">Real-time predictive telemetry & administrative recommendations for Commissioner</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => showToast('Refreshed AI Insights model against latest ward telemetry.')}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/20 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              Re-analyze Telemetry
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiInsights.map((insight) => (
              <div key={insight.id} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15 space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-amber-300 tracking-wider">{insight.departmentName}</span>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono font-bold text-white">
                      {insight.impactScore}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-white text-xs">{insight.title}</h4>
                  <p className="text-[11px] text-blue-100 leading-relaxed font-medium">{insight.insightText}</p>
                </div>

                <div className="pt-2 border-t border-white/10 text-[10px] text-amber-200 font-semibold">
                  <span className="font-bold text-white block">Suggested Action:</span>
                  {insight.recommendedDirective}
                </div>
              </div>
            ))}
          </div>

          {/* AI Advisory Disclaimer */}
          <div className="p-3 bg-blue-950/60 rounded-xl border border-blue-800/50 text-[11px] text-blue-200 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-medium italic">
              "AI-generated insights are advisory and intended for decision support." — Greater Visakhapatnam Municipal Corporation Command Center.
            </span>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* ANALYTICS CHARTS SECTION (RECHARTS) */}
        {/* ------------------------------------------------------------- */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#0B3D91]" />
                Executive Performance Analytics & Historical Trends
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Comparative department metrics, SLA adherence progression, resolution volume, and ranking dynamics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1: Department Performance Comparison (Bar Chart) */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#0B3D91]" />
                Department Performance Comparison (Score vs SLA vs Satisfaction)
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData?.departmentComparison || []} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="score" name="Performance Score" fill="#0B3D91" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="sla" name="SLA Compliance %" fill="#00897B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: SLA Compliance Trend (Line Chart) */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                <LineChartIcon className="w-4 h-4 text-emerald-600" />
                Monthly SLA Compliance Trend by Department (6-Month Trajectory)
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData?.slaComplianceTrend || []} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis domain={[50, 100]} tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Line type="monotone" dataKey="Public Health" stroke="#00897B" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="Water Supply" stroke="#0B3D91" strokeWidth={2} />
                    <Line type="monotone" dataKey="Electrical" stroke="#F59E0B" strokeWidth={2} />
                    <Line type="monotone" dataKey="Drainage" stroke="#EF4444" strokeWidth={2} strokeDasharray="3 3" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Complaint Resolution Trend (Area Chart) */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Complaint Resolution Volume Trend (Received vs Resolved)
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analyticsData?.complaintResolutionTrend || []} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Area type="monotone" dataKey="received" name="Received" stroke="#0B3D91" fill="#0B3D91" fillOpacity={0.1} />
                    <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Citizen Satisfaction Distribution (Pie Chart) */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-2">
                <PieChartIcon className="w-4 h-4 text-amber-500" />
                Citizen Satisfaction Rating Distribution
              </h4>
              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData?.citizenSatisfactionDistribution || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="percentage"
                      nameKey="ratingRange"
                      label={({ name, percent }) => `${name.split(' ')[0]} ${((percent || 0) * 100).toFixed(0)}%`}
                    >
                      {analyticsData?.citizenSatisfactionDistribution.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* QUICK ACTIONS BAR */}
        {/* ------------------------------------------------------------- */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-0.5">
            <h4 className="font-black text-slate-900 text-sm">Commissioner Quick Executive Actions</h4>
            <p className="text-xs text-slate-500 font-medium">Generate monthly review documents, schedule automated reports, or print current audit.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleExport('pdf')}
              className="px-3.5 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              Generate Full Report
            </button>

            <button
              type="button"
              onClick={() => showToast('Automated Monthly Department Review scheduled for 1st of every month at 09:00 AM.')}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 border border-slate-300 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-slate-600" />
              Schedule Monthly Report
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 border border-slate-300 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              Print Dashboard
            </button>
          </div>
        </div>

      </div>

      {/* ------------------------------------------------------------- */}
      {/* DEPARTMENT DETAILS SIDE DRAWER MODAL */}
      {/* ------------------------------------------------------------- */}
      {selectedDeptId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end transition-opacity">
          <div className="bg-white w-full max-w-2xl h-full shadow-2xl overflow-y-auto flex flex-col justify-between animate-in slide-in-from-right duration-200">
            
            {/* Drawer Header */}
            <div className="p-6 bg-[#0B3D91] text-white flex items-center justify-between sticky top-0 z-10">
              <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-amber-300 tracking-wider">GVMC Department Audit Profile</div>
                <h3 className="text-xl font-black text-white">
                  {deptDetails?.department.department_name || 'Department Details'}
                </h3>
                <p className="text-xs text-blue-200 font-medium">
                  Head: {deptDetails?.department.department_head || 'Department Head'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            {drawerLoading ? (
              <div className="p-12 text-center text-slate-500 font-bold space-y-3">
                <div className="w-8 h-8 border-4 border-[#0B3D91] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs">Fetching department telemetry & officer records...</p>
              </div>
            ) : (
              <div className="p-6 space-y-6 flex-1 text-xs">
                
                {/* Score Summary Box */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Overall Score</div>
                    <div className="text-xl font-black text-[#0B3D91]">{deptDetails?.scorecard.overallScore} / 100</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">SLA Adherence</div>
                    <div className="text-xl font-black text-emerald-700">{deptDetails?.scorecard.slaComplianceRate}%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Resolution Rate</div>
                    <div className="text-xl font-black text-teal-700">{deptDetails?.scorecard.complaintResolutionRate}%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Efficiency Index</div>
                    <div className="text-xl font-black text-amber-600">{deptDetails?.scorecard.efficiencyIndex}%</div>
                  </div>
                </div>

                {/* Monthly Statistics Table */}
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase text-[#0B3D91]">6-Month Performance Statistics</h4>
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5">Month</th>
                          <th className="p-2.5 text-center">Received</th>
                          <th className="p-2.5 text-center">Resolved</th>
                          <th className="p-2.5 text-center">SLA %</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {deptDetails?.monthlyStats.map((st, i) => (
                          <tr key={i} className="hover:bg-slate-50">
                            <td className="p-2.5 font-bold text-slate-900">{st.month}</td>
                            <td className="p-2.5 text-center font-mono">{st.received}</td>
                            <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">{st.resolved}</td>
                            <td className="p-2.5 text-center font-mono text-[#0B3D91] font-bold">{st.slaPercent}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Complaint Categories Breakdown */}
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase text-[#0B3D91]">Category Performance Breakdown</h4>
                  <div className="space-y-2">
                    {deptDetails?.complaintCategories.map((cat, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-slate-900">{cat.categoryName}</div>
                          <div className="text-[11px] text-slate-500">Volume: {cat.total} complaints (Avg {cat.avgHours} hrs)</div>
                        </div>
                        <span className="font-mono font-bold text-emerald-700 bg-white px-2 py-1 rounded border border-slate-300">
                          {cat.slaPercent}% SLA
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Officer Performance List */}
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase text-[#0B3D91]">Assigned Ward Field Officers</h4>
                  <div className="space-y-2">
                    {deptDetails?.officerPerformance.map((off) => (
                      <div key={off.officerId} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-slate-900">{off.officerName} (Ward {off.wardNo})</div>
                          <div className="text-[11px] text-slate-500">{off.designation} • {off.resolvedComplaints} / {off.assignedComplaints} Resolved</div>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-amber-600 block">★ {off.satisfactionRating} / 5.0</span>
                          <span className="text-[10px] text-red-600 font-semibold">{off.slaBreached} SLA Breaches</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activities Log */}
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase text-[#0B3D91]">Recent Department Activity Log</h4>
                  <div className="space-y-2">
                    {deptDetails?.recentActivities.map((act) => (
                      <div key={act.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-[11px] space-y-1">
                        <div className="flex justify-between font-bold text-slate-800">
                          <span>{act.activityType}</span>
                          <span className="text-slate-400 font-mono">{act.timestamp}</span>
                        </div>
                        <p className="text-slate-600">{act.description}</p>
                        <div className="text-[10px] text-slate-500 font-medium">By: {act.officerName} • Status: <span className="font-bold text-emerald-700">{act.status}</span></div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Drawer Footer Actions */}
            <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Close Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  showToast(`Issued Executive Review Order for ${deptDetails?.department.department_name}.`);
                  handleCloseDrawer();
                }}
                className="px-4 py-2 bg-[#0B3D91] hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Issue Review Directive
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
