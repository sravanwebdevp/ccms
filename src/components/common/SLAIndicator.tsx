import React from 'react';
import { Clock, AlertTriangle, CheckCircle, Flame } from 'lucide-react';

interface SLAIndicatorProps {
  slaHours: number;
  createdAt: string;
  slaDueDate: string;
  status: string;
  showTimerDetail?: boolean;
}

export const SLAIndicator: React.FC<SLAIndicatorProps> = ({
  slaHours,
  createdAt,
  slaDueDate,
  status,
  showTimerDetail = true
}) => {
  if (status === 'RESOLVED') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold">
        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
        <span>SLA COMPLIANT - RESOLVED</span>
      </div>
    );
  }

  const now = new Date().getTime();
  const due = new Date(slaDueDate).getTime();
  const created = new Date(createdAt).getTime();

  const totalDuration = Math.max(1, due - created);
  const elapsed = now - created;
  const remainingHours = Math.round((due - now) / (1000 * 3600));

  const percentUsed = Math.min(100, Math.max(0, Math.round((elapsed / totalDuration) * 100)));

  const isBreached = now > due || status === 'ESCALATED';
  const isWarning = !isBreached && percentUsed >= 75;

  return (
    <div className="space-y-1">
      {isBreached ? (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-100 text-red-800 border border-red-300 text-xs font-bold animate-pulse">
          <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
          <span>SLA BREACHED ({Math.abs(remainingHours)}h Overdue)</span>
        </div>
      ) : isWarning ? (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold">
          <Flame className="w-3.5 h-3.5 text-amber-600" />
          <span>URGENT: SLA WARNING ({remainingHours}h remaining)</span>
        </div>
      ) : (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
          <Clock className="w-3.5 h-3.5 text-blue-600" />
          <span>SLA ACTIVE ({remainingHours}h remaining of {slaHours}h SLA)</span>
        </div>
      )}

      {showTimerDetail && (
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-1 border border-slate-300">
          <div
            className={`h-full transition-all ${
              isBreached
                ? 'bg-red-600'
                : isWarning
                ? 'bg-amber-500'
                : 'bg-blue-600'
            }`}
            style={{ width: `${percentUsed}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};
