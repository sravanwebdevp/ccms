import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types/auth';
import {
  OfficerEfficiencyRecord,
  OfficerEfficiencyDashboardData
} from '../../types/efficiency';
import {
  Award,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Filter,
  BarChart2,
  Users,
  Star,
  Clock,
  ChevronRight,
  Sparkles,
  Zap,
  Info,
  Building,
  ArrowUpRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface OfficerEfficiencyDashboardProps {
  currentUser: UserProfile | null;
  userRole: 'commissioner' | 'supervisor' | 'officer' | 'citizen';
  onNavigateToTrack?: (complaintId: string) => void;
}

export const OfficerEfficiencyDashboard: React.FC<OfficerEfficiencyDashboardProps> = ({
  currentUser,
  userRole
}) => {
  const [dashboardData, setDashboardData] = useState<OfficerEfficiencyDashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedOfficer, setSelectedOfficer] = useState<OfficerEfficiencyRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [timeframe, setTimeframe] = useState<'today' | 'thisWeek' | 'thisMonth' | 'lastQuarter'>('thisWeek');
  const [activeTab, setActiveTab] = useState<'overview' | 'table' | 'leaderboard' | 'analytics' | 'recommendations'>('overview');
  const [recalculating, setRecalculating] = useState<boolean>(false);

  useEffect(() => {
    fetchEfficiencyData();
  }, [userRole]);

  const fetchEfficiencyData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/officer-efficiency/dashboard?role=${userRole}&officerId=${currentUser?.id || ''}`);
      const json = await res.json();
      if (json.success) {
        setDashboardData(json.data);
        if (json.data.officers && json.data.officers.length > 0) {
          setSelectedOfficer(json.data.officers[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch officer efficiency data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRecalculate = async () => {
    setRecalculating(true);
    try {
      const res = await fetch('/api/officer-efficiency/recalculate', { method: 'POST' });
      const json = await res.json();
      if (json.success) {
        setDashboardData(json.data);
      }
    } catch (err) {
      console.error('Failed to recalculate:', err);
    } finally {
      setRecalculating(false);
    }
  };

  if (loading && !dashboardData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-[#0B3D91] animate-spin" />
          <p className="text-slate-600 font-medium">Loading Officer Efficiency Score Engine...</p>
        </div>
      </div>
    );
  }

  const officers = dashboardData?.officers || [];
  const filteredOfficers = officers.filter(o => {
    const matchesSearch = o.officer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.officer_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'All' || o.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  const getBadgeStyle = (level: string) => {
    switch (level) {
      case 'Outstanding':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Excellent':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'Good':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Needs Improvement':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Critical':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-16">
      {/* Top Banner / Header */}
      <div className="bg-[#0B3D91] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#00897B] text-xs font-semibold px-2.5 py-1 rounded tracking-wide uppercase">
                GVMC Governance Engine
              </span>
              <span className="text-blue-200 text-xs font-medium">
                Andhra Pradesh Municipal Act Compliant
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1 flex items-center gap-2">
              <Award className="w-8 h-8 text-amber-400" />
              Officer Efficiency Score Engine
            </h1>
            <p className="text-blue-100 text-sm mt-1">
              Real-time transparent evaluation of workforce productivity, SLA compliance, and citizen satisfaction.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRecalculate}
              disabled={recalculating}
              className="inline-flex items-center gap-2 bg-[#00897B] hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${recalculating ? 'animate-spin' : ''}`} />
              Recalculate Scores
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Total Officers</span>
              <Users className="w-5 h-5 text-[#0B3D91]" />
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-slate-900">{dashboardData?.totalOfficers || 0}</span>
              <span className="text-xs text-emerald-600 block mt-0.5">Active field staff</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Outstanding</span>
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-emerald-600">{dashboardData?.outstandingOfficersCount || 0}</span>
              <span className="text-xs text-slate-500 block mt-0.5">Score ≥ 75</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Avg Efficiency</span>
              <TrendingUp className="w-5 h-5 text-[#00897B]" />
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-[#0B3D91]">{dashboardData?.averageEfficiencyScore || 0}%</span>
              <span className="text-xs text-emerald-600 block mt-0.5">City benchmark</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Low Performing</span>
              <ShieldAlert className="w-5 h-5 text-rose-600" />
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-rose-600">{dashboardData?.lowPerformingOfficersCount || 0}</span>
              <span className="text-xs text-slate-500 block mt-0.5">Score &lt; 60 (Alert)</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Top SLA Compliance</span>
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
            </div>
            <div className="mt-3">
              <span className="text-lg font-bold text-slate-900 truncate block">{dashboardData?.highestSlaCompliance.officerName}</span>
              <span className="text-xs text-teal-700 font-semibold">{dashboardData?.highestSlaCompliance.percent}% SLA</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 uppercase">Citizen Rating</span>
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-slate-900">{dashboardData?.averageCitizenSatisfaction} <span className="text-sm font-normal text-slate-500">/ 5.0</span></span>
              <span className="text-xs text-emerald-600 block mt-0.5">Average feedback</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            Scorecard & Overview
          </button>
          <button
            onClick={() => setActiveTab('table')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'table'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Officer Performance Table ({filteredOfficers.length})
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'leaderboard'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" />
            Leaderboard (Top 10)
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'analytics'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Analytics & Trends
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'recommendations'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Smart Recommendations & Alerts
          </button>
        </div>

        {/* Tab 1: Overview & Officer Scorecard */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Officer Selection list */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 lg:col-span-1">
              <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center justify-between">
                <span>Select Officer Scorecard</span>
                <span className="text-xs font-normal bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                  {officers.length} staff
                </span>
              </h3>
              <div className="mb-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search name or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B3D91]"
                  />
                </div>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                {filteredOfficers.map((officer) => {
                  const isSelected = selectedOfficer?.efficiency_id === officer.efficiency_id;
                  return (
                    <div
                      key={officer.efficiency_id}
                      onClick={() => setSelectedOfficer(officer)}
                      className={`p-3 rounded-lg cursor-pointer border transition-all ${
                        isSelected
                          ? 'border-[#0B3D91] bg-blue-50/60 shadow-xs'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-slate-900">{officer.officer_name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded font-bold border ${getBadgeStyle(officer.performance_level)}`}>
                          {officer.efficiency_score}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
                        <span>{officer.designation}</span>
                        <span className="font-mono">{officer.officer_id}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Detailed Scorecard view */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 lg:col-span-2">
              {selectedOfficer ? (
                <div>
                  {/* Header of Scorecard */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold bg-[#0B3D91] text-white px-2.5 py-1 rounded">
                          {selectedOfficer.officer_id}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {selectedOfficer.department} • {selectedOfficer.zone}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">{selectedOfficer.officer_name}</h2>
                      <p className="text-sm text-slate-600">{selectedOfficer.designation} (Employee ID: {selectedOfficer.employee_id})</p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <div className="text-center">
                        <span className="text-xs text-slate-500 block">Efficiency Score</span>
                        <span className="text-3xl font-extrabold text-[#0B3D91]">{selectedOfficer.efficiency_score}</span>
                        <span className="text-xs text-slate-400 block">/ 100</span>
                      </div>
                      <div className="border-l border-slate-300 pl-4 text-left">
                        <span className={`text-xs px-2.5 py-1 rounded font-bold border ${getBadgeStyle(selectedOfficer.performance_level)}`}>
                          {selectedOfficer.performance_level}
                        </span>
                        <div className="flex items-center gap-1 mt-2 text-xs text-slate-600">
                          <span>City Rank: <strong className="text-slate-900">#{selectedOfficer.rank_city}</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Weightage Breakdown Grid */}
                  <div className="mt-6">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center justify-between">
                      <span>Scoring Breakdown (Configurable Weightage)</span>
                      <span className="text-xs text-slate-500 font-normal">Last Updated: {new Date(selectedOfficer.updated_at).toLocaleTimeString()}</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Complaint Resolution Rate */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">Complaint Resolution Rate (30%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.complaintResolutionRate.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-[#00897B] h-full rounded-full" style={{ width: `${selectedOfficer.breakdown.complaintResolutionRate.valueLabel}%` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.complaintResolutionRate.reason}</p>
                      </div>

                      {/* SLA Compliance */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">SLA Compliance (25%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.slaCompliance.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-[#0B3D91] h-full rounded-full" style={{ width: `${selectedOfficer.breakdown.slaCompliance.valueLabel}` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.slaCompliance.reason}</p>
                      </div>

                      {/* Average Resolution Time */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">Average Resolution Time (15%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.averageResolutionTime.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-teal-600 h-full rounded-full" style={{ width: `75%` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.averageResolutionTime.reason}</p>
                      </div>

                      {/* Citizen Satisfaction */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">Citizen Satisfaction (15%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.citizenSatisfaction.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-amber-500 h-full rounded-full" style={{ width: `${(selectedOfficer.citizen_rating / 5) * 100}%` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.citizenSatisfaction.reason}</p>
                      </div>

                      {/* Workload Handling */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">Workload Handling (10%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.workloadHandling.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-blue-600 h-full rounded-full" style={{ width: `80%` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.workloadHandling.reason}</p>
                      </div>

                      {/* Escalation Rate */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span className="text-slate-700">Escalation Rate (5%)</span>
                          <span className="font-bold text-[#0B3D91]">{selectedOfficer.breakdown.escalationRate.valueLabel}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                          <div className="bg-emerald-600 h-full rounded-full" style={{ width: `95%` }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1.5">{selectedOfficer.breakdown.escalationRate.reason}</p>
                      </div>
                    </div>
                  </div>

                  {/* Improvement Alerts & Recommendations */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Alerts */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        Performance Alerts ({selectedOfficer.improvement_alerts.length})
                      </h4>
                      {selectedOfficer.improvement_alerts.length > 0 ? (
                        <ul className="space-y-1.5 text-xs text-amber-900">
                          {selectedOfficer.improvement_alerts.map((alert, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                              {alert}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> No active performance alerts. Fully compliant.
                        </p>
                      )}
                    </div>

                    {/* Recommendations */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B3D91] mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                        AI & Supervisor Recommendations ({selectedOfficer.recommendations.length})
                      </h4>
                      {selectedOfficer.recommendations.length > 0 ? (
                        <div className="space-y-2">
                          {selectedOfficer.recommendations.map((rec, idx) => (
                            <div key={idx} className="text-xs bg-white p-2 rounded border border-blue-100">
                              <div className="font-bold text-slate-900">{rec.action}</div>
                              <p className="text-slate-600 mt-0.5">{rec.reason}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-600">No immediate corrective actions required.</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-16 text-center text-slate-500">
                  Select an officer from the list to view their live efficiency scorecard.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Officer Performance Table */}
        {activeTab === 'table' && (
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search officers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B3D91]"
                  />
                </div>
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B3D91]"
                >
                  <option value="All">All Departments</option>
                  <option value="Engineering & Public Works">Engineering & Public Works</option>
                  <option value="Public Health & Sanitation">Public Health & Sanitation</option>
                  <option value="Water Supply & Drainage">Water Supply & Drainage</option>
                  <option value="Electrical & Streetlights">Electrical & Streetlights</option>
                  <option value="Town Planning & Enforcement">Town Planning & Enforcement</option>
                </select>
              </div>

              <span className="text-xs text-slate-500 font-medium">
                Showing {filteredOfficers.length} of {officers.length} officers
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="p-3">Rank / Officer</th>
                    <th className="p-3">Department</th>
                    <th className="p-3 text-center">Assigned</th>
                    <th className="p-3 text-center">Resolved</th>
                    <th className="p-3 text-center">Pending</th>
                    <th className="p-3 text-center">Overdue</th>
                    <th className="p-3 text-center">Efficiency Score</th>
                    <th className="p-3 text-center">Citizen Rating</th>
                    <th className="p-3 text-center">SLA Compliance</th>
                    <th className="p-3 text-center">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm text-slate-800">
                  {filteredOfficers.map((officer) => (
                    <tr key={officer.efficiency_id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0">
                            #{officer.rank_city}
                          </span>
                          <div>
                            <div className="font-bold text-slate-900">{officer.officer_name}</div>
                            <div className="text-xs text-slate-500 font-mono">{officer.officer_id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-xs font-medium text-slate-900">{officer.department}</div>
                        <div className="text-xs text-slate-500">{officer.zone}</div>
                      </td>
                      <td className="p-3 text-center font-medium">{officer.assigned_count}</td>
                      <td className="p-3 text-center text-emerald-600 font-bold">{officer.resolved_count}</td>
                      <td className="p-3 text-center text-amber-600 font-medium">{officer.pending_count}</td>
                      <td className="p-3 text-center text-rose-600 font-bold">{officer.overdue_count}</td>
                      <td className="p-3 text-center">
                        <span className="text-base font-extrabold text-[#0B3D91]">{officer.efficiency_score}%</span>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span className="font-semibold text-xs">{officer.citizen_rating}</span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <span className="text-xs font-semibold text-teal-700">{officer.sla_compliance_percent}%</span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${getBadgeStyle(officer.performance_level)}`}>
                          {officer.performance_level}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            setSelectedOfficer(officer);
                            setActiveTab('overview');
                          }}
                          className="inline-flex items-center gap-1 bg-[#0B3D91] hover:bg-blue-900 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-xs"
                        >
                          View Details
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Leaderboard */}
        {activeTab === 'leaderboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-500" />
                    GVMC Top 10 Officer Leaderboard
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Recognizing top-performing municipal officers for exceptional citizen charter delivery.</p>
                </div>
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-300">
                  🏆 City Hall of Fame
                </span>
              </div>

              <div className="space-y-3">
                {[...officers]
                  .sort((a, b) => b.efficiency_score - a.efficiency_score)
                  .slice(0, 10)
                  .map((officer, index) => (
                    <div
                      key={officer.efficiency_id}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        index === 0
                          ? 'bg-amber-50/60 border-amber-300 shadow-xs'
                          : index === 1
                          ? 'bg-slate-50 border-slate-300'
                          : index === 2
                          ? 'bg-orange-50/45 border-orange-200'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-9 h-9 rounded-full font-bold flex items-center justify-center text-sm shadow-xs ${
                          index === 0
                            ? 'bg-amber-500 text-slate-950'
                            : index === 1
                            ? 'bg-slate-400 text-white'
                            : index === 2
                            ? 'bg-orange-600 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}>
                          #{index + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-base">{officer.officer_name}</h4>
                          <p className="text-xs text-slate-500">{officer.designation} • <span className="text-slate-700 font-medium">{officer.department}</span></p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                          <span className="text-xs text-slate-500 block">SLA & Rating</span>
                          <span className="text-xs font-bold text-teal-700">{officer.sla_compliance_percent}% SLA</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-[#0B3D91]">{officer.efficiency_score}</span>
                          <span className="text-xs text-emerald-600 block font-bold">{officer.performance_level}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Leaderboard Summary Sidecard */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Excellence Criteria</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Leaderboard rankings are calculated automatically every 30 minutes based on resolution speed, zero SLA breaches, citizen satisfaction star ratings, and workload management.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                    <span className="text-xs font-bold text-emerald-800 block">Top Departmental Leader</span>
                    <span className="text-sm font-bold text-slate-900 mt-1 block">Engineering & Public Works</span>
                    <span className="text-xs text-emerald-700">Average Efficiency: 92.4%</span>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-xs font-bold text-[#0B3D91] block">Incentive & Recognition</span>
                    <p className="text-xs text-slate-600 mt-1">
                      Top 3 officers each month receive formal Commissioner Commendation certificates and priority career advancement points.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500 text-center">
                GVMC Municipal Governance & Transparency Portal
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Analytics & Trends */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Efficiency Score Distribution / Ranking Chart */}
              <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900">Officer Efficiency Score Comparison</h3>
                  <span className="text-xs text-slate-500 font-medium">Top Officers</span>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={officers.slice(0, 8)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="officer_name" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="efficiency_score" fill="#0B3D91" radius={[4, 4, 0, 0]}>
                        {officers.slice(0, 8).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.efficiency_score >= 90 ? '#059669' : entry.efficiency_score >= 75 ? '#00897B' : '#D97706'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Monthly Efficiency Trend */}
              <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900">GVMC Workforce Efficiency Trend</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setTimeframe('thisWeek')}
                      className={`text-xs px-2.5 py-1 rounded font-semibold ${timeframe === 'thisWeek' ? 'bg-[#0B3D91] text-white' : 'bg-slate-100 text-slate-700'}`}
                    >
                      Week
                    </button>
                    <button
                      onClick={() => setTimeframe('thisMonth')}
                      className={`text-xs px-2.5 py-1 rounded font-semibold ${timeframe === 'thisMonth' ? 'bg-[#0B3D91] text-white' : 'bg-slate-100 text-slate-700'}`}
                    >
                      Month
                    </button>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dashboardData?.historicalTrends[timeframe] || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                      <YAxis domain={[70, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="cityAvg" stroke="#00897B" strokeWidth={3} dot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Smart Recommendations & Alerts */}
        {activeTab === 'recommendations' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Improvement Alerts Summary */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                Active Officer Improvement Alerts
              </h3>
              <div className="space-y-3">
                {officers.filter(o => o.improvement_alerts.length > 0).map((officer) => (
                  <div key={officer.efficiency_id} className="p-4 rounded-xl bg-orange-50/50 border border-orange-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{officer.officer_name}</span>
                      <span className="text-xs px-2 py-0.5 rounded font-bold bg-rose-100 text-rose-800">
                        Score: {officer.efficiency_score}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{officer.department} • {officer.zone}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {officer.improvement_alerts.map((alert, idx) => (
                        <span key={idx} className="text-xs bg-white text-rose-700 px-2 py-0.5 rounded border border-rose-200 font-medium">
                          {alert}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                {officers.filter(o => o.improvement_alerts.length > 0).length === 0 && (
                  <p className="text-sm text-slate-500 py-6 text-center">No active improvement alerts across GVMC staff.</p>
                )}
              </div>
            </div>

            {/* Smart Recommendations Engine */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0B3D91]" />
                Automated Corrective Recommendations
              </h3>
              <div className="space-y-3">
                {officers.flatMap(o => o.recommendations.map(r => ({ ...r, officerName: o.officer_name, dept: o.department }))).map((rec, index) => (
                  <div key={index} className="p-4 rounded-xl bg-blue-50/50 border border-blue-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-sm">{rec.action}</span>
                      <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                        rec.priority === 'Immediate' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {rec.priority} Priority
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">Officer: <strong className="text-slate-800">{rec.officerName}</strong> ({rec.dept})</p>
                    <p className="text-xs text-slate-700 mt-1.5 bg-white p-2 rounded border border-blue-100">{rec.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
