import {
  DepartmentPerformanceRecord,
  DepartmentPerformanceKPIs,
  DepartmentDetailsData,
  TopPerformer,
  LowPerformer,
  AIPerformanceInsightItem,
  AnalyticsTrendData
} from '../types/departmentPerformance';

// Mock DB store for GVMC Department Performance Records
export const departmentPerformanceStore: DepartmentPerformanceRecord[] = [
  {
    performance_id: 'PERF-DEPT-001',
    department_id: 'DEPT-SAN-101',
    department_name: 'Public Health & Sanitation',
    department_head: 'Dr. S. Koteswara Rao, M.D.',
    month: 'July',
    year: 2026,
    total_complaints: 1840,
    resolved_complaints: 1802,
    pending_complaints: 38,
    overdue_complaints: 12,
    average_resolution_time_hours: 14.2,
    sla_compliance_percent: 97.8,
    citizen_satisfaction: 4.8,
    performance_score: 96,
    status: 'Excellent',
    efficiency_index: 98.2,
    service_availability: 99.5,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-002',
    department_id: 'DEPT-WTR-102',
    department_name: 'Water Works & Pipeline Division',
    department_head: 'Er. P. Venkateswara Rao, M.Tech',
    month: 'July',
    year: 2026,
    total_complaints: 1250,
    resolved_complaints: 1140,
    pending_complaints: 110,
    overdue_complaints: 42,
    average_resolution_time_hours: 22.5,
    sla_compliance_percent: 91.2,
    citizen_satisfaction: 4.2,
    performance_score: 88,
    status: 'Good',
    efficiency_index: 89.5,
    service_availability: 97.0,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-003',
    department_id: 'DEPT-ENG-103',
    department_name: 'Engineering & Roads Infrastructure',
    department_head: 'Er. K. Suryanarayana, Superintending Engineer',
    month: 'July',
    year: 2026,
    total_complaints: 980,
    resolved_complaints: 860,
    pending_complaints: 120,
    overdue_complaints: 58,
    average_resolution_time_hours: 36.4,
    sla_compliance_percent: 85.4,
    citizen_satisfaction: 3.9,
    performance_score: 79,
    status: 'Average',
    efficiency_index: 81.0,
    service_availability: 92.4,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-004',
    department_id: 'DEPT-ELE-104',
    department_name: 'Electrical & Street Lighting Division',
    department_head: 'Er. M. Appa Rao, Executive Engineer',
    month: 'July',
    year: 2026,
    total_complaints: 1420,
    resolved_complaints: 1380,
    pending_complaints: 40,
    overdue_complaints: 14,
    average_resolution_time_hours: 16.8,
    sla_compliance_percent: 96.1,
    citizen_satisfaction: 4.7,
    performance_score: 94,
    status: 'Excellent',
    efficiency_index: 96.0,
    service_availability: 98.8,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-005',
    department_id: 'DEPT-TPN-105',
    department_name: 'Town Planning & Building Approvals',
    department_head: 'Sri B. Ramachandra Reddy, Chief City Planner',
    month: 'July',
    year: 2026,
    total_complaints: 540,
    resolved_complaints: 410,
    pending_complaints: 130,
    overdue_complaints: 78,
    average_resolution_time_hours: 48.0,
    sla_compliance_percent: 74.5,
    citizen_satisfaction: 3.1,
    performance_score: 64,
    status: 'Needs Improvement',
    efficiency_index: 68.4,
    service_availability: 88.0,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-006',
    department_id: 'DEPT-REV-106',
    department_name: 'Revenue & Property Tax Assessment',
    department_head: 'Smt. V. Anuradha, Revenue Officer',
    month: 'July',
    year: 2026,
    total_complaints: 720,
    resolved_complaints: 680,
    pending_complaints: 40,
    overdue_complaints: 18,
    average_resolution_time_hours: 20.1,
    sla_compliance_percent: 93.5,
    citizen_satisfaction: 4.4,
    performance_score: 91,
    status: 'Good',
    efficiency_index: 92.0,
    service_availability: 96.5,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-007',
    department_id: 'DEPT-DRN-107',
    department_name: 'Drainage & Stormwater Network',
    department_head: 'Er. N. Sathish, Executive Engineer',
    month: 'July',
    year: 2026,
    total_complaints: 890,
    resolved_complaints: 690,
    pending_complaints: 200,
    overdue_complaints: 112,
    average_resolution_time_hours: 54.2,
    sla_compliance_percent: 68.2,
    citizen_satisfaction: 2.8,
    performance_score: 52,
    status: 'Critical',
    efficiency_index: 55.0,
    service_availability: 82.0,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  },
  {
    performance_id: 'PERF-DEPT-008',
    department_id: 'DEPT-FOR-108',
    department_name: 'Urban Forestry & Parks Maintenance',
    department_head: 'Sri T. Jagadeesh, Director Horticulture',
    month: 'July',
    year: 2026,
    total_complaints: 380,
    resolved_complaints: 368,
    pending_complaints: 12,
    overdue_complaints: 4,
    average_resolution_time_hours: 18.0,
    sla_compliance_percent: 95.2,
    citizen_satisfaction: 4.6,
    performance_score: 93,
    status: 'Excellent',
    efficiency_index: 94.8,
    service_availability: 98.0,
    ward_zone_coverage: 'Zones 1-6 (All Wards)',
    created_at: '2026-07-01T00:00:00Z',
    updated_at: '2026-07-31T15:00:00Z'
  }
];

// Calculate KPIs
export function getDepartmentKPIs(): DepartmentPerformanceKPIs {
  const records = departmentPerformanceStore;
  const totalDepartments = records.length;

  const sortedByScore = [...records].sort((a, b) => b.performance_score - a.performance_score);
  const bestDept = sortedByScore[0];

  const avgSla = records.reduce((acc, r) => acc + r.sla_compliance_percent, 0) / totalDepartments;
  const avgResTime = records.reduce((acc, r) => acc + r.average_resolution_time_hours, 0) / totalDepartments;
  const avgSatisfaction = records.reduce((acc, r) => acc + r.citizen_satisfaction, 0) / totalDepartments;

  const criticalDepts = records
    .filter(r => r.status === 'Needs Improvement' || r.status === 'Critical')
    .map(r => r.department_name);

  return {
    totalDepartments,
    bestPerformingDepartment: {
      name: bestDept ? bestDept.department_name : 'Public Health',
      score: bestDept ? bestDept.performance_score : 96,
      sla: bestDept ? bestDept.sla_compliance_percent : 97.8
    },
    averageSlaCompliance: {
      value: Math.round(avgSla * 10) / 10,
      trend: 'up',
      changePercent: 3.4
    },
    averageResolutionTimeHours: {
      value: Math.round(avgResTime * 10) / 10,
      trend: 'down',
      changeHours: 2.1
    },
    citizenSatisfactionRating: {
      value: Math.round(avgSatisfaction * 10) / 10,
      trend: 'up',
      changeVal: 0.3
    },
    departmentsRequiringAttention: {
      count: criticalDepts.length,
      criticalList: criticalDepts
    }
  };
}

// Get Top Performers
export function getTopPerformers(): TopPerformer[] {
  const sorted = [...departmentPerformanceStore].sort((a, b) => b.performance_score - a.performance_score);
  return sorted.slice(0, 5).map((dept, idx) => ({
    rank: idx + 1,
    departmentId: dept.department_id,
    departmentName: dept.department_name,
    departmentHead: dept.department_head,
    performanceScore: dept.performance_score,
    slaCompliance: dept.sla_compliance_percent,
    achievementBadge: idx === 0 ? 'Gold Excellence Award' : idx === 1 ? 'Silver Performer' : idx === 2 ? 'Bronze Award' : 'High SLA Star',
    highlightText: `${dept.sla_compliance_percent}% SLA compliance with avg resolution time of ${dept.average_resolution_time_hours} hrs.`
  }));
}

// Get Low Performers
export function getLowPerformers(): LowPerformer[] {
  const sorted = [...departmentPerformanceStore].sort((a, b) => a.performance_score - b.performance_score);
  const lowList = sorted.filter(d => d.performance_score < 80);

  return lowList.map((dept, idx) => {
    const reasons: string[] = [];
    if (dept.overdue_complaints > 50) reasons.push(`High Overdue Complaints (${dept.overdue_complaints} overdue)`);
    if (dept.sla_compliance_percent < 80) reasons.push(`Low SLA Compliance (${dept.sla_compliance_percent}%)`);
    if (dept.citizen_satisfaction < 3.5) reasons.push(`Poor Citizen Rating (${dept.citizen_satisfaction}/5.0)`);
    if (dept.average_resolution_time_hours > 30) reasons.push(`Delayed Resolution Time (${dept.average_resolution_time_hours} hrs avg)`);

    return {
      rank: idx + 1,
      departmentId: dept.department_id,
      departmentName: dept.department_name,
      departmentHead: dept.department_head,
      performanceScore: dept.performance_score,
      slaCompliance: dept.sla_compliance_percent,
      overdueCount: dept.overdue_complaints,
      interventionReasons: reasons.length ? reasons : ['SLA Threshold Breach Risk'],
      suggestedAction: dept.status === 'Critical' 
        ? 'Deploy emergency taskforce & issue show-cause notice to Department Head.' 
        : 'Review resource allocation and streamline zonal officer assignments.'
    };
  });
}

// Get AI Insights
export function getAIPerformanceInsights(): AIPerformanceInsightItem[] {
  return [
    {
      id: 'INS-001',
      departmentName: 'Public Health & Sanitation',
      type: 'positive',
      title: 'SLA Milestone Achieved',
      insightText: 'Sanitation Department improved SLA compliance by 12% following door-to-door waste tracking in Zone 4 (Gajuwaka).',
      impactScore: '+12% Efficiency',
      recommendedDirective: 'Commend Zonal Health Officers in Zone 4 for exemplary citizen response rates.'
    },
    {
      id: 'INS-002',
      departmentName: 'Water Works Division',
      type: 'warning',
      title: 'Zone IV Bottleneck Detected',
      insightText: 'Water Supply Department has recurring pipeline leak complaints concentrated in Zone-IV (Gajuwaka Industrial Belt).',
      impactScore: '42 Overdue Items',
      recommendedDirective: 'Direct Superintending Engineer to replace aging 450mm feeder pipeline segments in Ward 62.'
    },
    {
      id: 'INS-003',
      departmentName: 'Electrical & Lighting',
      type: 'positive',
      title: 'Rising Citizen Satisfaction',
      insightText: 'Electrical Division shows increasing citizen satisfaction (4.7/5.0) after deploying automated LED fault detection sensors.',
      impactScore: '4.7 / 5.0 Rating',
      recommendedDirective: 'Replicate smart LED sensor deployment across remaining 34 rural wards in Zone 1 & Zone 5.'
    },
    {
      id: 'INS-004',
      departmentName: 'Drainage & Stormwater',
      type: 'critical',
      title: 'Immediate Intervention Required',
      insightText: 'Drainage Division currently holds 112 overdue complaints with SLA compliance down to 68.2% due to monsoon silt buildup.',
      impactScore: 'Critical (52/100)',
      recommendedDirective: 'Authorize emergency deployment of 10 super-sucker machines & reallocate field officers from Zone 3.'
    }
  ];
}

// Get Department Details for Side Drawer Modal
export function getDepartmentDetailsData(deptId: string): DepartmentDetailsData | null {
  const dept = departmentPerformanceStore.find(d => d.department_id === deptId || d.performance_id === deptId);
  if (!dept) {
    // Fallback to first department
    const fallback = departmentPerformanceStore[0];
    return getDepartmentDetailsData(fallback.department_id);
  }

  const scorecard = {
    departmentId: dept.department_id,
    departmentName: dept.department_name,
    overallScore: dept.performance_score,
    complaintResolutionRate: Math.round((dept.resolved_complaints / dept.total_complaints) * 100),
    slaComplianceRate: dept.sla_compliance_percent,
    citizenFeedbackScore: Math.round((dept.citizen_satisfaction / 5.0) * 100),
    efficiencyIndex: dept.efficiency_index,
    serviceAvailability: dept.service_availability
  };

  const monthlyStats = [
    { month: 'Feb 2026', received: 1400, resolved: 1350, slaPercent: 94.0 },
    { month: 'Mar 2026', received: 1520, resolved: 1480, slaPercent: 95.2 },
    { month: 'Apr 2026', received: 1610, resolved: 1570, slaPercent: 96.0 },
    { month: 'May 2026', received: 1700, resolved: 1650, slaPercent: 96.8 },
    { month: 'Jun 2026', received: 1780, resolved: 1740, slaPercent: 97.1 },
    { month: 'Jul 2026', received: dept.total_complaints, resolved: dept.resolved_complaints, slaPercent: dept.sla_compliance_percent }
  ];

  const complaintCategories = [
    { categoryName: 'Primary Emergency Service', total: Math.round(dept.total_complaints * 0.45), resolved: Math.round(dept.resolved_complaints * 0.45), slaPercent: Math.min(100, dept.sla_compliance_percent + 1.2), avgHours: dept.average_resolution_time_hours * 0.8 },
    { categoryName: 'Routine Municipal Maintenance', total: Math.round(dept.total_complaints * 0.35), resolved: Math.round(dept.resolved_complaints * 0.35), slaPercent: dept.sla_compliance_percent, avgHours: dept.average_resolution_time_hours },
    { categoryName: 'Infrastructure Renewal & Approvals', total: Math.round(dept.total_complaints * 0.20), resolved: Math.round(dept.resolved_complaints * 0.20), slaPercent: Math.max(50, dept.sla_compliance_percent - 3.5), avgHours: dept.average_resolution_time_hours * 1.4 }
  ];

  const officerPerformance = [
    { officerId: 'OFF-101', officerName: 'Sri M. Ramesh Babu', designation: 'Assistant Executive Engineer', wardNo: 62, assignedComplaints: 140, resolvedComplaints: 138, slaBreached: 1, satisfactionRating: 4.8 },
    { officerId: 'OFF-102', officerName: 'Smt. P. Lakshmi Devi', designation: 'Deputy Executive Engineer', wardNo: 45, assignedComplaints: 185, resolvedComplaints: 180, slaBreached: 3, satisfactionRating: 4.6 },
    { officerId: 'OFF-103', officerName: 'Sri K. Srinivas Rao', designation: 'Zonal Inspector', wardNo: 12, assignedComplaints: 110, resolvedComplaints: 102, slaBreached: 5, satisfactionRating: 4.3 }
  ];

  const citizenFeedback = [
    { id: 'FB-01', citizenName: 'C. Appa Rao', wardNo: 62, rating: 5, comment: 'Complaint resolved within 4 hours. Field officer arrived promptly with repair crew.', category: 'Prompt Service', date: '2026-07-29' },
    { id: 'FB-02', citizenName: 'K. Subrahmanyam', wardNo: 45, rating: 4, comment: 'Good response from ward secretariat staff. System updated instantly.', category: 'System Transparency', date: '2026-07-28' },
    { id: 'FB-03', citizenName: 'S. Vijaya Lakshmi', wardNo: 12, rating: 5, comment: 'Toll free 1913 hotline forwarded the request directly to the zonal officer.', category: 'Helpline Efficiency', date: '2026-07-26' }
  ];

  const recentActivities = [
    { id: 'ACT-01', timestamp: '2026-07-31 14:15 IST', activityType: 'Grievance Resolution', description: 'Mass complaint regarding water pipeline pressure in Ward 62 marked resolved.', officerName: 'Sri M. Ramesh Babu', status: 'Closed' },
    { id: 'ACT-02', timestamp: '2026-07-31 11:30 IST', activityType: 'Resource Reallocation', description: '2 jetting pumps dispatched to Zone 4 under emergency maintenance order.', officerName: dept.department_head, status: 'Completed' },
    { id: 'ACT-03', timestamp: '2026-07-30 16:45 IST', activityType: 'SLA Escalation', description: 'Escalated 3 pending complaints to Superintending Engineer.', officerName: 'System SLA Monitor', status: 'In Review' }
  ];

  const performanceTrendData = [
    { month: 'Feb', score: dept.performance_score - 6, sla: dept.sla_compliance_percent - 4, satisfaction: dept.citizen_satisfaction - 0.3 },
    { month: 'Mar', score: dept.performance_score - 4, sla: dept.sla_compliance_percent - 3, satisfaction: dept.citizen_satisfaction - 0.2 },
    { month: 'Apr', score: dept.performance_score - 2, sla: dept.sla_compliance_percent - 2, satisfaction: dept.citizen_satisfaction - 0.1 },
    { month: 'May', score: dept.performance_score - 1, sla: dept.sla_compliance_percent - 1, satisfaction: dept.citizen_satisfaction },
    { month: 'Jun', score: dept.performance_score, sla: dept.sla_compliance_percent, satisfaction: dept.citizen_satisfaction },
    { month: 'Jul', score: dept.performance_score, sla: dept.sla_compliance_percent, satisfaction: dept.citizen_satisfaction }
  ];

  return {
    department: dept,
    scorecard,
    monthlyStats,
    complaintCategories,
    officerPerformance,
    citizenFeedback,
    recentActivities,
    performanceTrendData
  };
}

// Get Analytics & Trend Data for Recharts
export function getAnalyticsTrendsData(): AnalyticsTrendData {
  const records = departmentPerformanceStore;

  const departmentComparison = records.map(r => ({
    department: r.department_name.length > 20 ? r.department_name.substring(0, 18) + '...' : r.department_name,
    score: r.performance_score,
    sla: r.sla_compliance_percent,
    satisfaction: Math.round(r.citizen_satisfaction * 20) // convert to 100 scale for comparison
  }));

  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const slaComplianceTrend = months.map((m, idx) => ({
    month: m,
    'Public Health': Math.min(100, 92 + idx * 1.1),
    'Water Supply': Math.min(100, 86 + idx * 1.0),
    'Electrical': Math.min(100, 90 + idx * 1.2),
    'Engineering': Math.min(100, 80 + idx * 1.0),
    'Town Planning': Math.min(100, 68 + idx * 1.2),
    'Drainage': Math.min(100, 60 + idx * 1.4)
  }));

  const complaintResolutionTrend = months.map((m, idx) => ({
    month: m,
    received: 6200 + idx * 300,
    resolved: 5800 + idx * 320,
    pending: 400 - idx * 20
  }));

  const citizenSatisfactionDistribution = [
    { ratingRange: '5 Stars (Excellent)', percentage: 62, count: 4960 },
    { ratingRange: '4 Stars (Good)', percentage: 24, count: 1920 },
    { ratingRange: '3 Stars (Average)', percentage: 9, count: 720 },
    { ratingRange: '2 Stars (Poor)', percentage: 3, count: 240 },
    { ratingRange: '1 Star (Critical)', percentage: 2, count: 160 }
  ];

  const monthlyPerformanceTrend = months.map((m, idx) => ({
    month: m,
    overallAvgScore: 82 + idx * 1.5,
    targetScore: 90
  }));

  const sortedRanking = [...records]
    .sort((a, b) => b.performance_score - a.performance_score)
    .map((r, idx) => ({
      rank: idx + 1,
      department: r.department_name,
      score: r.performance_score
    }));

  return {
    departmentComparison,
    slaComplianceTrend,
    complaintResolutionTrend,
    citizenSatisfactionDistribution,
    monthlyPerformanceTrend,
    departmentRanking: sortedRanking
  };
}
