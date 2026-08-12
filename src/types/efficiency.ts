export type OfficerEfficiencyPerformanceLevel = 'Outstanding' | 'Excellent' | 'Good' | 'Needs Improvement' | 'Critical';
export type OfficerEfficiencyTrend = 'Improving' | 'Stable' | 'Declining';

export interface OfficerMetricContribution {
  score: number;       // Raw weighted score points contributed
  maxWeight: number;   // Max weightage (e.g. 30, 25, 15, 15, 10, 5)
  valueLabel: string;  // e.g. "94.2%", "18.5 Hrs", "4.6 / 5.0"
  status: 'High Performance' | 'Satisfactory' | 'Warning' | 'Critical Failure';
  reason: string;
}

export interface OfficerEfficiencyBreakdown {
  complaintResolutionRate: OfficerMetricContribution;   // 30% weight
  slaCompliance: OfficerMetricContribution;             // 25% weight
  averageResolutionTime: OfficerMetricContribution;     // 15% weight
  citizenSatisfaction: OfficerMetricContribution;       // 15% weight
  workloadHandling: OfficerMetricContribution;         // 10% weight
  escalationRate: OfficerMetricContribution;           // 5% weight
}

export interface OfficerEfficiencyRecommendation {
  type: string;
  action: string;
  reason: string;
  priority: 'Immediate' | 'High' | 'Medium' | 'Low';
}

export interface OfficerEfficiencyRecord {
  efficiency_id: string;
  officer_id: string;       // e.g. "GVMC-OFF-402"
  officer_name: string;     // e.g. "Sri K. V. Satyanarayana"
  employee_id: string;
  department: string;       // e.g. "Engineering & Public Works"
  designation: string;      // e.g. "Assistant Executive Engineer"
  zone: string;             // e.g. "Zone 4 - Gajuwaka"
  efficiency_score: number; // 0 - 100
  performance_level: OfficerEfficiencyPerformanceLevel;
  trend: OfficerEfficiencyTrend;
  assigned_count: number;
  resolved_count: number;
  pending_count: number;
  overdue_count: number;
  citizen_rating: number;   // 1.0 - 5.0
  sla_compliance_percent: number; // 0 - 100
  avg_resolution_hours: number;
  escalation_count: number;
  rank_city: number;
  rank_department: number;
  breakdown: OfficerEfficiencyBreakdown;
  improvement_alerts: string[];
  recommendations: OfficerEfficiencyRecommendation[];
  history: Array<{ periodLabel: string; score: number; timeframe: string }>;
  calculated_at: string;
  updated_at: string;
}

export interface OfficerEfficiencyDashboardData {
  totalOfficers: number;
  outstandingOfficersCount: number;
  averageEfficiencyScore: number;
  lowPerformingOfficersCount: number;
  highestSlaCompliance: { officerName: string; percent: number };
  averageCitizenSatisfaction: number;
  officers: OfficerEfficiencyRecord[];
  rankings: Array<{ rank: number; officer_id: string; officer_name: string; department: string; efficiency_score: number; performance_level: string; trend: string }>;
  historicalTrends: {
    today: Array<{ label: string; cityAvg: number }>;
    thisWeek: Array<{ label: string; cityAvg: number }>;
    thisMonth: Array<{ label: string; cityAvg: number }>;
    lastQuarter: Array<{ label: string; cityAvg: number }>;
  };
}
