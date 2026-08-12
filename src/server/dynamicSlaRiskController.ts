import { Grievance, SlaRiskAssessment, SlaRiskLevel, SlaRiskTrend, RiskFactorBreakdown, RiskRecommendation, SlaRiskStatistics, DepartmentRiskSummary, OfficerRiskSummary } from '../types/ccms.js';
import { MOCK_GRIEVANCES } from '../data/gvmcData.js';

// In-memory store for Risk Assessments
export const slaRiskStore: Map<string, SlaRiskAssessment> = new Map();

// Helper: Calculate Remaining Hours
function getRemainingHours(dueDateIso: string): number {
  const due = new Date(dueDateIso).getTime();
  const now = Date.now();
  const diffMs = due - now;
  return Math.round((diffMs / (1000 * 60 * 60)) * 10) / 10;
}

// Department SLA Performance Reference Data (%)
const DEPARTMENT_PERFORMANCE_MAP: Record<string, number> = {
  'Water Supply & Sewerage': 72,
  'Water Works Division': 74,
  'Public Health & Sanitation': 88,
  'Street Lighting & Electrical': 94,
  'Town Planning & Building': 68,
  'Engineering & Public Works': 78,
  'General Administration': 91,
  'Taxation & Revenue': 85
};

// Calculate Risk Score & Breakdown
export function calculateSlaRisk(g: Grievance): SlaRiskAssessment {
  const remainingHours = getRemainingHours(g.slaDueDate);
  const status = g.status;
  const isResolved = status === 'RESOLVED';

  if (isResolved) {
    const breakdownResolved: RiskFactorBreakdown = {
      remainingSlaTime: { score: 0, maxWeight: 30, level: 'Low', reason: 'Grievance resolved successfully within timeline.' },
      complaintPriority: { score: 0, maxWeight: 20, level: 'Low', reason: 'Grievance resolved.' },
      officerWorkload: { score: 0, maxWeight: 15, level: 'Low', reason: 'Case closed.' },
      departmentPerformance: { score: 0, maxWeight: 15, level: 'Low', reason: 'Target achieved.' },
      complaintProgress: { score: 0, maxWeight: 10, level: 'Low', reason: 'Work 100% completed.' },
      historicalResolutionTrends: { score: 0, maxWeight: 10, level: 'Low', reason: 'Completed.' }
    };

    return {
      risk_id: `RISK-${g.id}`,
      complaint_id: g.id,
      risk_score: 0,
      risk_level: 'Low Risk',
      risk_trend: 'Decreasing',
      breakdown: breakdownResolved,
      recommendation: {
        type: 'Increase Monitoring',
        action: 'Archive & Quality Inspection',
        reason: 'Grievance resolved within SLA window. No risk of breach.'
      },
      title: g.title || `${g.category} - ${g.subCategory}`,
      citizen_name: g.citizenName,
      department: g.department,
      zone: g.zone,
      wardNo: g.wardNo,
      assigned_officer: g.assignedOfficerName,
      assigned_officer_role: g.assignedOfficerRole,
      status: g.status,
      priority: g.priority,
      remaining_hours: remainingHours,
      sla_due_date: g.slaDueDate,
      generated_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      history: []
    };
  }

  // 1. Remaining SLA Time (30% weight)
  let timeScore = 0;
  let timeLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let timeReason = '';

  if (remainingHours < 0) {
    timeScore = 30;
    timeLevel = 'Critical';
    timeReason = `SLA deadline crossed by ${Math.abs(remainingHours)} hours (100% time risk).`;
  } else if (remainingHours <= 6) {
    timeScore = 28;
    timeLevel = 'Critical';
    timeReason = `Under 6 hours remaining (${remainingHours}h left). Urgent intervention required.`;
  } else if (remainingHours <= 24) {
    timeScore = 20;
    timeLevel = 'High';
    timeReason = `Between 6 and 24 hours remaining (${remainingHours}h left). Approaching deadline.`;
  } else if (remainingHours <= 48) {
    timeScore = 12;
    timeLevel = 'Medium';
    timeReason = `Between 24 and 48 hours remaining (${remainingHours}h left). Moderate window.`;
  } else {
    timeScore = 4;
    timeLevel = 'Low';
    timeReason = `SLA timer well within safe parameters (${remainingHours}h remaining).`;
  }

  // 2. Complaint Priority (20% weight)
  let priorityScore = 0;
  let priorityLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let priorityReason = '';

  if (g.priority === 'Emergency') {
    priorityScore = 20;
    priorityLevel = 'Critical';
    priorityReason = 'Emergency severity level requires high-velocity field response.';
  } else if (g.priority === 'High') {
    priorityScore = 15;
    priorityLevel = 'High';
    priorityReason = 'High public impact grievance category.';
  } else if (g.priority === 'Medium') {
    priorityScore = 9;
    priorityLevel = 'Medium';
    priorityReason = 'Standard municipal priority tier.';
  } else {
    priorityScore = 4;
    priorityLevel = 'Low';
    priorityReason = 'Low urgency routine maintenance category.';
  }

  // 3. Officer Workload (15% weight)
  // Calculate active workload of assigned officer across store
  let officerActiveCount = 1;
  MOCK_GRIEVANCES.forEach(mock => {
    if (mock.assignedOfficerName === g.assignedOfficerName && mock.status !== 'RESOLVED') {
      officerActiveCount++;
    }
  });

  let workloadScore = 0;
  let workloadLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let workloadReason = '';

  if (officerActiveCount >= 8) {
    workloadScore = 15;
    workloadLevel = 'Critical';
    workloadReason = `Officer ${g.assignedOfficerName} handles heavy active load (${officerActiveCount} active tasks).`;
  } else if (officerActiveCount >= 5) {
    workloadScore = 11;
    workloadLevel = 'High';
    workloadReason = `Officer has ${officerActiveCount} active complaints assigned.`;
  } else if (officerActiveCount >= 3) {
    workloadScore = 7;
    workloadLevel = 'Medium';
    workloadReason = `Officer handles moderate load (${officerActiveCount} active tasks).`;
  } else {
    workloadScore = 3;
    workloadLevel = 'Low';
    workloadReason = `Officer has light active workload (${officerActiveCount} tasks).`;
  }

  // 4. Department Performance (15% weight)
  const deptPerformance = DEPARTMENT_PERFORMANCE_MAP[g.department] || 80;
  let deptScore = 0;
  let deptLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let deptReason = '';

  if (deptPerformance < 70) {
    deptScore = 15;
    deptLevel = 'Critical';
    deptReason = `${g.department} currently operates below target SLA resolution rates (${deptPerformance}%).`;
  } else if (deptPerformance < 80) {
    deptScore = 11;
    deptLevel = 'High';
    deptReason = `${g.department} has moderate historical SLA bottleneck history (${deptPerformance}%).`;
  } else if (deptPerformance < 90) {
    deptScore = 6;
    deptLevel = 'Medium';
    deptReason = `${g.department} maintains standard resolution rate (${deptPerformance}%).`;
  } else {
    deptScore = 2;
    deptLevel = 'Low';
    deptReason = `${g.department} is a top performing municipal wing (${deptPerformance}% SLA adherence).`;
  }

  // 5. Complaint Progress (10% weight)
  let progressScore = 0;
  let progressLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let progressReason = '';

  const statusStr = (status as string) || 'SUBMITTED';

  if (statusStr === 'SUBMITTED' || statusStr === 'REOPENED') {
    progressScore = 10;
    progressLevel = 'High';
    progressReason = statusStr === 'REOPENED' ? 'Citizen reopened dispute requiring fresh site validation.' : 'Pending initial field triage and mobilization.';
  } else if (statusStr === 'ASSIGNED') {
    progressScore = 6;
    progressLevel = 'Medium';
    progressReason = 'Assigned to officer; active site inspection underway.';
  } else if (statusStr === 'IN_PROGRESS' || statusStr === 'ESCALATED' || statusStr === 'INSPECTION') {
    progressScore = 3;
    progressLevel = 'Low';
    progressReason = 'Active work in progress; update notes logged on ground.';
  } else {
    progressScore = 1;
    progressLevel = 'Low';
    progressReason = 'Nearing final inspection and citizen sign-off.';
  }

  // 6. Historical Resolution Trends (10% weight)
  let trendScore = 0;
  let trendLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  let trendReason = '';

  if (g.subCategory.includes('Leakage') || g.subCategory.includes('Desilting') || g.category.includes('Town Planning')) {
    trendScore = 9;
    trendLevel = 'High';
    trendReason = `Sub-category (${g.subCategory}) historically faces physical material or weather delays.`;
  } else if (g.subCategory.includes('Light') || g.subCategory.includes('Garbage')) {
    trendScore = 3;
    trendLevel = 'Low';
    trendReason = 'Routine rapid-turnaround municipal service category.';
  } else {
    trendScore = 5;
    trendLevel = 'Medium';
    trendReason = 'Standard resolution velocity historical baseline.';
  }

  // Sum Total Score (0 - 100)
  const totalScore = Math.min(100, Math.max(0, Math.round(timeScore + priorityScore + workloadScore + deptScore + progressScore + trendScore)));

  // Determine Risk Level
  let riskLevel: SlaRiskLevel = 'Low Risk';
  if (totalScore >= 76) riskLevel = 'Critical Risk';
  else if (totalScore >= 51) riskLevel = 'High Risk';
  else if (totalScore >= 26) riskLevel = 'Moderate Risk';

  // Compare with Previous Assessment in Store for Trend
  const previousAssessment = slaRiskStore.get(g.id);
  let riskTrend: SlaRiskTrend = 'Stable';
  if (previousAssessment) {
    if (totalScore > previousAssessment.risk_score + 2) riskTrend = 'Increasing';
    else if (totalScore < previousAssessment.risk_score - 2) riskTrend = 'Decreasing';
  } else {
    if (totalScore >= 60) riskTrend = 'Increasing';
  }

  // Determine Smart Recommendation
  let recommendation: RiskRecommendation;

  if (riskLevel === 'Critical Risk' || remainingHours < 0) {
    if (remainingHours < 0) {
      recommendation = {
        type: 'Escalate Complaint',
        action: 'Executive Zonal Escalation & Special Clearance',
        reason: `SLA deadline crossed (${Math.abs(remainingHours)}h overdue). Direct Commissioner audit required.`
      };
    } else if (workloadScore >= 11) {
      recommendation = {
        type: 'Assign Additional Officer',
        action: 'Deploy Secondary Field Officer Support',
        reason: `Officer ${g.assignedOfficerName} handles high task volume (${officerActiveCount} tasks). Rapid rebalancing needed.`
      };
    } else {
      recommendation = {
        type: 'Immediate Site Visit',
        action: 'Dispatch Zonal Rapid Action Vehicle',
        reason: `Score is ${totalScore}/100 with only ${remainingHours}h remaining. On-ground verification required.`
      };
    }
  } else if (riskLevel === 'High Risk') {
    if (deptScore >= 11) {
      recommendation = {
        type: 'Reassign Department',
        action: 'Transfer to Inter-Departmental Joint Taskforce',
        reason: `${g.department} resolution velocity requires cross-wing assistance.`
      };
    } else if (priorityScore < 10 && remainingHours <= 12) {
      recommendation = {
        type: 'Increase Priority',
        action: 'Bump Priority Rank to High Urgency',
        reason: `Escalate queue priority to prevent SLA threshold breach.`
      };
    } else {
      recommendation = {
        type: 'Increase Monitoring',
        action: 'Enable Hourly Telemetry Checks',
        reason: `Complaint risk score (${totalScore}/100) entering warning window.`
      };
    }
  } else if (riskLevel === 'Moderate Risk') {
    recommendation = {
      type: 'Increase Monitoring',
      action: 'Supervisor Hourly Telemetry Tracking',
      reason: `Moderate risk level (${totalScore}/100). Maintain standard dispatch timeline.`
    };
  } else {
    recommendation = {
      type: 'Increase Monitoring',
      action: 'Standard SLA Protocol Tracking',
      reason: `Low risk profile (${totalScore}/100). SLA timer within normal range.`
    };
  }

  const breakdown: RiskFactorBreakdown = {
    remainingSlaTime: { score: timeScore, maxWeight: 30, level: timeLevel, reason: timeReason },
    complaintPriority: { score: priorityScore, maxWeight: 20, level: priorityLevel, reason: priorityReason },
    officerWorkload: { score: workloadScore, maxWeight: 15, level: workloadLevel, reason: workloadReason },
    departmentPerformance: { score: deptScore, maxWeight: 15, level: deptLevel, reason: deptReason },
    complaintProgress: { score: progressScore, maxWeight: 10, level: progressLevel, reason: progressReason },
    historicalResolutionTrends: { score: trendScore, maxWeight: 10, level: trendLevel, reason: trendReason }
  };

  const history = previousAssessment?.history || [];
  history.push({
    timestamp: new Date().toISOString(),
    score: totalScore,
    level: riskLevel
  });

  return {
    risk_id: `RISK-${g.id}`,
    complaint_id: g.id,
    risk_score: totalScore,
    risk_level: riskLevel,
    risk_trend: riskTrend,
    breakdown,
    recommendation,
    title: g.title || `${g.category} - ${g.subCategory}`,
    citizen_name: g.citizenName,
    department: g.department,
    zone: g.zone,
    wardNo: g.wardNo,
    assigned_officer: g.assignedOfficerName,
    assigned_officer_role: g.assignedOfficerRole,
    status: g.status,
    priority: g.priority,
    remaining_hours: remainingHours,
    sla_due_date: g.slaDueDate,
    generated_at: previousAssessment?.generated_at || new Date().toISOString(),
    updated_at: new Date().toISOString(),
    history: history.slice(-10) // Keep last 10 points
  };
}

// Seed & Recalculate Store
export function seedSlaRiskStore() {
  if (slaRiskStore.size > 0) return;
  MOCK_GRIEVANCES.forEach(g => {
    const assessment = calculateSlaRisk(g);
    slaRiskStore.set(g.id, assessment);
  });
}

// Bulk Recalculate Risk Assessments
export function recalculateAllSlaRisks(): { count: number; timestamp: string } {
  seedSlaRiskStore();
  let count = 0;
  MOCK_GRIEVANCES.forEach(g => {
    const assessment = calculateSlaRisk(g);
    slaRiskStore.set(g.id, assessment);
    count++;
  });
  return {
    count,
    timestamp: new Date().toISOString()
  };
}

// Get Risk Analytics & KPI Statistics
export function getSlaRiskStatistics(role?: string, departmentFilter?: string): SlaRiskStatistics {
  seedSlaRiskStore();

  let assessments = Array.from(slaRiskStore.values());

  if (departmentFilter && departmentFilter !== 'ALL') {
    assessments = assessments.filter(a => a.department.toLowerCase().includes(departmentFilter.toLowerCase()));
  }

  const active = assessments.filter(a => a.status !== 'RESOLVED');
  const totalMonitored = active.length || 1;

  const lowRiskCount = active.filter(a => a.risk_level === 'Low Risk').length;
  const moderateRiskCount = active.filter(a => a.risk_level === 'Moderate Risk').length;
  const highRiskCount = active.filter(a => a.risk_level === 'High Risk').length;
  const criticalRiskCount = active.filter(a => a.risk_level === 'Critical Risk').length;

  const sumScore = active.reduce((acc, a) => acc + a.risk_score, 0);
  const avgRiskScore = Math.round(sumScore / totalMonitored);

  // Department Summaries
  const deptMap = new Map<string, DepartmentRiskSummary>();
  active.forEach(a => {
    const dept = a.department || 'General Administration';
    if (!deptMap.has(dept)) {
      deptMap.set(dept, {
        department: dept,
        avgScore: 0,
        criticalCount: 0,
        highCount: 0,
        moderateCount: 0,
        lowCount: 0,
        totalCount: 0
      });
    }
    const summary = deptMap.get(dept)!;
    summary.totalCount++;
    if (a.risk_level === 'Critical Risk') summary.criticalCount++;
    else if (a.risk_level === 'High Risk') summary.highCount++;
    else if (a.risk_level === 'Moderate Risk') summary.moderateCount++;
    else summary.lowCount++;

    summary.avgScore += a.risk_score;
  });

  deptMap.forEach(summary => {
    summary.avgScore = Math.round(summary.avgScore / (summary.totalCount || 1));
  });

  // Officer Risk Summaries
  const officerMap = new Map<string, OfficerRiskSummary>();
  active.forEach(a => {
    const name = a.assigned_officer || 'Unassigned';
    if (!officerMap.has(name)) {
      officerMap.set(name, {
        officerName: name,
        department: a.department,
        activeCount: 0,
        avgRiskScore: 0,
        highRiskCount: 0,
        criticalRiskCount: 0
      });
    }
    const summary = officerMap.get(name)!;
    summary.activeCount++;
    if (a.risk_level === 'Critical Risk') summary.criticalRiskCount++;
    if (a.risk_level === 'High Risk') summary.highRiskCount++;
    summary.avgRiskScore += a.risk_score;
  });

  officerMap.forEach(summary => {
    summary.avgRiskScore = Math.round(summary.avgRiskScore / (summary.activeCount || 1));
  });

  // Trend Over Time (Mock telemetry points for Recharts)
  const riskTrendOverTime = [
    { time: '08:00 AM', low: 45, moderate: 28, high: 14, critical: 5, avgScore: 32 },
    { time: '10:00 AM', low: 42, moderate: 31, high: 16, critical: 7, avgScore: 36 },
    { time: '12:00 PM', low: 38, moderate: 33, high: 19, critical: 9, avgScore: 41 },
    { time: '02:00 PM', low: 35, moderate: 35, high: 22, critical: 12, avgScore: 46 },
    { time: '04:00 PM', low: 40, moderate: 30, high: 18, critical: 8, avgScore: 39 },
    { time: '06:00 PM', low: 48, moderate: 26, high: 12, critical: 4, avgScore: 30 }
  ];

  // Monthly SLA Risk Analysis
  const monthlySlaRiskAnalysis = [
    { month: 'Jan', lowPercent: 68, moderatePercent: 20, highPercent: 8, criticalPercent: 4 },
    { month: 'Feb', lowPercent: 72, moderatePercent: 18, highPercent: 7, criticalPercent: 3 },
    { month: 'Mar', lowPercent: 65, moderatePercent: 22, highPercent: 9, criticalPercent: 4 },
    { month: 'Apr', lowPercent: 70, moderatePercent: 19, highPercent: 8, criticalPercent: 3 },
    { month: 'May', lowPercent: 62, moderatePercent: 24, highPercent: 10, criticalPercent: 4 },
    { month: 'Jun', lowPercent: 75, moderatePercent: 16, highPercent: 6, criticalPercent: 3 }
  ];

  return {
    totalMonitored,
    lowRiskCount,
    moderateRiskCount,
    highRiskCount,
    criticalRiskCount,
    avgRiskScore,
    departmentRiskSummaries: Array.from(deptMap.values()),
    officerRiskSummaries: Array.from(officerMap.values()),
    riskTrendOverTime,
    monthlySlaRiskAnalysis
  };
}

// Auto recalculate interval scheduler
let riskSchedulerTimer: NodeJS.Timeout | null = null;

export function initDynamicRiskScheduler() {
  if (riskSchedulerTimer) return;
  recalculateAllSlaRisks();

  // Run every 5 minutes (300,000 ms)
  riskSchedulerTimer = setInterval(() => {
    try {
      recalculateAllSlaRisks();
    } catch (err) {
      console.error('[Dynamic Risk Scheduler Error]:', err);
    }
  }, 5 * 60 * 1000);
}
