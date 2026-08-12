import React from 'react';
import { AlertOctagon, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface PriorityBadgeProps {
  score?: number;
  level?: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  score,
  level,
  showScore = true,
  size = 'md'
}) => {
  // Determine effective level if score is provided
  let effectiveLevel = level || 'Low';
  if (score !== undefined) {
    if (score >= 81) effectiveLevel = 'Critical';
    else if (score >= 61) effectiveLevel = 'High';
    else if (score >= 31) effectiveLevel = 'Medium';
    else effectiveLevel = 'Low';
  }

  const normalized = effectiveLevel.toString().toLowerCase();

  let bgColor = 'bg-emerald-50 text-emerald-900 border-emerald-300';
  let badgeIcon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />;
  let label = 'Low Priority';

  if (normalized === 'critical' || (score !== undefined && score >= 81)) {
    bgColor = 'bg-red-50 text-red-950 border-red-300';
    badgeIcon = <AlertOctagon className="w-3.5 h-3.5 text-red-700" />;
    label = 'CRITICAL PRIORITY';
  } else if (normalized === 'high' || (score !== undefined && score >= 61)) {
    bgColor = 'bg-amber-50 text-amber-950 border-amber-300';
    badgeIcon = <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />;
    label = 'HIGH PRIORITY';
  } else if (normalized === 'medium' || (score !== undefined && score >= 31)) {
    bgColor = 'bg-yellow-50 text-yellow-950 border-yellow-300';
    badgeIcon = <ShieldAlert className="w-3.5 h-3.5 text-yellow-700" />;
    label = 'MEDIUM PRIORITY';
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3 py-1.5 text-sm gap-2 font-bold'
  }[size];

  return (
    <span className={`inline-flex items-center rounded-full font-bold border ${bgColor} ${sizeClasses} shadow-2xs`}>
      {badgeIcon}
      <span>{label}</span>
      {showScore && score !== undefined && (
        <span className="ml-1 pl-1.5 border-l border-current/20 font-black">
          {score}/100
        </span>
      )}
    </span>
  );
};
