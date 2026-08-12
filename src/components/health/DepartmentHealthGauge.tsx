import React from 'react';
import { DepartmentHealthStatus, DepartmentHealthTrend } from '../../types/ccms';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface GaugeProps {
  score: number;
  status?: DepartmentHealthStatus;
  trend?: DepartmentHealthTrend;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const DepartmentHealthGauge: React.FC<GaugeProps> = ({
  score,
  status,
  trend,
  size = 'md',
  showDetails = true
}) => {
  // Dimensions based on size
  const strokeWidth = size === 'sm' ? 8 : size === 'lg' ? 14 : 10;
  const radius = size === 'sm' ? 36 : size === 'lg' ? 68 : 50;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Color mapping based on score
  const getColor = (val: number) => {
    if (val >= 90) return { stroke: '#059669', bg: 'bg-emerald-500', text: 'text-emerald-700', badgeBg: 'bg-emerald-100', border: 'border-emerald-200' };
    if (val >= 75) return { stroke: '#10B981', bg: 'bg-teal-500', text: 'text-teal-700', badgeBg: 'bg-teal-100', border: 'border-teal-200' };
    if (val >= 60) return { stroke: '#D97706', bg: 'bg-amber-500', text: 'text-amber-700', badgeBg: 'bg-amber-100', border: 'border-amber-200' };
    if (val >= 40) return { stroke: '#EA580C', bg: 'bg-orange-500', text: 'text-orange-700', badgeBg: 'bg-orange-100', border: 'border-orange-200' };
    return { stroke: '#DC2626', bg: 'bg-rose-600', text: 'text-rose-700', badgeBg: 'bg-rose-100', border: 'border-rose-200' };
  };

  const colors = getColor(score);

  const renderTrendIcon = () => {
    if (trend === 'Improving') {
      return <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200"><TrendingUp className="w-3 h-3" /> ⬆ Improving</span>;
    }
    if (trend === 'Declining') {
      return <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200"><TrendingDown className="w-3 h-3" /> ⬇ Declining</span>;
    }
    return <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200"><Minus className="w-3 h-3" /> ➡ Stable</span>;
  };

  const svgSize = (radius + strokeWidth) * 2;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative inline-flex items-center justify-center">
        <svg width={svgSize} height={svgSize} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className={`font-black ${size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl'} text-slate-900 tracking-tight`}>
            {score}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            / 100
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="mt-2 text-center flex flex-col items-center gap-1">
          {status && (
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${colors.badgeBg} ${colors.text} ${colors.border}`}>
              {status}
            </span>
          )}
          {trend && <div className="mt-0.5">{renderTrendIcon()}</div>}
        </div>
      )}
    </div>
  );
};
