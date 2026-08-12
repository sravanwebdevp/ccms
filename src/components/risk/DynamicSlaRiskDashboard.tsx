import React, { useState, useEffect } from 'react';
import { UserRole, SlaRiskAssessment, SlaRiskStatistics, SlaRiskLevel } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { SlaRiskMeter } from './SlaRiskMeter';
import { SlaRiskBreakdownCard } from './SlaRiskBreakdownCard';
import {
  ShieldAlert,
  Clock,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Filter,
  UserCheck,
  Building2,
  Activity,
  ChevronRight,
  Search,
  UserPlus,
  ArrowUpRight,
  Sparkles,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  Layers,
  X,
  Compass,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend
} from 'recharts';

interface DynamicSlaRiskDashboardProps {
  currentUser: UserProfile | null;
  userRole?: UserRole;
  onNavigateToTrack?: (id: string) => void;
}

export const DynamicSlaRiskDashboard: React.FC<DynamicSlaRiskDashboardProps> = ({
  currentUser,
  userRole = 'commissioner',
  onNavigateToTrack
}) => {
  const [assessments, setAssessments] = useState<SlaRiskAssessment[]>([]);
  const [statistics, setStatistics] = useState<SlaRiskStatistics | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const isOfficer = currentUser?.role === 'officer';

  // Active Role View (allows switching perspective between Commissioner, Supervisor, Officer)
  const [activeRoleView, setActiveRoleView] = useState<UserRole>(isOfficer ? 'officer' : userRole);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterDepartment, setFilterDepartment] = useState<string>('ALL');
  const [filterRiskLevel, setFilterRiskLevel] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'highest' | 'lowest' | 'time'>('highest');

  // Selected Modal Assessment
  const [selectedBreakdown, setSelectedBreakdown] = useState<SlaRiskAssessment | null>(null);
  const [actionModal, setActionModal] = useState<{
    type: 'escalate' | 'reassign' | 'siteVisit' | 'bumpPriority' | null;
    assessment: SlaRiskAssessment | null;
  }>({ type: null, assessment: null });

  // Modal Input States
  const [actionInput, setActionInput] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOfficer) {
      setActiveRoleView('officer');
    }
  }, [currentUser, isOfficer]);

  // Fetch Risk Data from Backend REST API
  const fetchRiskData = async () => {
    setIsRefreshing(true);
    try {
      const targetRole = isOfficer ? 'officer' : activeRoleView;
      const res = await fetch(`/api/risk/dashboard?role=${targetRole}&department=${filterDepartment}&riskLevel=${filterRiskLevel}`);
      if (res.ok) {
        const data = await res.json();
        setAssessments(data.assessments || []);
        setStatistics(data.statistics || null);
      }
    } catch (err) {
      console.error('[Dynamic SLA Risk Fetch Error]:', err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRiskData();
  }, [activeRoleView, filterDepartment, filterRiskLevel, currentUser]);

  // Handle Recalculate Trigger
  const handleRecalculate = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/risk/recalculate', { method: 'PUT' });
      if (res.ok) {
        const data = await res.json();
        setToastMsg(`Risk Engine recalculated ${data.statistics?.totalMonitored || 'active'} complaints.`);
        await fetchRiskData();
        setTimeout(() => setToastMsg(null), 4000);
      }
    } catch (err) {
      console.error('[Recalculate Risk Error]:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Handle Modal Submit Actions
  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionModal.assessment || !actionModal.type) return;

    const item = actionModal.assessment;

    if (actionModal.type === 'escalate') {
      setToastMsg(`Escalated complaint ${item.complaint_id} to Zonal Commissioner level.`);
    } else if (actionModal.type === 'reassign') {
      const officer = actionInput || 'Sri K. Srinivasa Rao';
      setAssessments(prev =>
        prev.map(a => (a.complaint_id === item.complaint_id ? { ...a, assigned_officer: officer } : a))
      );
      setToastMsg(`Reassigned complaint ${item.complaint_id} to ${officer}.`);
    } else if (actionModal.type === 'siteVisit') {
      setToastMsg(`Rapid Site Inspection dispatched for complaint ${item.complaint_id}.`);
    } else if (actionModal.type === 'bumpPriority') {
      setAssessments(prev =>
        prev.map(a =>
          a.complaint_id === item.complaint_id
            ? { ...a, priority: 'Emergency', risk_score: Math.min(100, a.risk_score + 10), risk_level: 'Critical Risk' }
            : a
        )
      );
      setToastMsg(`Bumped priority of complaint ${item.complaint_id} to Emergency.`);
    }

    setActionModal({ type: null, assessment: null });
    setActionInput('');
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Filter assessments and calculate statistics locally for officers
  const officerNameClean = currentUser?.name ? currentUser.name.toLowerCase().trim() : 'sri m. ramesh babu';
  const assessmentsToUse = isOfficer
    ? assessments.filter(a => {
        const aOfficerClean = a.assigned_officer ? a.assigned_officer.toLowerCase().trim() : '';
        return aOfficerClean && (aOfficerClean.includes(officerNameClean) || officerNameClean.includes(aOfficerClean));
      })
    : assessments;

  let statsToUse = statistics;
  if (isOfficer && statistics) {
    const active = assessmentsToUse.filter(a => a.status !== 'RESOLVED');
    const totalMonitored = active.length;
    const lowRiskCount = active.filter(a => a.risk_score <= 25).length;
    const moderateRiskCount = active.filter(a => a.risk_score > 25 && a.risk_score <= 50).length;
    const highRiskCount = active.filter(a => a.risk_score > 50 && a.risk_score <= 75).length;
    const criticalRiskCount = active.filter(a => a.risk_score > 75).length;
    const avgRiskScore = totalMonitored > 0 ? Math.round(active.reduce((sum, a) => sum + a.risk_score, 0) / totalMonitored) : 0;

    statsToUse = {
      ...statistics,
      totalMonitored,
      lowRiskCount,
      moderateRiskCount,
      highRiskCount,
      criticalRiskCount,
      avgRiskScore
    };
  }

  // Filter & Sort Logic
  const filteredList = assessmentsToUse.filter(item => {
    if (filterDepartment !== 'ALL' && !item.department.toLowerCase().includes(filterDepartment.toLowerCase())) {
      return false;
    }
    if (filterRiskLevel !== 'ALL' && item.risk_level.toLowerCase() !== filterRiskLevel.toLowerCase()) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        item.complaint_id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.citizen_name.toLowerCase().includes(q) ||
        item.assigned_officer.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (sortBy === 'highest') {
    filteredList.sort((a, b) => b.risk_score - a.risk_score);
  } else if (sortBy === 'lowest') {
    filteredList.sort((a, b) => a.risk_score - b.risk_score);
  } else if (sortBy === 'time') {
    filteredList.sort((a, b) => a.remaining_hours - b.remaining_hours);
  }

  // Chart Colors
  const RISK_PIE_COLORS = ['#10B981', '#F59E0B', '#F97316', '#EF4444'];

  const pieData = statsToUse
    ? [
        { name: 'Low Risk (0–25)', value: statsToUse.lowRiskCount },
        { name: 'Moderate Risk (26–50)', value: statsToUse.moderateRiskCount },
        { name: 'High Risk (51–75)', value: statsToUse.highRiskCount },
        { name: 'Critical Risk (76–100)', value: statsToUse.criticalRiskCount }
      ]
    : [];

  return (
    <div className="space-y-6 pb-12">
      {/* ========================================================= */}
      {/* 1. HEADER BANNER                                         */}
      {/* ========================================================= */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-teal-950 text-white p-6 rounded-lg border-b-4 border-amber-500 shadow-xl space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-amber-500 text-slate-950 font-black text-[10px] rounded uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 fill-slate-950" /> Predictive Operational AI
              </span>
              <span className="text-xs font-mono text-cyan-300">GVMC-SLA-RISK-ENGINE-v2.5</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <ShieldAlert className="w-7 h-7 text-amber-400" />
              Dynamic SLA Risk Meter & Predictive Engine
            </h1>
            <p className="text-xs text-slate-300 max-w-3xl">
              Continuous 0–100 risk score calculation using 6 operational factors: Remaining Time (30%), Priority (20%), Officer Workload (15%), Department Performance (15%), Progress (10%), Historical Trends (10%).
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRecalculate}
              disabled={isRefreshing}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Recalculating...' : 'Recalculate Risk Scores'}</span>
            </button>
          </div>
        </div>

        {/* Toast Alert */}
        {toastMsg && (
          <div className="bg-emerald-950/90 border border-emerald-400 text-emerald-200 p-3 rounded text-xs font-bold flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{toastMsg}</span>
            </div>
            <button onClick={() => setToastMsg(null)} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Perspective Switcher & Formula Bar */}
        <div className="bg-slate-900/90 p-3 rounded border border-slate-700/80 flex flex-wrap justify-between items-center gap-3 text-xs">
          {!isOfficer ? (
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold uppercase text-[10px]">RBAC Perspective:</span>
              <div className="inline-flex rounded-md shadow-xs bg-slate-950 p-0.5 border border-slate-700">
                <button
                  onClick={() => setActiveRoleView('officer')}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded ${activeRoleView === 'officer' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
                >
                  Officer View
                </button>
                <button
                  onClick={() => setActiveRoleView('supervisor')}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded ${activeRoleView === 'supervisor' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
                >
                  Supervisor View
                </button>
                <button
                  onClick={() => setActiveRoleView('commissioner')}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded ${activeRoleView === 'commissioner' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
                >
                  Commissioner View
                </button>
              </div>
            </div>
          ) : (
            <div className="text-[11px] text-slate-400 font-bold uppercase">
              Field Officer SLA Risk Profile Tracker
            </div>
          )}

          <div className="text-[11px] text-slate-300 font-mono flex items-center gap-2">
            <span className="text-amber-400 font-bold">Weightage Formula:</span>
            <span>SLA Time (30%) + Priority (20%) + Workload (15%) + Dept (15%) + Progress (10%) + History (10%)</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. KPI METRIC CARDS                                      */}
      {/* ========================================================= */}
      {statsToUse && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase flex justify-between items-center">
              <span>Total Monitored</span>
              <Activity className="w-4 h-4 text-blue-900" />
            </div>
            <div className="text-3xl font-black text-slate-900">{statsToUse.totalMonitored}</div>
            <div className="text-[10px] text-slate-500">{isOfficer ? 'My active risk profiles' : 'Active grievance risk profiles'}</div>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-300 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-red-950 uppercase flex justify-between items-center">
              <span>🔴 Critical (76-100)</span>
              <ShieldAlert className="w-4 h-4 text-red-600 animate-pulse" />
            </div>
            <div className="text-3xl font-black text-red-950">{statsToUse.criticalRiskCount}</div>
            <div className="text-[10px] text-red-800 font-semibold">Immediate intervention</div>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg border border-orange-300 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-orange-950 uppercase flex justify-between items-center">
              <span>🟠 High (51-75)</span>
              <AlertTriangle className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-3xl font-black text-orange-950">{statsToUse.highRiskCount}</div>
            <div className="text-[10px] text-orange-800 font-semibold">Warning threshold</div>
          </div>

          <div className="bg-amber-50 p-4 rounded-lg border border-amber-300 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-amber-950 uppercase flex justify-between items-center">
              <span>🟡 Moderate (26-50)</span>
              <AlertCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-black text-amber-950">{statsToUse.moderateRiskCount}</div>
            <div className="text-[10px] text-amber-800">Standard tracking</div>
          </div>

          <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-300 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-emerald-950 uppercase flex justify-between items-center">
              <span>🟢 Low (0-25)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-black text-emerald-950">{statsToUse.lowRiskCount}</div>
            <div className="text-[10px] text-emerald-800">Safe timeline parameters</div>
          </div>

          <div className="bg-slate-900 text-white p-4 rounded-lg border border-slate-700 shadow-xs space-y-1">
            <div className="text-[11px] font-bold text-slate-300 uppercase flex justify-between items-center">
              <span>{isOfficer ? 'My Avg Risk Index' : 'Avg City Risk Index'}</span>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black text-amber-400">{statsToUse.avgRiskScore}/100</div>
            <div className="text-[10px] text-slate-400">{isOfficer ? 'My average risk score' : 'Aggregate risk score'}</div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. CHARTS GRID SECTION                                    */}
      {/* ========================================================= */}
      {statsToUse && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart 1: Risk Distribution Pie Chart */}
          <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-xs uppercase flex items-center gap-2 border-b border-slate-200 pb-2">
              <PieChartIcon className="w-4 h-4 text-blue-900" />
              {isOfficer ? 'My Active Tasks Risk Distribution' : 'City-wide Risk Level Distribution'}
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={RISK_PIE_COLORS[index % RISK_PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {!isOfficer && (
            <>
              {/* Chart 2: Risk Trend Over Time */}
              <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3 lg:col-span-2">
                <h3 className="font-bold text-slate-900 text-xs uppercase flex items-center gap-2 border-b border-slate-200 pb-2">
                  <TrendingUp className="w-4 h-4 text-blue-900" />
                  City-wide SLA Risk Score Trend Over Time
                </h3>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={statsToUse.riskTrendOverTime} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Area type="monotone" dataKey="avgScore" name="Avg Risk Index" stroke="#0B3D91" fill="#0B3D91" fillOpacity={0.15} strokeWidth={3} />
                      <Area type="monotone" dataKey="critical" name="Critical Complaints" stroke="#EF4444" fill="#EF4444" fillOpacity={0.2} strokeWidth={2} />
                      <Area type="monotone" dataKey="high" name="High Risk Complaints" stroke="#F97316" fill="#F97316" fillOpacity={0.2} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 3: Department-wise Risk Breakdown */}
              <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3 lg:col-span-2">
                <h3 className="font-bold text-slate-900 text-xs uppercase flex items-center gap-2 border-b border-slate-200 pb-2">
                  <Building2 className="w-4 h-4 text-blue-900" />
                  Department-Wise SLA Risk Profile Breakdown
                </h3>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statsToUse.departmentRiskSummaries} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="criticalCount" name="Critical Risk (76-100)" fill="#EF4444" stackId="a" />
                      <Bar dataKey="highCount" name="High Risk (51-75)" fill="#F97316" stackId="a" />
                      <Bar dataKey="moderateCount" name="Moderate Risk (26-50)" fill="#F59E0B" stackId="a" />
                      <Bar dataKey="lowCount" name="Low Risk (0-25)" fill="#10B981" stackId="a" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 4: Monthly SLA Risk & Compliance Analysis */}
              <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase flex items-center gap-2 border-b border-slate-200 pb-2">
                  <Clock className="w-4 h-4 text-blue-900" />
                  Monthly Historical Risk Trend (%)
                </h3>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statsToUse.monthlySlaRiskAnalysis} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="lowPercent" name="Low Risk %" fill="#10B981" />
                      <Bar dataKey="highPercent" name="High Risk %" fill="#F97316" />
                      <Bar dataKey="criticalPercent" name="Critical %" fill="#EF4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. COMPLAINT RISK METER TABLE                             */}
      {/* ========================================================= */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden space-y-4">
        {/* Table Toolbar */}
        <div className="p-4 bg-slate-50 border-b border-slate-300 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
            <Filter className="w-4 h-4 text-blue-900" />
            <span>Active Grievances Risk Evaluation Table</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search ID, Citizen, Officer..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded w-48 focus:outline-none focus:border-blue-900 font-medium"
              />
            </div>

            {/* Risk Level Filter */}
            <select
              value={filterRiskLevel}
              onChange={e => setFilterRiskLevel(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded font-medium focus:outline-none focus:border-blue-900"
            >
              <option value="ALL">All Risk Levels</option>
              <option value="Critical Risk">🔴 Critical Risk (76-100)</option>
              <option value="High Risk">🟠 High Risk (51-75)</option>
              <option value="Moderate Risk">🟡 Moderate Risk (26-50)</option>
              <option value="Low Risk">🟢 Low Risk (0-25)</option>
            </select>

            {/* Department Filter */}
            <select
              value={filterDepartment}
              onChange={e => setFilterDepartment(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded font-medium focus:outline-none focus:border-blue-900"
            >
              <option value="ALL">All Departments</option>
              <option value="Water">Water Supply</option>
              <option value="Sanitation">Public Health & Sanitation</option>
              <option value="Electrical">Street Lighting & Electrical</option>
              <option value="Engineering">Civil Engineering & Roads</option>
              <option value="Town Planning">Town Planning</option>
            </select>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded font-medium focus:outline-none focus:border-blue-900"
            >
              <option value="highest">Sort: Highest Risk First</option>
              <option value="lowest">Sort: Lowest Risk First</option>
              <option value="time">Sort: Nearest SLA Deadline</option>
            </select>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold uppercase border-b border-slate-300">
                <th className="py-3 px-4 text-center">Risk Meter</th>
                <th className="py-3 px-4">Complaint ID & Citizen</th>
                <th className="py-3 px-4">Department & Zone</th>
                <th className="py-3 px-4">Assigned Officer</th>
                <th className="py-3 px-4">Remaining SLA Time</th>
                <th className="py-3 px-4">Smart Recommendation</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No active grievances matching criteria.
                  </td>
                </tr>
              ) : (
                filteredList.map(item => (
                  <tr key={item.risk_id} className="hover:bg-slate-50 transition-colors">
                    {/* Embedded Circular Risk Meter */}
                    <td className="py-3 px-4 text-center">
                      <SlaRiskMeter
                        score={item.risk_score}
                        level={item.risk_level}
                        trend={item.risk_trend}
                        size="sm"
                      />
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-mono text-xs font-bold text-blue-900">{item.complaint_id}</div>
                      <div className="text-slate-900 font-bold line-clamp-1">{item.title}</div>
                      <div className="text-[10px] text-slate-500">{item.citizen_name}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.department}</div>
                      <div className="text-[10px] text-slate-500">Ward {item.wardNo} • {item.zone}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.assigned_officer}</div>
                      <div className="text-[10px] text-slate-500">{item.assigned_officer_role}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-slate-900">
                        {item.remaining_hours > 0 ? `${item.remaining_hours} Hours` : `${Math.abs(item.remaining_hours)} Hours Overdue`}
                      </div>
                      <div className="text-[10px] text-slate-500">Due: {new Date(item.sla_due_date).toLocaleDateString()}</div>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-bold text-amber-950 text-[11px] flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-600" />
                        {item.recommendation.action}
                      </div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{item.recommendation.reason}</div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedBreakdown(item)}
                          className="px-2.5 py-1 bg-blue-900 hover:bg-blue-950 text-white font-bold rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          title="View 6-Factor Operational Risk Breakdown"
                        >
                          <BarChart3 className="w-3 h-3" /> Breakdown
                        </button>

                        <button
                          onClick={() => setActionModal({ type: 'reassign', assessment: item })}
                          className="px-2 py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded text-[10px] cursor-pointer"
                          title="Reassign Officer"
                        >
                          <UserPlus className="w-3 h-3" />
                        </button>

                        <button
                          onClick={() => setActionModal({ type: 'escalate', assessment: item })}
                          className="px-2 py-1 bg-red-700 hover:bg-red-800 text-white font-bold rounded text-[10px] cursor-pointer"
                          title="Escalate Complaint"
                        >
                          <ArrowUpRight className="w-3 h-3" />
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

      {/* ========================================================= */}
      {/* MODAL 1: 6-FACTOR RISK BREAKDOWN MODAL                   */}
      {/* ========================================================= */}
      {selectedBreakdown && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="max-w-3xl w-full my-8">
            <div className="relative">
              <button
                onClick={() => setSelectedBreakdown(null)}
                className="absolute right-4 top-4 z-10 text-slate-500 hover:text-slate-900 bg-white p-1 rounded-full shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <SlaRiskBreakdownCard
                assessment={selectedBreakdown}
                onEscalate={(a) => {
                  setSelectedBreakdown(null);
                  setActionModal({ type: 'escalate', assessment: a });
                }}
                onReassign={(a) => {
                  setSelectedBreakdown(null);
                  setActionModal({ type: 'reassign', assessment: a });
                }}
                onSiteVisit={(a) => {
                  setSelectedBreakdown(null);
                  setActionModal({ type: 'siteVisit', assessment: a });
                }}
                onIncreasePriority={(a) => {
                  setSelectedBreakdown(null);
                  setActionModal({ type: 'bumpPriority', assessment: a });
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: GENERIC ACTION MODAL                            */}
      {/* ========================================================= */}
      {actionModal.type && actionModal.assessment && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-lg border-2 border-slate-900 shadow-2xl overflow-hidden space-y-4">
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{actionModal.assessment.complaint_id}</span>
                <h3 className="font-bold text-sm uppercase">
                  {actionModal.type === 'escalate' && 'Escalate Complaint Risk'}
                  {actionModal.type === 'reassign' && 'Reassign Field Officer'}
                  {actionModal.type === 'siteVisit' && 'Dispatch Rapid Site Visit'}
                  {actionModal.type === 'bumpPriority' && 'Bump Complaint Priority'}
                </h3>
              </div>
              <button onClick={() => setActionModal({ type: null, assessment: null })} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleActionSubmit} className="p-6 space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900">{actionModal.assessment.title}</div>
                <div className="text-slate-600">Current Risk Score: <strong>{actionModal.assessment.risk_score}/100 ({actionModal.assessment.risk_level})</strong></div>
              </div>

              {actionModal.type === 'reassign' && (
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Enter / Select Backup Officer Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Sri K. Srinivasa Rao (AE)"
                    value={actionInput}
                    onChange={e => setActionInput(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded font-bold focus:outline-none focus:border-blue-900"
                    required
                  />
                </div>
              )}

              {actionModal.type === 'escalate' && (
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Escalation Directive Reason</label>
                  <textarea
                    rows={3}
                    placeholder="Provide reason for escalating high SLA risk complaint..."
                    value={actionInput}
                    onChange={e => setActionInput(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-blue-900"
                    required
                  />
                </div>
              )}

              {actionModal.type === 'siteVisit' && (
                <div className="text-slate-700">
                  Are you sure you want to dispatch a Zonal Mobile Field Inspection Unit to Ward {actionModal.assessment.wardNo}?
                </div>
              )}

              {actionModal.type === 'bumpPriority' && (
                <div className="text-slate-700">
                  This action will change complaint priority rank to <strong>Emergency</strong> and recalculate the dynamic risk score.
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setActionModal({ type: null, assessment: null })}
                  className="px-3 py-2 bg-slate-200 text-slate-800 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-bold rounded"
                >
                  Confirm Action
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
