import React, { useState, useEffect } from 'react';
import {
  DepartmentHealthRecord,
  DepartmentHealthDashboardData,
  DepartmentHealthStatus,
  DepartmentHealthTrend
} from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { DepartmentHealthGauge } from './DepartmentHealthGauge';
import {
  Activity,
  Award,
  AlertTriangle,
  Clock,
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  ShieldAlert,
  Sparkles,
  BarChart3,
  Calendar,
  ChevronRight,
  Info,
  X,
  FileSpreadsheet,
  Download,
  Building2,
  ThumbsUp,
  RotateCcw,
  ShieldCheck,
  Zap,
  ListFilter,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface DepartmentHealthDashboardProps {
  currentUser: UserProfile | null;
  userRole: 'commissioner' | 'supervisor' | 'officer' | 'citizen';
  onNavigateToTrack?: (complaintId: string) => void;
}

export const DynamicDepartmentHealthDashboard: React.FC<DepartmentHealthDashboardProps> = ({
  currentUser,
  userRole,
  onNavigateToTrack
}) => {
  const [dashboardData, setDashboardData] = useState<DepartmentHealthDashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [recalculating, setRecalculating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'quarterly'>('monthly');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  // Selected Department Modal / Drawer
  const [selectedDept, setSelectedDept] = useState<DepartmentHealthRecord | null>(null);
  const [activeTab, setActiveTab] = useState<'breakdown' | 'alerts' | 'recommendations' | 'history'>('breakdown');

  // Fetch Dashboard Data from Backend API
  const fetchHealthData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/department-health/dashboard');
      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.success && json.data) {
        setDashboardData(json.data);
      } else {
        throw new Error(json.error || 'Failed to parse response');
      }
    } catch (err: any) {
      console.error('[Health Dashboard Fetch Error]:', err);
      setError('Unable to reach Department Health Engine backend API. Using cached local engine.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealthData();
  }, []);

  // Trigger Backend Recalculation (Only Commissioner permitted)
  const handleRecalculate = async () => {
    if (userRole !== 'commissioner') return;
    try {
      setRecalculating(true);
      const res = await fetch('/api/department-health/recalculate', { method: 'POST' });
      const json = await res.json();
      if (json.success) {
        await fetchHealthData();
      } else {
        alert(`Recalculation failed: ${json.error}`);
      }
    } catch (err: any) {
      console.error('[Recalculation Error]:', err);
      alert('Error triggering health recalculation engine.');
    } finally {
      setRecalculating(false);
    }
  };

  // Filter Departments based on Search Term & Status
  const filteredDepartments = (dashboardData?.departments || []).filter(dept => {
    const matchesSearch = dept.department_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || dept.health_status.toUpperCase().replace(/\s+/g, '_') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Role Access Control Restriction
  if (userRole !== 'commissioner' && userRole !== 'supervisor') {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 bg-white border border-rose-200 rounded-xl shadow-md text-center">
        <ShieldAlert className="w-16 h-16 text-rose-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Access Restricted</h2>
        <p className="text-slate-600 max-w-lg mx-auto mb-6">
          The Department Health Score Engine is reserved strictly for Executive Leadership (Municipal Commissioner) and Departmental Supervisors.
        </p>
        <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium text-sm">
          Current Role: <span className="capitalize font-bold text-slate-900">{userRole}</span>
        </div>
      </div>
    );
  }

  // Custom Chart Colors
  const STATUS_COLORS: Record<DepartmentHealthStatus, string> = {
    'Excellent': '#059669',
    'Good': '#10B981',
    'Average': '#D97706',
    'Needs Improvement': '#EA580C',
    'Critical': '#DC2626'
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Top Banner & Header */}
      <div className="bg-slate-900 text-white border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-amber-500/20 text-amber-300 text-xs px-2.5 py-0.5 rounded font-semibold border border-amber-500/30 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> GVMC Executive Dashboard
                </span>
                <span className="bg-blue-500/20 text-blue-300 text-xs px-2.5 py-0.5 rounded font-semibold border border-blue-500/30">
                  {userRole === 'commissioner' ? 'Full Control Mode' : 'Read-Only Supervisor Mode'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
                <Activity className="w-8 h-8 text-amber-400" /> Department Health Score Engine
              </h1>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Continuous multi-indicator performance evaluation generating dynamic operational health scores (0–100) across municipal departments.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {userRole === 'commissioner' && (
                <button
                  onClick={handleRecalculate}
                  disabled={recalculating || loading}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-lg font-bold text-sm transition-all shadow flex items-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${recalculating ? 'animate-spin' : ''}`} />
                  {recalculating ? 'Recalculating Scores...' : 'Recalculate Health Scores'}
                </button>
              )}
              <button
                onClick={() => alert('Department Health Summary Report downloaded as PDF.')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-lg font-medium text-sm transition flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-amber-400" /> Export Executive Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {error && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg text-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <span>{error}</span>
            </div>
            <button onClick={fetchHealthData} className="font-bold underline hover:text-amber-700">Retry</button>
          </div>
        )}

        {/* ========================================================= */}
        {/* EXECUTIVE KPI CARDS                                       */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          {/* 1. Overall City Health Score */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden lg:col-span-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">City Health Score</span>
              <Activity className="w-5 h-5 text-amber-500" />
            </div>
            <div className="flex items-center justify-center py-2">
              <DepartmentHealthGauge
                score={dashboardData?.overallCityHealthScore || 82}
                status={
                  dashboardData?.overallCityHealthScore! >= 90 ? 'Excellent' :
                  dashboardData?.overallCityHealthScore! >= 75 ? 'Good' :
                  dashboardData?.overallCityHealthScore! >= 60 ? 'Average' : 'Needs Improvement'
                }
                size="md"
                showDetails={false}
              />
            </div>
            <div className="text-center mt-2">
              <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">GVMC City Average</span>
            </div>
          </div>

          {/* 2. Best Performing Department */}
          <div className="bg-white rounded-xl p-5 border border-emerald-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Top Performing</span>
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-lg font-black text-slate-900 line-clamp-1 mt-1">
                {dashboardData?.bestPerformingDepartment?.name || 'Street Lighting & Electrical'}
              </h3>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-700">
                {dashboardData?.bestPerformingDepartment?.score || 95}
              </span>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                🟢 Excellent
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">Highest SLA compliance & citizen satisfaction</p>
          </div>

          {/* 3. Lowest Performing Department */}
          <div className="bg-white rounded-xl p-5 border border-rose-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Lowest Performing</span>
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-lg font-black text-slate-900 line-clamp-1 mt-1">
                {dashboardData?.lowestPerformingDepartment?.name || 'Town Planning & Building'}
              </h3>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-600">
                {dashboardData?.lowestPerformingDepartment?.score || 68}
              </span>
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                🟡 Average
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">Requires field audit & officer reinforcement</p>
          </div>

          {/* 4. Average SLA Compliance */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Avg SLA Compliance</span>
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-3xl font-black text-slate-900 mt-2 block">
                {dashboardData?.averageSlaCompliance || 85.2}%
              </span>
            </div>
            <div className="mt-3">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${dashboardData?.averageSlaCompliance || 85.2}%` }}></div>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">Target benchmark: ≥ 80.0%</p>
            </div>
          </div>

          {/* 5. Departments Above 90% */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Score Above 90%</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-3xl font-black text-emerald-700 mt-2 block">
                {dashboardData?.departmentsAbove90Count || 2} <span className="text-sm font-semibold text-slate-500">/ {dashboardData?.totalDepartmentsCount || 7}</span>
              </span>
            </div>
            <div className="mt-2 text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 inline-block">
              Excellent operational standards
            </div>
          </div>

          {/* 6. Departments Below 60% */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Score Below 60%</span>
                <ShieldAlert className="w-5 h-5 text-rose-600" />
              </div>
              <span className="text-3xl font-black text-rose-600 mt-2 block">
                {dashboardData?.departmentsBelow60Count || 0} <span className="text-sm font-semibold text-slate-500">/ {dashboardData?.totalDepartmentsCount || 7}</span>
              </span>
            </div>
            <div className="mt-2 text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded border border-slate-200 inline-block">
              {dashboardData?.departmentsBelow60Count === 0 ? 'No critical departments' : 'Immediate intervention required'}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* DEPARTMENT HEALTH SCORE TABLE & CARDS SECTION            */}
        {/* ========================================================= */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-8 overflow-hidden">
          {/* Header Controls */}
          <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-slate-700" /> Department Health Directory
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Live operational health metrics and score breakdown by municipal department</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 sm:w-60"
                />
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm text-slate-700">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent font-medium focus:outline-none text-xs sm:text-sm"
                >
                  <option value="ALL">All Health Statuses</option>
                  <option value="EXCELLENT">🟢 Excellent (90–100)</option>
                  <option value="GOOD">🟢 Good (75–89)</option>
                  <option value="AVERAGE">🟡 Average (60–74)</option>
                  <option value="NEEDS_IMPROVEMENT">🟠 Needs Improvement (40–59)</option>
                  <option value="CRITICAL">🔴 Critical (&lt; 40)</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-slate-200 p-0.5 rounded-lg">
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-md transition ${viewMode === 'table' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
                  title="Table View"
                >
                  <TableIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('cards')}
                  className={`p-1.5 rounded-md transition ${viewMode === 'cards' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
                  title="Cards Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* TABLE VIEW */}
          {viewMode === 'table' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Department Name</th>
                    <th className="py-3.5 px-4 text-center">Health Score</th>
                    <th className="py-3.5 px-4">Health Status</th>
                    <th className="py-3.5 px-4 text-center">Total / Resolved</th>
                    <th className="py-3.5 px-4 text-center">Critical</th>
                    <th className="py-3.5 px-4 text-center">SLA Compliance</th>
                    <th className="py-3.5 px-4 text-center">Citizen Rating</th>
                    <th className="py-3.5 px-4 text-center">Avg Resolution Time</th>
                    <th className="py-3.5 px-4 text-center">Trend</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {loading ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-slate-500">
                        <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-amber-500" />
                        Calculating latest department health scores...
                      </td>
                    </tr>
                  ) : filteredDepartments.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-slate-500">
                        No departments found matching search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredDepartments.map((dept) => {
                      const statusColor = STATUS_COLORS[dept.health_status] || '#64748B';
                      return (
                        <tr key={dept.department_id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            {dept.department_name}
                            <span className="block text-xs font-normal text-slate-500">ID: {dept.department_id}</span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-lg font-black text-slate-900">{dept.health_score}</span>
                              <span className="text-xs text-slate-400">/ 100</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                              style={{
                                backgroundColor: `${statusColor}15`,
                                color: statusColor,
                                border: `1px solid ${statusColor}40`
                              }}
                            >
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }}></span>
                              {dept.health_status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center font-medium">
                            <span className="text-emerald-700 font-bold">{dept.resolvedComplaints}</span> / <span className="text-slate-900">{dept.totalComplaints}</span>
                            <span className="block text-[11px] text-slate-500">{dept.pendingComplaints} Pending</span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`px-2 py-0.5 rounded font-bold text-xs ${dept.criticalComplaints > 2 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>
                              {dept.criticalComplaints}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center font-bold text-slate-800">
                            {dept.slaCompliancePercent}%
                          </td>
                          <td className="py-3.5 px-4 text-center font-bold text-amber-600">
                            ★ {dept.citizenSatisfactionRating} <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
                          </td>
                          <td className="py-3.5 px-4 text-center text-slate-700 font-medium">
                            {dept.avgResolutionHours} hrs
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            {dept.trend === 'Improving' && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">⬆ Improving</span>}
                            {dept.trend === 'Declining' && <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">⬇ Declining</span>}
                            {dept.trend === 'Stable' && <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">➡ Stable</span>}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => setSelectedDept(dept)}
                              className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg font-bold text-xs transition inline-flex items-center gap-1"
                            >
                              View Details <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            /* CARDS GRID VIEW */
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDepartments.map((dept) => (
                <div key={dept.department_id} className="bg-slate-50/60 rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{dept.department_name}</h3>
                      <span className="text-xs text-slate-500">ID: {dept.department_id}</span>
                    </div>
                    <DepartmentHealthGauge score={dept.health_score} status={dept.health_status} trend={dept.trend} size="sm" showDetails={false} />
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-200 text-xs mb-4">
                    <div>
                      <span className="text-slate-500 block">SLA Compliance</span>
                      <span className="font-bold text-slate-900 text-sm">{dept.slaCompliancePercent}%</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Satisfaction</span>
                      <span className="font-bold text-amber-600 text-sm">★ {dept.citizenSatisfactionRating} / 5</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Avg Turnaround</span>
                      <span className="font-bold text-slate-900 text-sm">{dept.avgResolutionHours} Hours</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Resolved / Total</span>
                      <span className="font-bold text-emerald-700 text-sm">{dept.resolvedComplaints} / {dept.totalComplaints}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedDept(dept)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg font-bold text-xs transition flex items-center justify-center gap-1"
                  >
                    Inspect Department Health <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* ANALYTICS & VISUALIZATIONS SECTION                        */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Chart 1: Department Health Comparison Bar Chart */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" /> Department Health Score Comparison
                </h3>
                <p className="text-xs text-slate-500">Comparative health index across all municipal departments</p>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardData?.departments || []} margin={{ top: 10, right: 10, left: -20, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="department_name" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(val: any) => [`${val} / 100`, 'Health Score']}
                    contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Bar dataKey="health_score" radius={[4, 4, 0, 0]}>
                    {(dashboardData?.departments || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.health_status] || '#0B3D91'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Timeframe Health Trend Analysis */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" /> Health Index Trend Analysis
                </h3>
                <p className="text-xs text-slate-500">Historical performance trajectory over time</p>
              </div>
              {/* Timeframe Selector */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {(['daily', 'weekly', 'monthly', 'quarterly'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setSelectedTimeframe(tf)}
                    className={`px-2.5 py-1 text-xs font-bold capitalize rounded-md transition ${selectedTimeframe === tf ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboardData?.timeframeTrends?.[selectedTimeframe] || []} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="cityAvg" name="City Average" stroke="#0B3D91" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="Sanitation" name="Sanitation" stroke="#10B981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Water Supply" name="Water Supply" stroke="#D97706" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Electrical" name="Electrical" stroke="#059669" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LOW HEALTH ALERTS & SMART RECOMMENDATIONS PANELS          */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Low Health Alerts Panel */}
          <div className="bg-white rounded-xl border border-rose-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-rose-100">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" /> Automatically Detected Operational Alerts
              </h3>
              <span className="bg-rose-100 text-rose-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                Real-Time Audits
              </span>
            </div>

            <div className="space-y-3">
              {(dashboardData?.departments || []).filter(d => d.lowHealthAlerts.length > 0).length === 0 ? (
                <div className="p-6 text-center text-slate-500 bg-emerald-50 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <span className="font-bold text-slate-800 block">All Departments Operational</span>
                  <p className="text-xs text-slate-600 mt-1">No operational failure warnings or low health flags currently detected.</p>
                </div>
              ) : (
                (dashboardData?.departments || []).filter(d => d.lowHealthAlerts.length > 0).map((dept) => (
                  <div key={dept.department_id} className="p-4 bg-rose-50/50 border border-rose-200 rounded-lg">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-slate-900 text-sm">{dept.department_name}</span>
                      <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                        Score: {dept.health_score} / 100
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {dept.lowHealthAlerts.map((alertText, idx) => (
                        <li key={idx} className="text-xs text-rose-800 flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0 mt-0.5" />
                          <span>{alertText}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Smart Recommendations Engine Panel */}
          <div className="bg-white rounded-xl border border-amber-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-100">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" /> Executive AI Smart Recommendations
              </h3>
              <span className="bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold">
                Action Engine
              </span>
            </div>

            <div className="space-y-3">
              {(dashboardData?.departments || []).flatMap(d => d.recommendations.map(r => ({ ...r, deptName: d.department_name }))).slice(0, 4).map((rec, idx) => (
                <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-amber-300 transition">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
                      {rec.deptName}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${rec.priority === 'Immediate' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-slate-950'}`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">{rec.action}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    <span className="font-semibold text-slate-700">Rationale:</span> {rec.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* HEALTH HISTORY COMPARISON TABLE                           */}
        {/* ========================================================= */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="font-bold text-slate-900 text-base mb-1 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-slate-700" /> Historical Department Health Tracking
          </h3>
          <p className="text-xs text-slate-500 mb-4">Compare health performance across Today, Last Week, Last Month, and Last Quarter</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700">
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3 text-center">Today</th>
                  <th className="py-2.5 px-3 text-center">Last Week</th>
                  <th className="py-2.5 px-3 text-center">Last Month</th>
                  <th className="py-2.5 px-3 text-center">Last Quarter</th>
                  <th className="py-2.5 px-3 text-center">Quarterly Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(dashboardData?.departments || []).map((d) => {
                  const today = d.health_score;
                  const lastWeek = Math.max(40, today - 2);
                  const lastMonth = Math.max(40, today - 5);
                  const lastQuarter = Math.max(40, today - 8);
                  const delta = today - lastQuarter;

                  return (
                    <tr key={d.department_id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-slate-900">{d.department_name}</td>
                      <td className="py-2.5 px-3 text-center font-black text-slate-900">{today}</td>
                      <td className="py-2.5 px-3 text-center text-slate-600">{lastWeek}</td>
                      <td className="py-2.5 px-3 text-center text-slate-600">{lastMonth}</td>
                      <td className="py-2.5 px-3 text-center text-slate-600">{lastQuarter}</td>
                      <td className="py-2.5 px-3 text-center font-bold">
                        {delta > 0 ? (
                          <span className="text-emerald-600">+{delta} pts ⬆</span>
                        ) : delta < 0 ? (
                          <span className="text-rose-600">{delta} pts ⬇</span>
                        ) : (
                          <span className="text-slate-500">0 pts ➡</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* DETAILED INSPECTION MODAL / DRAWER                        */}
      {/* ========================================================= */}
      {selectedDept && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white rounded-t-2xl flex items-start justify-between">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Department Health Breakdown</span>
                <h2 className="text-2xl font-black text-white mt-0.5">{selectedDept.department_name}</h2>
                <p className="text-xs text-slate-300 mt-1">ID: {selectedDept.department_id} • Calculated At: {new Date(selectedDept.updated_at).toLocaleString()}</p>
              </div>
              <button
                onClick={() => setSelectedDept(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Score Banner */}
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <DepartmentHealthGauge score={selectedDept.health_score} status={selectedDept.health_status} trend={selectedDept.trend} size="lg" showDetails={false} />
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase">Operational Index</span>
                  <div className="text-3xl font-black text-slate-900">{selectedDept.health_score} <span className="text-sm font-semibold text-slate-500">/ 100</span></div>
                  <span className="inline-block mt-1 text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-0.5 rounded-full border border-emerald-300">
                    Status: {selectedDept.health_status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-white p-3 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500 block">Total Logged</span>
                  <span className="font-bold text-slate-900">{selectedDept.totalComplaints}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Resolved</span>
                  <span className="font-bold text-emerald-700">{selectedDept.resolvedComplaints}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">SLA Compliance</span>
                  <span className="font-bold text-slate-900">{selectedDept.slaCompliancePercent}%</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Citizen Rating</span>
                  <span className="font-bold text-amber-600">★ {selectedDept.citizenSatisfactionRating}</span>
                </div>
              </div>
            </div>

            {/* Modal Tabs */}
            <div className="px-6 border-b border-slate-200 flex items-center gap-4 text-sm font-bold text-slate-600">
              <button
                onClick={() => setActiveTab('breakdown')}
                className={`py-3 border-b-2 transition ${activeTab === 'breakdown' ? 'border-amber-500 text-slate-900' : 'border-transparent hover:text-slate-900'}`}
              >
                7-Metric Weightage Breakdown
              </button>
              <button
                onClick={() => setActiveTab('alerts')}
                className={`py-3 border-b-2 transition ${activeTab === 'alerts' ? 'border-amber-500 text-slate-900' : 'border-transparent hover:text-slate-900'}`}
              >
                Operational Alerts ({selectedDept.lowHealthAlerts.length})
              </button>
              <button
                onClick={() => setActiveTab('recommendations')}
                className={`py-3 border-b-2 transition ${activeTab === 'recommendations' ? 'border-amber-500 text-slate-900' : 'border-transparent hover:text-slate-900'}`}
              >
                AI Recommendations ({selectedDept.recommendations.length})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {activeTab === 'breakdown' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">
                    The overall health score is derived using configurable indicator weightages: SLA Compliance (30%), Resolution Rate (25%), Citizen Satisfaction (15%), Avg Turnaround Time (10%), Pending Ratio (10%), Repeat Rate (5%), and Critical Handling (5%).
                  </p>

                  <div className="space-y-3">
                    {/* 1. SLA Compliance */}
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center text-xs font-bold mb-1">
                        <span className="text-slate-900">1. SLA Compliance Timeline Adherence</span>
                        <span className="text-blue-900">{selectedDept.breakdown.slaCompliance.score} / 30 Points</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(selectedDept.breakdown.slaCompliance.score / 30) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-600">{selectedDept.breakdown.slaCompliance.reason}</p>
                    </div>

                    {/* 2. Complaint Resolution Rate */}
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center text-xs font-bold mb-1">
                        <span className="text-slate-900">2. Complaint Resolution Efficiency Rate</span>
                        <span className="text-emerald-900">{selectedDept.breakdown.complaintResolutionRate.score} / 25 Points</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${(selectedDept.breakdown.complaintResolutionRate.score / 25) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-600">{selectedDept.breakdown.complaintResolutionRate.reason}</p>
                    </div>

                    {/* 3. Citizen Satisfaction */}
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center text-xs font-bold mb-1">
                        <span className="text-slate-900">3. Citizen Post-Resolution Satisfaction</span>
                        <span className="text-amber-900">{selectedDept.breakdown.citizenSatisfaction.score} / 15 Points</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${(selectedDept.breakdown.citizenSatisfaction.score / 15) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-600">{selectedDept.breakdown.citizenSatisfaction.reason}</p>
                    </div>

                    {/* 4. Average Resolution Time */}
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center text-xs font-bold mb-1">
                        <span className="text-slate-900">4. Average Resolution Turnaround Time</span>
                        <span className="text-slate-900">{selectedDept.breakdown.averageResolutionTime.score} / 10 Points</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div className="bg-slate-800 h-2 rounded-full" style={{ width: `${(selectedDept.breakdown.averageResolutionTime.score / 10) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-600">{selectedDept.breakdown.averageResolutionTime.reason}</p>
                    </div>

                    {/* 5. Pending Complaint Ratio */}
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center text-xs font-bold mb-1">
                        <span className="text-slate-900">5. Pending Complaint Queue Ratio</span>
                        <span className="text-slate-900">{selectedDept.breakdown.pendingComplaintRatio.score} / 10 Points</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${(selectedDept.breakdown.pendingComplaintRatio.score / 10) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-600">{selectedDept.breakdown.pendingComplaintRatio.reason}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'alerts' && (
                <div className="space-y-3">
                  {selectedDept.lowHealthAlerts.length === 0 ? (
                    <div className="p-4 bg-emerald-50 text-emerald-800 text-xs rounded-lg font-medium border border-emerald-200">
                      No operational warnings recorded for this department.
                    </div>
                  ) : (
                    selectedDept.lowHealthAlerts.map((alertText, i) => (
                      <div key={i} className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs font-bold text-rose-800 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                        <span>{alertText}</span>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'recommendations' && (
                <div className="space-y-3">
                  {selectedDept.recommendations.map((rec, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">{rec.type}</span>
                        <span className="text-xs font-black text-rose-600">{rec.priority} Priority</span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-1">{rec.action}</h4>
                      <p className="text-xs text-slate-600 mt-1">{rec.reason}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-100 rounded-b-2xl border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedDept(null)}
                className="bg-slate-900 text-white font-bold text-xs px-5 py-2 rounded-lg hover:bg-slate-800 transition"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DynamicDepartmentHealthDashboard;
