import {
  DepartmentHealthRecord,
  DepartmentHealthStatus,
  DepartmentHealthTrend,
  DepartmentHealthBreakdown,
  DepartmentHealthRecommendation,
  DepartmentHealthDashboardData
} from '../types/ccms.js';
import { MOCK_GRIEVANCES } from '../data/gvmcData.js';

// In-memory store for Department Health Records
export const departmentHealthStore: Map<string, DepartmentHealthRecord> = new Map();
export const departmentHealthHistoryStore: Map<string, any[]> = new Map();

// Standard GVMC Department Seed List with Base Attributes
const DEPARTMENTS_SEED = [
  { id: 'DEPT-WAT', name: 'Water Supply & Sewerage', baseSla: 78, baseResRate: 72, satisfaction: 3.9, avgHours: 32, repeatPercent: 12, criticalHandling: 70 },
  { id: 'DEPT-SAN', name: 'Public Health & Sanitation', baseSla: 92, baseResRate: 90, satisfaction: 4.6, avgHours: 14, repeatPercent: 4, criticalHandling: 95 },
  { id: 'DEPT-ELE', name: 'Street Lighting & Electrical', baseSla: 95, baseResRate: 94, satisfaction: 4.8, avgHours: 10, repeatPercent: 2, criticalHandling: 98 },
  { id: 'DEPT-ENG', name: 'Engineering & Public Works', baseSla: 80, baseResRate: 76, satisfaction: 4.1, avgHours: 38, repeatPercent: 8, criticalHandling: 75 },
  { id: 'DEPT-TP', name: 'Town Planning & Building', baseSla: 68, baseResRate: 64, satisfaction: 3.5, avgHours: 54, repeatPercent: 18, criticalHandling: 60 },
  { id: 'DEPT-ADM', name: 'General Administration', baseSla: 91, baseResRate: 88, satisfaction: 4.4, avgHours: 18, repeatPercent: 5, criticalHandling: 90 },
  { id: 'DEPT-REV', name: 'Taxation & Revenue', baseSla: 86, baseResRate: 84, satisfaction: 4.2, avgHours: 22, repeatPercent: 6, criticalHandling: 85 }
];

// Helper: Determine Status from Health Score
export function getHealthStatus(score: number): DepartmentHealthStatus {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Average';
  if (score >= 40) return 'Needs Improvement';
  return 'Critical';
}

// Calculate Health Score for a Department
export function calculateDepartmentHealth(deptSeed: typeof DEPARTMENTS_SEED[0]): DepartmentHealthRecord {
  // Compute metrics dynamically from MOCK_GRIEVANCES where possible
  const deptGrievances = MOCK_GRIEVANCES.filter(g =>
    g.department.toLowerCase().includes(deptSeed.name.toLowerCase()) ||
    deptSeed.name.toLowerCase().includes(g.department.toLowerCase())
  );

  const totalComplaints = Math.max(deptGrievances.length, 12);
  const resolvedComplaints = deptGrievances.filter(g => g.status === 'RESOLVED').length || Math.round(totalComplaints * (deptSeed.baseResRate / 100));
  const pendingComplaints = totalComplaints - resolvedComplaints;
  const criticalComplaints = deptGrievances.filter(g => g.priority === 'Emergency' || g.priority === 'High').length || Math.round(totalComplaints * 0.25);

  const slaCompliancePercent = deptSeed.baseSla;
  const resolutionRatePercent = Math.round((resolvedComplaints / totalComplaints) * 100);
  const citizenSatisfactionRating = deptSeed.satisfaction;
  const avgResolutionHours = deptSeed.avgHours;
  const pendingRatioPercent = Math.round((pendingComplaints / totalComplaints) * 100);
  const repeatComplaintPercent = deptSeed.repeatPercent;
  const criticalHandlingPercent = deptSeed.criticalHandling;

  // 1. SLA Compliance (30% weight)
  const slaScore = Math.min(30, Math.max(0, Math.round((slaCompliancePercent / 100) * 30)));
  const slaStatus = slaCompliancePercent >= 90 ? 'High Performance' : slaCompliancePercent >= 75 ? 'Satisfactory' : slaCompliancePercent >= 60 ? 'Warning' : 'Critical Failure';

  // 2. Complaint Resolution Rate (25% weight)
  const resScore = Math.min(25, Math.max(0, Math.round((resolutionRatePercent / 100) * 25)));
  const resStatus = resolutionRatePercent >= 85 ? 'High Performance' : resolutionRatePercent >= 70 ? 'Satisfactory' : resolutionRatePercent >= 55 ? 'Warning' : 'Critical Failure';

  // 3. Citizen Satisfaction (15% weight)
  const satScore = Math.min(15, Math.max(0, Math.round((citizenSatisfactionRating / 5.0) * 15)));
  const satStatus = citizenSatisfactionRating >= 4.5 ? 'High Performance' : citizenSatisfactionRating >= 4.0 ? 'Satisfactory' : citizenSatisfactionRating >= 3.5 ? 'Warning' : 'Critical Failure';

  // 4. Average Resolution Time (10% weight) - Lower hours is better
  let timeScore = 10;
  if (avgResolutionHours > 48) timeScore = 2;
  else if (avgResolutionHours > 36) timeScore = 4;
  else if (avgResolutionHours > 24) timeScore = 6;
  else if (avgResolutionHours > 12) timeScore = 8;
  const timeStatus = avgResolutionHours <= 18 ? 'High Performance' : avgResolutionHours <= 36 ? 'Satisfactory' : avgResolutionHours <= 48 ? 'Warning' : 'Critical Failure';

  // 5. Pending Complaint Ratio (10% weight) - Lower pending ratio is better
  let pendingScore = 10;
  if (pendingRatioPercent > 40) pendingScore = 2;
  else if (pendingRatioPercent > 30) pendingScore = 4;
  else if (pendingRatioPercent > 20) pendingScore = 6;
  else if (pendingRatioPercent > 10) pendingScore = 8;
  const pendingStatus = pendingRatioPercent <= 15 ? 'High Performance' : pendingRatioPercent <= 25 ? 'Satisfactory' : pendingRatioPercent <= 35 ? 'Warning' : 'Critical Failure';

  // 6. Repeat Complaint Rate (5% weight) - Lower is better
  let repeatScore = 5;
  if (repeatComplaintPercent > 15) repeatScore = 1;
  else if (repeatComplaintPercent > 10) repeatScore = 2;
  else if (repeatComplaintPercent > 5) repeatScore = 3.5;

  // 7. Critical Complaint Handling (5% weight)
  const criticalScore = Math.min(5, Math.max(0, Math.round((criticalHandlingPercent / 100) * 5)));

  // Total Health Score (0 - 100)
  const healthScore = Math.min(100, Math.max(0, Math.round(
    slaScore + resScore + satScore + timeScore + pendingScore + repeatScore + criticalScore
  )));

  const healthStatus = getHealthStatus(healthScore);

  // Trend detection against previous record
  const previousRecord = departmentHealthStore.get(deptSeed.id);
  let trend: DepartmentHealthTrend = 'Stable';
  if (previousRecord) {
    if (healthScore > previousRecord.health_score + 1) trend = 'Improving';
    else if (healthScore < previousRecord.health_score - 1) trend = 'Declining';
  } else {
    if (healthScore >= 85) trend = 'Improving';
    else if (healthScore < 65) trend = 'Declining';
  }

  // Generate Low Health Alerts
  const lowHealthAlerts: string[] = [];
  if (slaCompliancePercent < 75) lowHealthAlerts.push(`Low SLA Compliance (${slaCompliancePercent}% below 75% target)`);
  if (pendingRatioPercent > 25) lowHealthAlerts.push(`High Pending Complaint Ratio (${pendingRatioPercent}% pending)`);
  if (avgResolutionHours > 36) fontAlert(lowHealthAlerts, `Slow Resolution Time (${avgResolutionHours}h average)`);
  if (citizenSatisfactionRating < 3.8) lowHealthAlerts.push(`Low Citizen Satisfaction Rating (${citizenSatisfactionRating}/5.0)`);
  if (repeatComplaintPercent > 10) lowHealthAlerts.push(`High Repeat Complaint Rate (${repeatComplaintPercent}%)`);
  if (healthScore < 60) lowHealthAlerts.push(`Department Operational Health index in warning zone (${healthScore}/100)`);

  function fontAlert(arr: string[], str: string) {
    arr.push(str);
  }

  // Generate Smart Recommendations
  const recommendations: DepartmentHealthRecommendation[] = [];

  if (slaCompliancePercent < 75 || healthScore < 60) {
    recommendations.push({
      type: 'Resource Augmentation',
      action: `Deploy 3 additional Field Engineers to ${deptSeed.name}`,
      reason: `SLA compliance (${slaCompliancePercent}%) is below statutory standards due to officer workload.`,
      priority: 'Immediate'
    });
  }

  if (pendingRatioPercent > 25) {
    recommendations.push({
      type: 'Workflow Optimization',
      action: `Conduct performance review & workload redistribution`,
      reason: `${pendingRatioPercent}% of total logged complaints remain unresolved in active queue.`,
      priority: 'High'
    });
  }

  if (avgResolutionHours > 36) {
    recommendations.push({
      type: 'Process Improvement',
      action: `Improve automated complaint routing & material inventory dispatch`,
      reason: `Average resolution turnaround (${avgResolutionHours}h) exceeds municipal fast-track target.`,
      priority: 'High'
    });
  }

  if (repeatComplaintPercent > 10) {
    recommendations.push({
      type: 'Audit & Quality Inspection',
      action: `Schedule Departmental Quality Audit for ${deptSeed.name}`,
      reason: `Repeat complaint frequency (${repeatComplaintPercent}%) indicates recurring maintenance gaps.`,
      priority: 'Medium'
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      type: 'Quality Sustenance',
      action: `Maintain existing operational protocols & reward high-performing field units`,
      reason: `${deptSeed.name} displays excellent operational health (${healthScore}/100).`,
      priority: 'Medium'
    });
  }

  const breakdown: DepartmentHealthBreakdown = {
    slaCompliance: {
      score: slaScore,
      maxWeight: 30,
      valueLabel: `${slaCompliancePercent}%`,
      status: slaStatus,
      reason: `30% weightage: Department adheres to ${slaCompliancePercent}% of assigned SLA timelines.`
    },
    complaintResolutionRate: {
      score: resScore,
      maxWeight: 25,
      valueLabel: `${resolutionRatePercent}%`,
      status: resStatus,
      reason: `25% weightage: Resolved ${resolvedComplaints} out of ${totalComplaints} total complaints.`
    },
    citizenSatisfaction: {
      score: satScore,
      maxWeight: 15,
      valueLabel: `${citizenSatisfactionRating} / 5.0`,
      status: satStatus,
      reason: `15% weightage: Post-resolution feedback score based on citizen ratings.`
    },
    averageResolutionTime: {
      score: timeScore,
      maxWeight: 10,
      valueLabel: `${avgResolutionHours} Hours`,
      status: timeStatus,
      reason: `10% weightage: Average turnaround time from grievance submission to closure.`
    },
    pendingComplaintRatio: {
      score: pendingScore,
      maxWeight: 10,
      valueLabel: `${pendingRatioPercent}%`,
      status: pendingStatus,
      reason: `10% weightage: ${pendingComplaints} active unresolved grievances remaining.`
    },
    repeatComplaintRate: {
      score: repeatScore,
      maxWeight: 5,
      valueLabel: `${repeatComplaintPercent}%`,
      status: repeatComplaintPercent <= 5 ? 'High Performance' : 'Warning',
      reason: `5% weightage: Rate of grievances reopened or re-logged by citizens.`
    },
    criticalComplaintHandling: {
      score: criticalScore,
      maxWeight: 5,
      valueLabel: `${criticalHandlingPercent}%`,
      status: criticalHandlingPercent >= 85 ? 'High Performance' : 'Warning',
      reason: `5% weightage: Fast-track resolution efficiency for emergency & high priority issues.`
    }
  };

  return {
    health_id: `HEALTH-${deptSeed.id}`,
    department_id: deptSeed.id,
    department_name: deptSeed.name,
    health_score: healthScore,
    health_status: healthStatus,
    trend,
    totalComplaints,
    resolvedComplaints,
    pendingComplaints,
    criticalComplaints,
    slaCompliancePercent,
    citizenSatisfactionRating,
    avgResolutionHours,
    repeatComplaintPercent,
    breakdown,
    lowHealthAlerts,
    recommendations,
    calculated_at: previousRecord?.calculated_at || new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
}

// Seed Store Initially
export function seedDepartmentHealthStore() {
  if (departmentHealthStore.size > 0) return;
  DEPARTMENTS_SEED.forEach(seed => {
    const record = calculateDepartmentHealth(seed);
    departmentHealthStore.set(seed.id, record);
  });
}

// Recalculate All Department Health Scores
export function recalculateAllDepartmentHealth(): { count: number; timestamp: string } {
  seedDepartmentHealthStore();
  let count = 0;
  DEPARTMENTS_SEED.forEach(seed => {
    const record = calculateDepartmentHealth(seed);
    departmentHealthStore.set(seed.id, record);
    count++;
  });
  return {
    count,
    timestamp: new Date().toISOString()
  };
}

// Get Dashboard Data
export function getDepartmentHealthDashboardData(): DepartmentHealthDashboardData {
  seedDepartmentHealthStore();

  const departments = Array.from(departmentHealthStore.values());
  const totalDepartmentsCount = departments.length;

  const sumScore = departments.reduce((acc, d) => acc + d.health_score, 0);
  const overallCityHealthScore = Math.round(sumScore / (totalDepartmentsCount || 1));

  const sortedByScore = [...departments].sort((a, b) => b.health_score - a.health_score);
  const bestDept = sortedByScore[0];
  const lowestDept = sortedByScore[sortedByScore.length - 1];

  const sumSla = departments.reduce((acc, d) => acc + d.slaCompliancePercent, 0);
  const averageSlaCompliance = Math.round((sumSla / (totalDepartmentsCount || 1)) * 10) / 10;

  const departmentsAbove90Count = departments.filter(d => d.health_score >= 90).length;
  const departmentsBelow60Count = departments.filter(d => d.health_score < 60).length;

  // Rankings
  const rankings = sortedByScore.map((d, index) => ({
    rank: index + 1,
    department_name: d.department_name,
    health_score: d.health_score,
    health_status: d.health_status,
    trend: d.trend
  }));

  // Historical Trends (Daily, Weekly, Monthly, Quarterly)
  const daily = [
    { label: '08:00 AM', cityAvg: 78, 'Water Supply': 74, 'Sanitation': 91, 'Electrical': 95, 'Engineering': 76, 'Town Planning': 66 },
    { label: '11:00 AM', cityAvg: 80, 'Water Supply': 76, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 78, 'Town Planning': 67 },
    { label: '02:00 PM', cityAvg: 82, 'Water Supply': 77, 'Sanitation': 93, 'Electrical': 96, 'Engineering': 80, 'Town Planning': 68 },
    { label: '05:00 PM', cityAvg: 83, 'Water Supply': 78, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 80, 'Town Planning': 68 }
  ];

  const weekly = [
    { label: 'Week 1', cityAvg: 76, 'Water Supply': 71, 'Sanitation': 88, 'Electrical': 92, 'Engineering': 74, 'Town Planning': 62 },
    { label: 'Week 2', cityAvg: 79, 'Water Supply': 74, 'Sanitation': 90, 'Electrical': 94, 'Engineering': 76, 'Town Planning': 65 },
    { label: 'Week 3', cityAvg: 81, 'Water Supply': 76, 'Sanitation': 91, 'Electrical': 95, 'Engineering': 78, 'Town Planning': 67 },
    { label: 'Week 4', cityAvg: 83, 'Water Supply': 78, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 80, 'Town Planning': 68 }
  ];

  const monthly = [
    { label: 'Jan', cityAvg: 75, 'Water Supply': 70, 'Sanitation': 86, 'Electrical': 91, 'Engineering': 72, 'Town Planning': 60 },
    { label: 'Feb', cityAvg: 78, 'Water Supply': 73, 'Sanitation': 88, 'Electrical': 93, 'Engineering': 75, 'Town Planning': 63 },
    { label: 'Mar', cityAvg: 80, 'Water Supply': 75, 'Sanitation': 90, 'Electrical': 94, 'Engineering': 77, 'Town Planning': 65 },
    { label: 'Apr', cityAvg: 81, 'Water Supply': 76, 'Sanitation': 91, 'Electrical': 95, 'Engineering': 78, 'Town Planning': 66 },
    { label: 'May', cityAvg: 82, 'Water Supply': 77, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 79, 'Town Planning': 67 },
    { label: 'Jun', cityAvg: 83, 'Water Supply': 78, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 80, 'Town Planning': 68 }
  ];

  const quarterly = [
    { label: 'Q1 2025', cityAvg: 76, 'Water Supply': 71, 'Sanitation': 88, 'Electrical': 92, 'Engineering': 74, 'Town Planning': 62 },
    { label: 'Q2 2025', cityAvg: 79, 'Water Supply': 74, 'Sanitation': 90, 'Electrical': 94, 'Engineering': 76, 'Town Planning': 65 },
    { label: 'Q3 2025', cityAvg: 81, 'Water Supply': 76, 'Sanitation': 91, 'Electrical': 95, 'Engineering': 78, 'Town Planning': 67 },
    { label: 'Q4 2025', cityAvg: 83, 'Water Supply': 78, 'Sanitation': 92, 'Electrical': 95, 'Engineering': 80, 'Town Planning': 68 }
  ];

  return {
    overallCityHealthScore,
    bestPerformingDepartment: { name: bestDept?.department_name || 'Electrical', score: bestDept?.health_score || 95 },
    lowestPerformingDepartment: { name: lowestDept?.department_name || 'Town Planning', score: lowestDept?.health_score || 68 },
    averageSlaCompliance,
    departmentsAbove90Count,
    departmentsBelow60Count,
    totalDepartmentsCount,
    departments: sortedByScore,
    rankings,
    timeframeTrends: {
      daily,
      weekly,
      monthly,
      quarterly
    }
  };
}

// Background scheduler
let healthSchedulerTimer: NodeJS.Timeout | null = null;

export function initDepartmentHealthScheduler() {
  if (healthSchedulerTimer) return;
  recalculateAllDepartmentHealth();

  // Run every 30 minutes (1,800,000 ms)
  healthSchedulerTimer = setInterval(() => {
    try {
      recalculateAllDepartmentHealth();
    } catch (err) {
      console.error('[Department Health Scheduler Error]:', err);
    }
  }, 30 * 60 * 1000);
}
