import React, { useState, useEffect } from 'react';
import { UserRole, EarlyWarningItem, EarlyWarningKPIs, DepartmentWarningSummary } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import {
  Shield,
  Clock,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Filter,
  UserCheck,
  Send,
  Eye,
  ArrowRightLeft,
  X,
  Bell,
  Sparkles,
  Zap,
  Building2,
  Activity,
  ChevronRight,
  Search,
  UserPlus,
  ArrowUpRight,
  Mail,
  Smartphone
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

interface EarlyWarningDashboardProps {
  currentUser: UserProfile | null;
  userRole?: UserRole;
  onNavigateToTrack?: (id: string) => void;
}

export const EarlyWarningDashboard: React.FC<EarlyWarningDashboardProps> = ({
  currentUser,
  userRole = 'commissioner',
  onNavigateToTrack
}) => {
  const [warnings, setWarnings] = useState<EarlyWarningItem[]>([]);
  const [kpis, setKpis] = useState<EarlyWarningKPIs>({
    totalActiveComplaints: 0,
    complaintsNearSLA: 0,
    criticalComplaints: 0,
    slaViolationsToday: 0,
    escalatedComplaints: 0,
    resolvedBeforeSLA: 0
  });
  const [departmentSummaries, setDepartmentSummaries] = useState<DepartmentWarningSummary[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [trendAnalytics, setTrendAnalytics] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Filters
  const [filterDepartment, setFilterDepartment] = useState<string>('ALL');
  const [filterRiskLevel, setFilterRiskLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [selectedWarning, setSelectedWarning] = useState<EarlyWarningItem | null>(null);
  const [escalateModalWarning, setEscalateModalWarning] = useState<EarlyWarningItem | null>(null);
  const [reassignModalWarning, setReassignModalWarning] = useState<EarlyWarningItem | null>(null);

  // Modal Action Form States
  const [escalateTargetLevel, setEscalateTargetLevel] = useState<'Supervisor' | 'Commissioner'>('Supervisor');
  const [escalateReason, setEscalateReason] = useState<string>('');
  const [reassignOfficerName, setReassignOfficerName] = useState<string>('');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Fetch Warnings & Dashboard Data
  const fetchDashboardData = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/warnings/dashboard?role=${userRole}&department=${filterDepartment}`);
      if (res.ok) {
        const data = await res.json();
        setWarnings(data.warnings || []);
        setKpis(data.kpis || {});
        setDepartmentSummaries(data.departmentSummaries || []);
        setNotifications(data.notifications || []);
        setTrendAnalytics(data.trendAnalytics || []);
      }
    } catch (err) {
      console.error('[Early Warning Dashboard Fetch Error]:', err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [userRole, filterDepartment]);

  // Handle Manual SLA Check Run
  const handleTriggerSlaCheck = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/warnings/check', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setActionSuccessMsg(`SLA Monitor run finished. ${data.result.updatedCount} items evaluated.`);
        await fetchDashboardData();
        setTimeout(() => setActionSuccessMsg(null), 4000);
      }
    } catch (err) {
      console.error('[Trigger SLA Check Error]:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Handle Manual Escalation Submit
  const handleEscalateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!escalateModalWarning) return;

    try {
      const res = await fetch('/api/warnings/escalate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaintId: escalateModalWarning.complaint_id,
          targetLevel: escalateTargetLevel,
          reason: escalateReason || `Early SLA Warning escalation to ${escalateTargetLevel}`,
          actor: currentUser?.fullName || 'Municipal Official'
        })
      });

      if (res.ok) {
        setActionSuccessMsg(`Complaint ${escalateModalWarning.complaint_id} escalated to ${escalateTargetLevel}.`);
        setEscalateModalWarning(null);
        setEscalateReason('');
        await fetchDashboardData();
        setTimeout(() => setActionSuccessMsg(null), 4000);
      }
    } catch (err) {
      console.error('[Escalate Submit Error]:', err);
    }
  };

  // Handle Reassign Officer Submit
  const handleReassignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reassignModalWarning || !reassignOfficerName) return;

    // Local state update & notification log
    setWarnings(prev =>
      prev.map(item =>
        item.complaint_id === reassignModalWarning.complaint_id
          ? {
              ...item,
              assigned_officer: reassignOfficerName,
              timeline: [
                ...item.timeline,
                {
                  id: `TL-RE-${Date.now()}`,
                  status: 'ASSIGNED',
                  title: 'Officer Reassigned',
                  description: `Reassigned to ${reassignOfficerName} to prevent SLA violation.`,
                  actor: currentUser?.fullName || 'Municipal Official',
                  actorRole: userRole,
                  timestamp: new Date().toISOString()
                }
              ]
            }
          : item
      )
    );

    setActionSuccessMsg(`Reassigned ${reassignModalWarning.complaint_id} to ${reassignOfficerName}.`);
    setReassignModalWarning(null);
    setReassignOfficerName('');
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  // Filtered Warnings List for Table
  const filteredWarnings = warnings.filter(item => {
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

  // Render Risk Level Badge
  const renderRiskBadge = (risk: EarlyWarningItem['risk_level'], hours: number) => {
    switch (risk) {
      case 'Safe':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-bold text-xs">
            🟢 Safe ({hours}h left)
          </span>
        );
      case 'Attention':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded font-bold text-xs">
            🟡 Attention ({hours}h left)
          </span>
        );
      case 'Warning':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-orange-100 text-orange-900 border border-orange-400 rounded font-bold text-xs">
            🟠 Warning ({hours}h left)
          </span>
        );
      case 'Critical':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-100 text-red-900 border border-red-400 rounded font-bold text-xs animate-pulse">
            🔴 Critical ({hours}h left)
          </span>
        );
      case 'SLA Violated':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 text-white border border-slate-700 rounded font-bold text-xs">
            ⚫ SLA Violated ({Math.abs(hours)}h overdue)
          </span>
        );
      default:
        return null;
    }
  };

  // Pie Chart Colors
  const PIE_COLORS = ['#10B981', '#F59E0B', '#F97316', '#EF4444', '#0F172A'];

  const pieData = [
    { name: 'Safe (>48h)', value: warnings.filter(w => w.risk_level === 'Safe').length },
    { name: 'Attention (24-48h)', value: warnings.filter(w => w.risk_level === 'Attention').length },
    { name: 'Warning (6-24h)', value: warnings.filter(w => w.risk_level === 'Warning').length },
    { name: 'Critical (<6h)', value: warnings.filter(w => w.risk_level === 'Critical').length },
    { name: 'SLA Violated', value: warnings.filter(w => w.risk_level === 'SLA Violated').length }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* ========================================================= */}
      {/* 1. HEADER & LIVE SLA MONITOR BAR                          */}
      {/* ========================================================= */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-teal-950 text-white p-6 rounded-lg border-b-4 border-amber-500 shadow-lg space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-amber-500 text-slate-950 font-bold text-[10px] rounded uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 fill-slate-950" /> Proactive SLA Engine
              </span>
              <span className="text-xs font-mono text-cyan-300">GVMC-CCMS-EARLY-WARNING-v3.2</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <Clock className="w-7 h-7 text-amber-400" />
              Early Warning & Predictive SLA Escalation Dashboard
            </h1>
            <p className="text-xs text-slate-300 max-w-3xl">
              Continuous 24/7 background telemetry engine monitoring active citizen grievances across 98 Wards. Predicts potential SLA violations before they occur and triggers multi-channel escalation directives.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTriggerSlaCheck}
              disabled={isRefreshing}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Evaluating Telemetry...' : 'Run SLA Audit Now'}</span>
            </button>
          </div>
        </div>

        {/* Success Alert Toast */}
        {actionSuccessMsg && (
          <div className="bg-emerald-950/90 border border-emerald-400 text-emerald-200 p-3 rounded text-xs font-bold flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{actionSuccessMsg}</span>
            </div>
            <button onClick={() => setActionSuccessMsg(null)} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Auto Escalation Rules Bar */}
        <div className="bg-slate-900/90 p-3.5 rounded border border-slate-700/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <div>
              <div className="font-bold text-orange-300">6 Hours Remaining</div>
              <div className="text-[10px] text-slate-400">Direct Alert to Field Officer</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div>
              <div className="font-bold text-red-300">3 Hours Remaining</div>
              <div className="text-[10px] text-slate-400">Auto Escalation to Supervisor</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-400 animate-ping"></div>
            <div>
              <div className="font-bold text-amber-300">1 Hour Remaining</div>
              <div className="text-[10px] text-slate-400">Direct Commissioner Alert</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-400"></div>
            <div>
              <div className="font-bold text-slate-300">Deadline Crossed</div>
              <div className="text-[10px] text-slate-400">Marked SLA Violated & Rapid Audit</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. KPI CARDS                                             */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-500 uppercase flex justify-between items-center">
            <span>Total Active</span>
            <Activity className="w-4 h-4 text-blue-900" />
          </div>
          <div className="text-3xl font-black text-slate-900">{kpis.totalActiveComplaints}</div>
          <div className="text-[10px] text-slate-500">Grievances in SLA lifecycle</div>
        </div>

        <div className="bg-orange-50 p-4 rounded-lg border border-orange-300 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-orange-900 uppercase flex justify-between items-center">
            <span>Near SLA (6-24h)</span>
            <Clock className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-3xl font-black text-orange-900">{kpis.complaintsNearSLA}</div>
          <div className="text-[10px] text-orange-800">Entering warning threshold</div>
        </div>

        <div className="bg-red-50 p-4 rounded-lg border border-red-300 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-red-900 uppercase flex justify-between items-center">
            <span>Critical (&lt; 6h)</span>
            <AlertTriangle className="w-4 h-4 text-red-600 animate-bounce" />
          </div>
          <div className="text-3xl font-black text-red-900">{kpis.criticalComplaints}</div>
          <div className="text-[10px] text-red-800">Requires urgent intervention</div>
        </div>

        <div className="bg-slate-900 text-white p-4 rounded-lg border border-slate-700 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-300 uppercase flex justify-between items-center">
            <span>SLA Violations Today</span>
            <AlertCircle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-3xl font-black text-red-400">{kpis.slaViolationsToday}</div>
          <div className="text-[10px] text-slate-400">Deadline crossed</div>
        </div>

        <div className="bg-amber-50 p-4 rounded-lg border border-amber-300 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-amber-900 uppercase flex justify-between items-center">
            <span>Escalated</span>
            <ArrowUpRight className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-3xl font-black text-amber-900">{kpis.escalatedComplaints}</div>
          <div className="text-[10px] text-amber-800">Supervisor / Commissioner</div>
        </div>

        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-300 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-emerald-900 uppercase flex justify-between items-center">
            <span>Resolved in SLA</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-900">{kpis.resolvedBeforeSLA}</div>
          <div className="text-[10px] text-emerald-800">100% Charter compliant</div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. VISUAL ANALYTICS SECTION                              */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Pie Chart */}
        <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-900" />
              SLA Risk Classification Breakdown
            </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department-wise Warning Count */}
        <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3 lg:col-span-2">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-900" />
              Department-Wise SLA Risk & Warning Load
            </h3>
            <span className="text-xs text-slate-500 font-mono">Active Warnings per Wing</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentSummaries} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="critical" name="Critical (<6h)" fill="#EF4444" stackId="a" />
                <Bar dataKey="warning" name="Warning (6-24h)" fill="#F97316" stackId="a" />
                <Bar dataKey="attention" name="Attention (24-48h)" fill="#F59E0B" stackId="a" />
                <Bar dataKey="violated" name="SLA Overdue" fill="#0F172A" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. SMART RECOMMENDATIONS HIGHLIGHT CARDS                  */}
      {/* ========================================================= */}
      <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
          <div>
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
              AI Smart Recommendation Directives
            </h2>
            <p className="text-xs text-slate-500">
              Automated workload rebalancing and emergency intervention suggestions based on live SLA telemetry.
            </p>
          </div>
          <span className="px-2.5 py-1 bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold rounded">
            {warnings.filter(w => w.risk_level === 'Critical' || w.risk_level === 'SLA Violated').length} Urgent Actions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {warnings
            .filter(w => w.risk_level === 'Critical' || w.risk_level === 'Warning' || w.risk_level === 'SLA Violated')
            .slice(0, 6)
            .map(w => (
              <div
                key={w.warning_id}
                className="bg-slate-50 border border-slate-300 rounded-lg p-4 space-y-2 hover:border-blue-800 transition-colors"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-blue-900 text-white rounded">
                    {w.complaint_id}
                  </span>
                  {renderRiskBadge(w.risk_level, w.remaining_hours)}
                </div>

                <div className="font-bold text-xs text-slate-900 line-clamp-1">{w.title}</div>
                <div className="text-[11px] text-slate-600">Officer: {w.assigned_officer} ({w.department})</div>

                <div className="bg-amber-50 border border-amber-300 p-2.5 rounded text-xs space-y-1">
                  <div className="font-bold text-amber-950 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    Recommended Directive:
                  </div>
                  <div className="font-bold text-blue-950">{w.recommended_action}</div>
                  <div className="text-[11px] text-slate-700">{w.recommendation_reason}</div>
                </div>

                <div className="pt-1 flex gap-2">
                  <button
                    onClick={() => setSelectedWarning(w)}
                    className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] rounded flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3 h-3" /> View Timeline
                  </button>
                  <button
                    onClick={() => setEscalateModalWarning(w)}
                    className="py-1.5 px-3 bg-red-700 hover:bg-red-800 text-white font-bold text-[11px] rounded flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowUpRight className="w-3 h-3" /> Escalate
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 5. WARNING TABLE WITH SEARCH & FILTERS                   */}
      {/* ========================================================= */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden space-y-4">
        {/* Table Toolbar */}
        <div className="p-4 bg-slate-50 border-b border-slate-300 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
            <Filter className="w-4 h-4 text-blue-900" />
            <span>Early Warning Telemetry Table</span>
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
              <option value="Safe">🟢 Safe (&gt;48h)</option>
              <option value="Attention">🟡 Attention (24-48h)</option>
              <option value="Warning">🟠 Warning (6-24h)</option>
              <option value="Critical">🔴 Critical (&lt;6h)</option>
              <option value="SLA Violated">⚫ SLA Violated</option>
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
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold uppercase border-b border-slate-300">
                <th className="py-3 px-4">Complaint ID & Citizen</th>
                <th className="py-3 px-4">Department & Zone</th>
                <th className="py-3 px-4">Officer Assigned</th>
                <th className="py-3 px-4">Remaining SLA Time</th>
                <th className="py-3 px-4">Risk Level</th>
                <th className="py-3 px-4">Escalation Level</th>
                <th className="py-3 px-4">Recommended Action</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              {filteredWarnings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No warnings matching search criteria.
                  </td>
                </tr>
              ) : (
                filteredWarnings.map(item => (
                  <tr key={item.warning_id} className="hover:bg-slate-50 transition-colors">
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

                    <td className="py-3.5 px-4">
                      {renderRiskBadge(item.risk_level, item.remaining_hours)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        item.escalation_level === 'Commissioner'
                          ? 'bg-red-900 text-white'
                          : item.escalation_level === 'Supervisor'
                          ? 'bg-amber-800 text-white'
                          : 'bg-slate-200 text-slate-800'
                      }`}>
                        {item.escalation_level} Level
                      </span>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-bold text-blue-950 text-[11px]">{item.recommended_action}</div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{item.recommendation_reason}</div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedWarning(item)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          title="View Complaint Lifecycle Timeline"
                        >
                          <Eye className="w-3 h-3" /> View
                        </button>

                        <button
                          onClick={() => setReassignModalWarning(item)}
                          className="px-2.5 py-1 bg-blue-900 hover:bg-blue-950 text-white font-bold rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          title="Assign or Reassign Officer"
                        >
                          <UserPlus className="w-3 h-3" /> Assign
                        </button>

                        <button
                          onClick={() => setEscalateModalWarning(item)}
                          className="px-2.5 py-1 bg-red-700 hover:bg-red-800 text-white font-bold rounded text-[10px] flex items-center gap-1 cursor-pointer"
                          title="Escalate Warning to Supervisor / Commissioner"
                        >
                          <ArrowUpRight className="w-3 h-3" /> Escalate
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
      {/* 6. NOTIFICATION ENGINE PANEL                             */}
      {/* ========================================================= */}
      <div className="bg-white p-5 rounded-lg border border-slate-300 shadow-xs space-y-3">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-900" />
            Automated Multi-Channel Notification Audit Stream
          </h3>
          <span className="text-xs text-slate-500 font-mono">Realtime Log</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {notifications.slice(0, 6).map((notif, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded space-y-1 text-xs">
              <div className="flex justify-between items-center text-[10px] text-slate-500">
                <span className="font-bold text-blue-900 uppercase">{notif.recipient_role} Alert</span>
                <span>{new Date(notif.timestamp).toLocaleTimeString()}</span>
              </div>

              <div className="font-bold text-slate-900">{notif.title}</div>
              <div className="text-slate-600 text-[11px]">{notif.message}</div>

              <div className="flex items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                <span className="flex items-center gap-1 text-teal-800">
                  <Mail className="w-3 h-3" /> Email
                </span>
                <span className="flex items-center gap-1 text-blue-800">
                  <Smartphone className="w-3 h-3" /> Push SMS
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: VIEW COMPLAINT LIFECYCLE TIMELINE               */}
      {/* ========================================================= */}
      {selectedWarning && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-lg border-2 border-blue-900 shadow-2xl overflow-hidden space-y-4 my-8">
            <div className="bg-blue-950 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{selectedWarning.complaint_id}</span>
                <h3 className="font-bold text-sm">{selectedWarning.title}</h3>
              </div>
              <button onClick={() => setSelectedWarning(null)} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {/* Overview Details */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded border border-slate-200">
                <div>
                  <span className="text-slate-500">Citizen Name:</span>
                  <div className="font-bold text-slate-900">{selectedWarning.citizen_name}</div>
                </div>
                <div>
                  <span className="text-slate-500">Department:</span>
                  <div className="font-bold text-slate-900">{selectedWarning.department}</div>
                </div>
                <div>
                  <span className="text-slate-500">Assigned Officer:</span>
                  <div className="font-bold text-slate-900">{selectedWarning.assigned_officer}</div>
                </div>
                <div>
                  <span className="text-slate-500">Remaining SLA:</span>
                  <div className="font-bold text-slate-900">{selectedWarning.remaining_hours} Hours</div>
                </div>
              </div>

              {/* Recommendation Box */}
              <div className="bg-amber-50 border border-amber-300 p-3 rounded space-y-1">
                <div className="font-bold text-amber-950 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-600" />
                  Predictive AI Recommendation
                </div>
                <div className="font-bold text-blue-950">{selectedWarning.recommended_action}</div>
                <div className="text-slate-700">{selectedWarning.recommendation_reason}</div>
              </div>

              {/* Lifecycle Timeline */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1">
                  Complaint Lifecycle & Escalation History
                </h4>

                <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-blue-900">
                  {selectedWarning.timeline.map((event, idx) => (
                    <div key={idx} className="relative space-y-0.5">
                      <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-900 border-2 border-white"></div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-blue-950">{event.title}</span>
                        <span className="text-slate-500 text-[10px]">{new Date(event.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="text-slate-700">{event.description}</div>
                      <div className="text-[10px] text-slate-500 font-semibold">Actor: {event.actor} ({event.actorRole})</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-100 p-4 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setSelectedWarning(null)}
                className="px-4 py-2 bg-slate-800 text-white font-bold rounded text-xs hover:bg-slate-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: ESCALATE WARNING                                */}
      {/* ========================================================= */}
      {escalateModalWarning && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-lg border-2 border-red-700 shadow-xl overflow-hidden space-y-4">
            <div className="bg-red-950 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{escalateModalWarning.complaint_id}</span>
                <h3 className="font-bold text-sm">Escalate SLA Warning</h3>
              </div>
              <button onClick={() => setEscalateModalWarning(null)} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEscalateSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Select Escalation Level</label>
                <select
                  value={escalateTargetLevel}
                  onChange={e => setEscalateTargetLevel(e.target.value as any)}
                  className="w-full p-2 border border-slate-300 rounded font-bold"
                >
                  <option value="Supervisor">Level 2: Zonal Supervisor</option>
                  <option value="Commissioner">Level 3: Commissioner GVMC</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Reason for Escalation Directive</label>
                <textarea
                  rows={3}
                  value={escalateReason}
                  onChange={e => setEscalateReason(e.target.value)}
                  placeholder="e.g., Critical pipeline leak approaching 3h threshold without active site updates."
                  className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-red-700"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEscalateModalWarning(null)}
                  className="px-3 py-2 bg-slate-200 text-slate-800 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-800 text-white font-bold rounded hover:bg-red-900"
                >
                  Confirm Escalation Directive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 3: REASSIGN OFFICER                                */}
      {/* ========================================================= */}
      {reassignModalWarning && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-lg border-2 border-blue-900 shadow-xl overflow-hidden space-y-4">
            <div className="bg-blue-950 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{reassignModalWarning.complaint_id}</span>
                <h3 className="font-bold text-sm">Assign / Reassign Field Officer</h3>
              </div>
              <button onClick={() => setReassignModalWarning(null)} className="text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReassignSubmit} className="p-6 space-y-4 text-xs">
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                <div className="text-slate-500">Currently Assigned:</div>
                <div className="font-bold text-slate-900">{reassignModalWarning.assigned_officer}</div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Select / Enter Backup Officer Name</label>
                <input
                  type="text"
                  placeholder="e.g., Sri K. Srinivasa Rao (Senior Assistant Engineer)"
                  value={reassignOfficerName}
                  onChange={e => setReassignOfficerName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-blue-900 font-bold"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReassignModalWarning(null)}
                  className="px-3 py-2 bg-slate-200 text-slate-800 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-950"
                >
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
