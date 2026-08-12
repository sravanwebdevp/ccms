import React, { useState } from 'react';
import { PriorityBadge } from './PriorityBadge';
import { Grievance } from '../../types/ccms';
import { Zap, RefreshCw, AlertCircle, Info, Shield, CheckCircle2, MapPin, Users, History, Clock } from 'lucide-react';

interface PriorityScoreCardProps {
  grievance: Grievance;
  userRole?: 'citizen' | 'officer' | 'supervisor' | 'commissioner';
  onPriorityRecalculated?: (updated: Grievance) => void;
}

export const PriorityScoreCard: React.FC<PriorityScoreCardProps> = ({
  grievance,
  userRole = 'citizen',
  onPriorityRecalculated
}) => {
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [recalculatingSuccess, setRecalculatingSuccess] = useState(false);

  const score = grievance.priority_score ?? 75;
  const level = grievance.priority_level || (score >= 81 ? 'Critical' : score >= 61 ? 'High' : score >= 31 ? 'Medium' : 'Low');
  const reasons = grievance.priority_reason || [
    'AI Severity Categorization active',
    'Location importance evaluated by ward density',
    'Public safety & essential utility service priority'
  ];

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    setRecalculatingSuccess(false);
    try {
      const response = await fetch('/api/priority/recalculate', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaintId: grievance.id,
          userRole
        })
      });
      const data = await response.json();
      if (data.success && data.priority_score !== undefined) {
        setRecalculatingSuccess(true);
        setTimeout(() => setRecalculatingSuccess(false), 3000);
        if (onPriorityRecalculated) {
          onPriorityRecalculated({
            ...grievance,
            priority_score: data.priority_score,
            priority_level: data.priority_level,
            priority_reason: data.reasons,
            priority_generated_at: data.generated_at
          });
        }
      }
    } catch (err) {
      console.error('Error recalculating priority score:', err);
    } finally {
      setIsRecalculating(false);
    }
  };

  const isOfficerOrAdmin = ['officer', 'supervisor', 'commissioner'].includes(userRole);

  return (
    <div className="bg-white rounded-lg border-2 border-blue-900 shadow-xs p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-900 text-white rounded-lg">
            <Zap className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span>AI Prioritization Engine</span>
              <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-900 font-extrabold rounded-full border border-blue-300">
                Score: {score} / 100
              </span>
            </h3>
            <p className="text-[11px] text-slate-500">
              Multi-criteria explainable business rules algorithm
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <PriorityBadge score={score} level={level} size="lg" />

          {isOfficerOrAdmin && (
            <button
              onClick={handleRecalculate}
              disabled={isRecalculating}
              title="Recalculate complaint priority based on latest SLA, repeat count & location data"
              className="px-3 py-1.5 bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold rounded flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRecalculating ? 'animate-spin' : ''}`} />
              <span>{isRecalculating ? 'Evaluating...' : 'Recalculate Priority'}</span>
            </button>
          )}
        </div>
      </div>

      {recalculatingSuccess && (
        <div className="p-2.5 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs rounded flex items-center gap-2 font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Priority score and explainable reasons recalculated successfully by municipal algorithm.</span>
        </div>
      )}

      {/* Progress Bar Gauge */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <span>Priority Urgency Meter</span>
          <span className={`font-extrabold ${
            score >= 81 ? 'text-red-700' : score >= 61 ? 'text-amber-700' : score >= 31 ? 'text-yellow-700' : 'text-emerald-700'
          }`}>
            {score >= 81 ? 'CRITICAL (Immediate Action Required)' :
             score >= 61 ? 'HIGH (Fast Track SLA Queue)' :
             score >= 31 ? 'MEDIUM (Standard Municipal Queue)' : 'LOW (Routine Service)'}
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5 flex">
          <div
            style={{ width: `${score}%` }}
            className={`h-full rounded-full transition-all duration-500 ${
              score >= 81 ? 'bg-gradient-to-r from-red-500 to-red-700' :
              score >= 61 ? 'bg-gradient-to-r from-amber-500 to-orange-600' :
              score >= 31 ? 'bg-gradient-to-r from-yellow-400 to-amber-500' :
              'bg-gradient-to-r from-emerald-400 to-teal-600'
            }`}
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-0.5">
          <span>0 (Low)</span>
          <span>30 (Medium)</span>
          <span>60 (High)</span>
          <span>80 (Critical)</span>
          <span>100</span>
        </div>
      </div>

      {/* Explainable AI Reasons Breakdown */}
      <div className="space-y-2 pt-1">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-blue-900" />
          <span>Explainable AI Priority Breakdown Reasons:</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {reasons.map((reason, index) => (
            <div key={index} className="p-2.5 bg-slate-50 border border-slate-200 rounded flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-900 mt-1.5 shrink-0" />
              <span className="text-slate-800 font-medium leading-tight">{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Criteria Weightage Summary */}
      <div className="p-3 bg-blue-50/70 rounded border border-blue-200 text-[11px] text-blue-950 grid grid-cols-3 md:grid-cols-6 gap-2 text-center font-medium">
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">Severity</span>
          <strong className="text-blue-900">35% Weight</strong>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">Location</span>
          <strong className="text-blue-900">20% Weight</strong>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">Category</span>
          <strong className="text-blue-900">15% Weight</strong>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">Public Impact</span>
          <strong className="text-blue-900">10% Weight</strong>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">Repeat History</span>
          <strong className="text-blue-900">10% Weight</strong>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-500 block text-[10px]">SLA Remaining</span>
          <strong className="text-blue-900">10% Weight</strong>
        </div>
      </div>
    </div>
  );
};
