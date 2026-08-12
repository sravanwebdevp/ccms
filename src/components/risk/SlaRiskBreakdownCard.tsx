import React from 'react';
import { SlaRiskAssessment, FactorContribution } from '../../types/ccms';
import { SlaRiskMeter } from './SlaRiskMeter';
import {
  Clock,
  AlertTriangle,
  UserCheck,
  Building2,
  Activity,
  History,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  UserPlus,
  Compass,
  Layers,
  ChevronRight
} from 'lucide-react';

interface SlaRiskBreakdownCardProps {
  assessment: SlaRiskAssessment;
  onEscalate?: (assessment: SlaRiskAssessment) => void;
  onReassign?: (assessment: SlaRiskAssessment) => void;
  onSiteVisit?: (assessment: SlaRiskAssessment) => void;
  onIncreasePriority?: (assessment: SlaRiskAssessment) => void;
}

export const SlaRiskBreakdownCard: React.FC<SlaRiskBreakdownCardProps> = ({
  assessment,
  onEscalate,
  onReassign,
  onSiteVisit,
  onIncreasePriority
}) => {
  const { breakdown, recommendation } = assessment;

  // Render Factor Progress Row
  const renderFactorRow = (
    label: string,
    factor: FactorContribution,
    icon: React.ReactNode,
    maxWeight: number
  ) => {
    const percent = Math.round((factor.score / maxWeight) * 100);

    let progressColor = 'bg-emerald-500';
    let textBadge = 'bg-emerald-100 text-emerald-900 border-emerald-300';
    if (factor.level === 'Critical') {
      progressColor = 'bg-red-600';
      textBadge = 'bg-red-100 text-red-950 border-red-400 font-bold';
    } else if (factor.level === 'High') {
      progressColor = 'bg-orange-500';
      textBadge = 'bg-orange-100 text-orange-950 border-orange-400 font-bold';
    } else if (factor.level === 'Medium') {
      progressColor = 'bg-amber-500';
      textBadge = 'bg-amber-100 text-amber-900 border-amber-300';
    }

    return (
      <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            {icon}
            <span>{label}</span>
            <span className="text-[10px] text-slate-500 font-normal">({maxWeight}% Weight)</span>
          </div>

          <div className="flex items-center gap-2 font-mono">
            <span className="font-bold text-slate-900">
              {factor.score}/{maxWeight} pts
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded border uppercase ${textBadge}`}>
              {factor.level}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full ${progressColor} transition-all duration-500`}
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        {/* Reason explanation */}
        <p className="text-[11px] text-slate-600 pt-0.5 leading-tight">{factor.reason}</p>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border-2 border-slate-300 shadow-md p-5 space-y-5">
      {/* Top Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-blue-900 text-white rounded">
              {assessment.complaint_id}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Ward {assessment.wardNo} • {assessment.zone} Zone
            </span>
          </div>
          <h3 className="font-extrabold text-base text-slate-900 leading-snug">{assessment.title}</h3>
          <div className="text-xs text-slate-600 flex items-center gap-2">
            <span className="font-semibold text-slate-800">{assessment.department}</span>
            <span>•</span>
            <span>Officer: <strong>{assessment.assigned_officer}</strong></span>
          </div>
        </div>

        {/* Circular Gauge */}
        <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
          <SlaRiskMeter
            score={assessment.risk_score}
            level={assessment.risk_level}
            trend={assessment.risk_trend}
            size="md"
          />
        </div>
      </div>

      {/* Smart Recommendation Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-blue-900/10 border-2 border-amber-500/40 rounded-lg p-4 space-y-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5 font-extrabold text-amber-950 text-xs uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-600 fill-amber-500" />
            Predictive AI Smart Recommendation
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-500 text-slate-950 rounded uppercase">
            {recommendation.type}
          </span>
        </div>

        <div className="font-black text-sm text-slate-900">{recommendation.action}</div>
        <p className="text-xs text-slate-700 leading-relaxed">{recommendation.reason}</p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap gap-2">
          {onEscalate && (
            <button
              onClick={() => onEscalate(assessment)}
              className="px-3 py-1.5 bg-red-800 hover:bg-red-900 text-white font-bold text-xs rounded shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <ArrowUpRight className="w-3.5 h-3.5" /> Escalate Complaint
            </button>
          )}

          {onReassign && (
            <button
              onClick={() => onReassign(assessment)}
              className="px-3 py-1.5 bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs rounded shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" /> Reassign Officer
            </button>
          )}

          {onSiteVisit && (
            <button
              onClick={() => onSiteVisit(assessment)}
              className="px-3 py-1.5 bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs rounded shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" /> Dispatch Site Visit
            </button>
          )}

          {onIncreasePriority && (
            <button
              onClick={() => onIncreasePriority(assessment)}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" /> Bump Priority
            </button>
          )}
        </div>
      </div>

      {/* 6-Factor Risk Breakdown Section */}
      <div className="space-y-3">
        <div className="flex justify-between items-center border-b border-slate-200 pb-1">
          <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
            Operational Factor Breakdown (100% Total Weightage)
          </h4>
          <span className="text-[11px] font-mono text-slate-500">
            Total Score: <strong>{assessment.risk_score}/100</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {renderFactorRow('1. Remaining SLA Time', breakdown.remainingSlaTime, <Clock className="w-3.5 h-3.5 text-blue-900" />, 30)}
          {renderFactorRow('2. Complaint Priority', breakdown.complaintPriority, <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />, 20)}
          {renderFactorRow('3. Officer Workload', breakdown.officerWorkload, <UserCheck className="w-3.5 h-3.5 text-indigo-600" />, 15)}
          {renderFactorRow('4. Department Performance', breakdown.departmentPerformance, <Building2 className="w-3.5 h-3.5 text-teal-700" />, 15)}
          {renderFactorRow('5. Complaint Progress', breakdown.complaintProgress, <Activity className="w-3.5 h-3.5 text-emerald-600" />, 10)}
          {renderFactorRow('6. Historical Resolution Trends', breakdown.historicalResolutionTrends, <History className="w-3.5 h-3.5 text-slate-700" />, 10)}
        </div>
      </div>
    </div>
  );
};
