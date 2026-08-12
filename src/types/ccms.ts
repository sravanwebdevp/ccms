export type UserRole = 'citizen' | 'officer' | 'supervisor' | 'commissioner';

export type SLAStatus = 'COMPLIANT' | 'WARNING' | 'BREACHED' | 'RESOLVED';

export type GrievancePriority = 'Standard' | 'Medium' | 'High' | 'Emergency';

export interface CitizenCharterRule {
  id: string;
  serviceName: string;
  category: string;
  department: string;
  slaHours: number;
  designatedOfficer: string;
  appellateOfficer: string;
  requiredDocuments: string[];
  feeAmount: number;
}

export interface GrievanceTimelineEvent {
  id: string;
  status: string;
  title: string;
  description: string;
  actor: string;
  actorRole: string;
  timestamp: string;
  proofImageUrl?: string;
  locationDetails?: string;
}

export interface AIComplaintAnalysis {
  department: string;
  category: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  keywords: string[];
  confidence: number;
  analysis_timestamp: string;
}

export interface Grievance {
  id: string; // e.g. GVMC-2026-89412
  title?: string;
  citizenName: string;
  citizenMobile: string;
  citizenEmail?: string;
  category: string;
  subCategory: string;
  department: string;
  zone: string; // e.g. Zone 1 - Visakhapatnam North, Zone 4 - Gajuwaka
  wardNo: number; // 1 to 98
  address: string;
  description: string;
  createdAt: string; // ISO String
  slaHours: number;
  slaDueDate: string; // ISO String
  status: 'SUBMITTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'INSPECTION' | 'RESOLVED' | 'REJECTED' | 'ESCALATED';
  priority: GrievancePriority;
  assignedOfficerName: string;
  assignedOfficerRole: string;
  assignedOfficerContact: string;
  timeline: GrievanceTimelineEvent[];
  attachmentUrl?: string;
  resolutionNotes?: string;
  resolutionPhotoUrl?: string;
  citizenRating?: number;
  citizenFeedback?: string;
  escalatedToSupervisor?: boolean;

  // AI Complaint Categorization Engine Fields
  ai_department?: string;
  ai_category?: string;
  ai_severity?: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  ai_priority?: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  ai_keywords?: string[];
  ai_confidence?: number;
  analysis_timestamp?: string;

  // AI Complaint Prioritization Engine Fields
  priority_score?: number; // 0 - 100
  priority_level?: 'Low' | 'Medium' | 'High' | 'Critical';
  priority_reason?: string[];
  priority_generated_at?: string;
}

export type EarlyWarningRiskLevel = 'Safe' | 'Attention' | 'Warning' | 'Critical' | 'SLA Violated';

export interface EarlyWarningItem {
  warning_id: string;
  complaint_id: string;
  title: string;
  citizen_name: string;
  department: string;
  zone: string;
  wardNo: number;
  assigned_officer: string;
  assigned_officer_role: string;
  priority: GrievancePriority;
  priority_score: number;
  remaining_hours: number;
  risk_level: EarlyWarningRiskLevel;
  status: Grievance['status'];
  escalation_level: 'Officer' | 'Supervisor' | 'Commissioner';
  recommended_action: string;
  recommendation_reason: string;
  warning_generated_at: string;
  notification_sent: boolean;
  resolved: boolean;
  sla_due_date: string;
  timeline: GrievanceTimelineEvent[];
}

export interface EarlyWarningKPIs {
  totalActiveComplaints: number;
  complaintsNearSLA: number; // 6 to 24 hours
  criticalComplaints: number; // < 6 hours
  slaViolationsToday: number;
  escalatedComplaints: number;
  resolvedBeforeSLA: number;
}

export interface DepartmentWarningSummary {
  department: string;
  total: number;
  critical: number;
  warning: number;
  attention: number;
  violated: number;
}

export interface PriorityCalculationRequest {
  complaintId?: string;
  category?: string;
  department?: string;
  location?: string;
  description?: string;
  severity?: 'Low' | 'Medium' | 'High' | 'Critical' | string;
  keywords?: string[];
  createdAt?: string;
  slaHours?: number;
  userRole?: UserRole;
}

export interface PriorityCalculationResult {
  score: number;
  level: 'Low' | 'Medium' | 'High' | 'Critical';
  reasons: string[];
  breakdown: {
    severityScore: number; // Max 35
    locationScore: number; // Max 20
    categoryScore: number; // Max 15
    publicImpactScore: number; // Max 10
    repeatComplaintScore: number; // Max 10
    slaTimeScore: number; // Max 10
  };
  generated_at: string;
}

export interface PriorityStatistics {
  total: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  averageScore: number;
  distributionPercentage: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

export interface ZoneSummary {
  zoneId: string;
  zoneName: string;
  totalWards: number;
  totalComplaints: number;
  resolvedComplaints: number;
  slaCompliantPercentage: number;
  pendingBreached: number;
  zonalCommissioner: string;
}

export type SlaRiskLevel = 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Critical Risk';
export type SlaRiskTrend = 'Increasing' | 'Stable' | 'Decreasing';

export interface FactorContribution {
  score: number; // Raw points contributed
  maxWeight: number; // Out of factor weight (30, 20, 15, 15, 10, 10)
  level: 'Low' | 'Medium' | 'High' | 'Critical';
  reason: string;
}

export interface RiskFactorBreakdown {
  remainingSlaTime: FactorContribution;      // 30% weight
  complaintPriority: FactorContribution;     // 20% weight
  officerWorkload: FactorContribution;       // 15% weight
  departmentPerformance: FactorContribution; // 15% weight
  complaintProgress: FactorContribution;     // 10% weight
  historicalResolutionTrends: FactorContribution; // 10% weight
}

export type RiskRecommendationType =
  | 'Assign Additional Officer'
  | 'Escalate Complaint'
  | 'Increase Priority'
  | 'Immediate Site Visit'
  | 'Reassign Department'
  | 'Increase Monitoring';

export interface RiskRecommendation {
  type: RiskRecommendationType;
  action: string;
  reason: string;
}

export interface SlaRiskAssessment {
  risk_id: string;
  complaint_id: string;
  risk_score: number; // 0-100
  risk_level: SlaRiskLevel;
  risk_trend: SlaRiskTrend;
  breakdown: RiskFactorBreakdown;
  recommendation: RiskRecommendation;
  title: string;
  citizen_name: string;
  department: string;
  zone: string;
  wardNo: number;
  assigned_officer: string;
  assigned_officer_role: string;
  status: Grievance['status'];
  priority: GrievancePriority;
  remaining_hours: number;
  sla_due_date: string;
  generated_at: string;
  updated_at: string;
  history?: Array<{ timestamp: string; score: number; level: SlaRiskLevel }>;
}

export interface DepartmentRiskSummary {
  department: string;
  avgScore: number;
  criticalCount: number;
  highCount: number;
  moderateCount: number;
  lowCount: number;
  totalCount: number;
}

export interface OfficerRiskSummary {
  officerName: string;
  department: string;
  activeCount: number;
  avgRiskScore: number;
  highRiskCount: number;
  criticalRiskCount: number;
}

export interface SlaRiskStatistics {
  totalMonitored: number;
  lowRiskCount: number;
  moderateRiskCount: number;
  highRiskCount: number;
  criticalRiskCount: number;
  avgRiskScore: number;
  departmentRiskSummaries: DepartmentRiskSummary[];
  officerRiskSummaries: OfficerRiskSummary[];
  riskTrendOverTime: Array<{ time: string; low: number; moderate: number; high: number; critical: number; avgScore: number }>;
  monthlySlaRiskAnalysis: Array<{ month: string; lowPercent: number; moderatePercent: number; highPercent: number; criticalPercent: number }>;
}

export type DepartmentHealthStatus = 'Excellent' | 'Good' | 'Average' | 'Needs Improvement' | 'Critical';
export type DepartmentHealthTrend = 'Improving' | 'Stable' | 'Declining';

export interface HealthMetricContribution {
  score: number;       // Raw weighted score points contributed
  maxWeight: number;   // Max weightage (e.g. 30, 25, 15, 10, 10, 5, 5)
  valueLabel: string;  // e.g. "92.4%", "18.5 Hrs", "4.6 / 5.0"
  status: 'High Performance' | 'Satisfactory' | 'Warning' | 'Critical Failure';
  reason: string;
}

export interface DepartmentHealthBreakdown {
  slaCompliance: HealthMetricContribution;             // 30% weight
  complaintResolutionRate: HealthMetricContribution;   // 25% weight
  citizenSatisfaction: HealthMetricContribution;       // 15% weight
  averageResolutionTime: HealthMetricContribution;     // 10% weight
  pendingComplaintRatio: HealthMetricContribution;     // 10% weight
  repeatComplaintRate: HealthMetricContribution;       // 5% weight
  criticalComplaintHandling: HealthMetricContribution; // 5% weight
}

export interface DepartmentHealthRecommendation {
  type: string;
  action: string;
  reason: string;
  priority: 'Immediate' | 'High' | 'Medium';
}

export interface DepartmentHealthRecord {
  health_id: string;
  department_id: string;
  department_name: string;
  health_score: number; // 0-100
  health_status: DepartmentHealthStatus;
  trend: DepartmentHealthTrend;
  totalComplaints: number;
  resolvedComplaints: number;
  pendingComplaints: number;
  criticalComplaints: number;
  slaCompliancePercent: number;
  citizenSatisfactionRating: number; // 1.0 - 5.0
  avgResolutionHours: number;
  repeatComplaintPercent: number;
  breakdown: DepartmentHealthBreakdown;
  lowHealthAlerts: string[];
  recommendations: DepartmentHealthRecommendation[];
  calculated_at: string;
  updated_at: string;
}

export interface DepartmentHealthHistoryPoint {
  timeframe: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
  periodLabel: string;
  score: number;
  status: DepartmentHealthStatus;
  slaPercent: number;
  resolutionTimeHours: number;
}

export interface DepartmentHealthDashboardData {
  overallCityHealthScore: number;
  bestPerformingDepartment: { name: string; score: number };
  lowestPerformingDepartment: { name: string; score: number };
  averageSlaCompliance: number;
  departmentsAbove90Count: number;
  departmentsBelow60Count: number;
  totalDepartmentsCount: number;
  departments: DepartmentHealthRecord[];
  rankings: Array<{ rank: number; department_name: string; health_score: number; health_status: DepartmentHealthStatus; trend: DepartmentHealthTrend }>;
  timeframeTrends: {
    daily: Array<{ label: string; cityAvg: number; [deptName: string]: any }>;
    weekly: Array<{ label: string; cityAvg: number; [deptName: string]: any }>;
    monthly: Array<{ label: string; cityAvg: number; [deptName: string]: any }>;
    quarterly: Array<{ label: string; cityAvg: number; [deptName: string]: any }>;
  };
}

export interface AIInsightData {
  executiveSummary: string;
  keyBottlenecks: string[];
  predictiveBreachRisk: Array<{
    department: string;
    riskLevel: 'High' | 'Medium' | 'Low';
    expectedBreaches: number;
    primaryWard: string;
  }>;
  recommendedActions: string[];
}
