export type DepartmentPerformanceStatus = 'Excellent' | 'Good' | 'Average' | 'Needs Improvement' | 'Critical';

export interface DepartmentPerformanceRecord {
  performance_id: string;
  department_id: string;
  department_name: string;
  department_head: string;
  month: string;
  year: number;
  total_complaints: number;
  resolved_complaints: number;
  pending_complaints: number;
  overdue_complaints: number;
  average_resolution_time_hours: number;
  sla_compliance_percent: number;
  citizen_satisfaction: number; // 0 to 5.0
  performance_score: number; // 0 to 100
  status: DepartmentPerformanceStatus;
  efficiency_index: number; // %
  service_availability: number; // %
  ward_zone_coverage?: string;
  created_at: string;
  updated_at: string;
}

export interface DepartmentPerformanceKPIs {
  totalDepartments: number;
  bestPerformingDepartment: {
    name: string;
    score: number;
    sla: number;
  };
  averageSlaCompliance: {
    value: number; // %
    trend: 'up' | 'down';
    changePercent: number;
  };
  averageResolutionTimeHours: {
    value: number; // hours
    trend: 'up' | 'down';
    changeHours: number;
  };
  citizenSatisfactionRating: {
    value: number; // e.g. 4.65
    trend: 'up' | 'down';
    changeVal: number;
  };
  departmentsRequiringAttention: {
    count: number;
    criticalList: string[];
  };
}

export interface DepartmentFilterState {
  department: string;
  wardZone: string;
  dateRange: string;
  complaintCategory: string;
  performanceLevel: string;
  priority: string;
}

export interface DepartmentScorecard {
  departmentId: string;
  departmentName: string;
  overallScore: number;
  complaintResolutionRate: number; // %
  slaComplianceRate: number; // %
  citizenFeedbackScore: number; // % or 0-100 equivalent
  efficiencyIndex: number; // %
  serviceAvailability: number; // %
}

export interface TopPerformer {
  rank: number;
  departmentId: string;
  departmentName: string;
  departmentHead: string;
  performanceScore: number;
  slaCompliance: number;
  achievementBadge: string;
  highlightText: string;
}

export interface LowPerformer {
  rank: number;
  departmentId: string;
  departmentName: string;
  departmentHead: string;
  performanceScore: number;
  slaCompliance: number;
  overdueCount: number;
  interventionReasons: string[];
  suggestedAction: string;
}

export interface AIPerformanceInsightItem {
  id: string;
  departmentName: string;
  type: 'positive' | 'warning' | 'critical' | 'informational';
  title: string;
  insightText: string;
  impactScore: string;
  recommendedDirective: string;
}

export interface OfficerPerformanceSummary {
  officerId: string;
  officerName: string;
  designation: string;
  wardNo: number;
  assignedComplaints: number;
  resolvedComplaints: number;
  slaBreached: number;
  satisfactionRating: number;
}

export interface CitizenFeedbackItem {
  id: string;
  citizenName: string;
  wardNo: number;
  rating: number; // 1 to 5
  comment: string;
  category: string;
  date: string;
}

export interface RecentDepartmentActivity {
  id: string;
  timestamp: string;
  activityType: string;
  description: string;
  officerName: string;
  status: string;
}

export interface DepartmentDetailsData {
  department: DepartmentPerformanceRecord;
  scorecard: DepartmentScorecard;
  monthlyStats: {
    month: string;
    received: number;
    resolved: number;
    slaPercent: number;
  }[];
  complaintCategories: {
    categoryName: string;
    total: number;
    resolved: number;
    slaPercent: number;
    avgHours: number;
  }[];
  officerPerformance: OfficerPerformanceSummary[];
  citizenFeedback: CitizenFeedbackItem[];
  recentActivities: RecentDepartmentActivity[];
  performanceTrendData: {
    month: string;
    score: number;
    sla: number;
    satisfaction: number;
  }[];
}

export interface AnalyticsTrendData {
  departmentComparison: {
    department: string;
    score: number;
    sla: number;
    satisfaction: number;
  }[];
  slaComplianceTrend: {
    month: string;
    [departmentKey: string]: string | number;
  }[];
  complaintResolutionTrend: {
    month: string;
    received: number;
    resolved: number;
    pending: number;
  }[];
  citizenSatisfactionDistribution: {
    ratingRange: string;
    percentage: number;
    count: number;
  }[];
  monthlyPerformanceTrend: {
    month: string;
    overallAvgScore: number;
    targetScore: number;
  }[];
  departmentRanking: {
    rank: number;
    department: string;
    score: number;
  }[];
}
