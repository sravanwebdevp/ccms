import React from 'react';
import { SlaRiskLevel, SlaRiskTrend } from '../../types/ccms';
import { TrendingUp, TrendingDown, Minus, AlertCircle, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

interface SlaRiskMeterProps {
  score: number; // 0 - 100
  level: SlaRiskLevel;
  trend?: SlaRiskTrend;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  showTrend?: boolean;
}

export const SlaRiskMeter: React.FC<SlaRiskMeterProps> = ({
  score,
  level,
  trend = 'Stable',
  size = 'md',
  showLabel = true,
  showTrend = true
}) => {
  // Clamp score
  const clampedScore = Math.min(100, Math.max(0, Math.round(score)));

  // Sizing Config
  const dimensionMap = {
    sm: { circleSize: 52, strokeWidth: 5, fontSize: 'text-xs', labelSize: 'text-[9px]' },
    md: { circleSize: 84, strokeWidth: 7, fontSize: 'text-base', labelSize: 'text-[10px]' },
    lg: { circleSize: 110, strokeWidth: 9, fontSize: 'text-xl', labelSize: 'text-xs' },
    xl: { circleSize: 140, strokeWidth: 12, fontSize: 'text-2xl', labelSize: 'text-xs' }
  };

  const { circleSize, strokeWidth, fontSize, labelSize } = dimensionMap[size];
  const radius = (circleSize - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  // Color mappings
  const getColorScheme = (lvl: SlaRiskLevel) => {
    switch (lvl) {
      case 'Low Risk':
        return {
          stroke: '#10B981', // emerald-500
          text: 'text-emerald-700',
          bg: 'bg-emerald-50',
          border: 'border-emerald-300',
          badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
        };
      case 'Moderate Risk':
        return {
          stroke: '#F59E0B', // amber-500
          text: 'text-amber-800',
          bg: 'bg-amber-50',
          border: 'border-amber-300',
          badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
          icon: <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
        };
      case 'High Risk':
        return {
          stroke: '#F97316', // orange-500
          text: 'text-orange-900',
          bg: 'bg-orange-50',
          border: 'border-orange-300',
          badgeBg: 'bg-orange-100 text-orange-950 border-orange-400',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
        };
      case 'Critical Risk':
        return {
          stroke: '#EF4444', // red-500
          text: 'text-red-900',
          bg: 'bg-red-50',
          border: 'border-red-300',
          badgeBg: 'bg-red-100 text-red-950 border-red-400',
          icon: <ShieldAlert className="w-3.5 h-3.5 text-red-600 animate-pulse" />
        };
      default:
        return {
          stroke: '#64748B',
          text: 'text-slate-700',
          bg: 'bg-slate-50',
          border: 'border-slate-300',
          badgeBg: 'bg-slate-100 text-slate-800 border-slate-300',
          icon: null
        };
    }
  };

  const scheme = getColorScheme(level);

  // Trend Icon
  const renderTrendIcon = () => {
    if (trend === 'Increasing') {
      return (
        <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-red-700 bg-red-100 px-1.5 py-0.5 rounded border border-red-300" title="Risk Score Increasing">
          <TrendingUp className="w-3 h-3" />
          <span>Increasing</span>
        </span>
      );
    }
    if (trend === 'Decreasing') {
      return (
        <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-300" title="Risk Score Decreasing">
          <TrendingDown className="w-3 h-3" />
          <span>Decreasing</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300" title="Risk Score Stable">
        <Minus className="w-3 h-3" />
        <span>Stable</span>
      </span>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-1">
      {/* Circular SVG Gauge */}
      <div className="relative inline-flex items-center justify-center">
        <svg width={circleSize} height={circleSize} className="transform -rotate-90 drop-shadow-xs">
          {/* Background Track Circle */}
          <circle
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Risk Score Arc */}
          <circle
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            stroke={scheme.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Text Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
          <span className={`font-black font-mono ${fontSize} ${scheme.text}`}>
            {clampedScore}%
          </span>
          {size !== 'sm' && (
            <span className={`text-[9px] font-bold text-slate-500 tracking-wider uppercase mt-0.5`}>
              Risk
            </span>
          )}
        </div>
      </div>

      {/* Optional Level Label */}
      {showLabel && (
        <div className="flex flex-col items-center space-y-1">
          <span className={`inline-flex items-center gap-1 font-extrabold rounded px-2 py-0.5 border ${labelSize} ${scheme.badgeBg}`}>
            {scheme.icon}
            <span>{level}</span>
          </span>

          {showTrend && renderTrendIcon()}
        </div>
      )}
    </div>
  );
};
