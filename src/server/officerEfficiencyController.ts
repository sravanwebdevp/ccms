import {
  OfficerEfficiencyRecord,
  OfficerEfficiencyDashboardData,
  OfficerEfficiencyPerformanceLevel,
  OfficerEfficiencyTrend
} from '../types/efficiency.js';

export const officerEfficiencyStore: Map<string, OfficerEfficiencyRecord> = new Map();

// Helper to determine performance level & status
export function getPerformanceLevel(score: number): OfficerEfficiencyPerformanceLevel {
  if (score >= 90) return 'Outstanding';
  if (score >= 75) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Needs Improvement';
  return 'Critical';
}

export function seedOfficerEfficiencyStore() {
  const seedOfficers: Omit<OfficerEfficiencyRecord, 'efficiency_id' | 'calculated_at' | 'updated_at'>[] = [
    {
      officer_id: 'GVMC-OFF-402',
      officer_name: 'Sri K. V. Satyanarayana',
      employee_id: 'EMP-98210',
      department: 'Engineering & Public Works',
      designation: 'Assistant Executive Engineer',
      zone: 'Zone 4 - Gajuwaka',
      efficiency_score: 92.4,
      performance_level: 'Outstanding',
      trend: 'Improving',
      assigned_count: 45,
      resolved_count: 43,
      pending_count: 2,
      overdue_count: 0,
      citizen_rating: 4.8,
      sla_compliance_percent: 97.8,
      avg_resolution_hours: 14.2,
      escalation_count: 0,
      rank_city: 1,
      rank_department: 1,
      breakdown: {
        complaintResolutionRate: { score: 28.7, maxWeight: 30, valueLabel: "95.6%", status: "High Performance", reason: "Resolved 43 out of 45 assigned complaints within SLA." },
        slaCompliance: { score: 24.5, maxWeight: 25, valueLabel: "97.8%", status: "High Performance", reason: "Exceptional adherence to citizen charter deadlines." },
        averageResolutionTime: { score: 14.2, maxWeight: 15, valueLabel: "14.2 Hrs", status: "High Performance", reason: "Average turnaround time is 4.8 hours below civic norm." },
        citizenSatisfaction: { score: 14.4, maxWeight: 15, valueLabel: "4.8 / 5.0", status: "High Performance", reason: "Consistently positive feedback from Ward residents." },
        workloadHandling: { score: 8.5, maxWeight: 10, valueLabel: "45 Tasks", status: "Satisfactory", reason: "Managed heavy industrial zone workload efficiently." },
        escalationRate: { score: 5.0, maxWeight: 5, valueLabel: "0%", status: "High Performance", reason: "Zero commissioner or supervisor escalations." }
      },
      improvement_alerts: [],
      recommendations: [
        { type: "Recognition", action: "Award Certificate of Merit", reason: "Outstanding zero-escalation performance in Zone 4 industrial sector.", priority: "Medium" }
      ],
      history: [
        { periodLabel: 'Week 1', score: 89.0, timeframe: 'This Week' },
        { periodLabel: 'Week 2', score: 91.2, timeframe: 'This Week' },
        { periodLabel: 'Current', score: 92.4, timeframe: 'Today' }
      ]
    },
    {
      officer_id: 'GVMC-OFF-403',
      officer_name: 'Smt. Dr. M. Padmavathi',
      employee_id: 'EMP-76421',
      department: 'Public Health & Sanitation',
      designation: 'Chief Sanitary Inspector',
      zone: 'Zone 3 - MVP Colony',
      efficiency_score: 86.5,
      performance_level: 'Excellent',
      trend: 'Stable',
      assigned_count: 62,
      resolved_count: 57,
      pending_count: 5,
      overdue_count: 1,
      citizen_rating: 4.6,
      sla_compliance_percent: 91.9,
      avg_resolution_hours: 18.5,
      escalation_count: 1,
      rank_city: 2,
      rank_department: 1,
      breakdown: {
        complaintResolutionRate: { score: 27.5, maxWeight: 30, valueLabel: "91.9%", status: "High Performance", reason: "Strong resolution rate across 62 sanitation grievances." },
        slaCompliance: { score: 23.0, maxWeight: 25, valueLabel: "91.9%", status: "High Performance", reason: "Maintained robust SLA compliance despite volume." },
        averageResolutionTime: { score: 12.8, maxWeight: 15, valueLabel: "18.5 Hrs", status: "Satisfactory", reason: "Quick door-to-door garbage clearance response." },
        citizenSatisfaction: { score: 13.8, maxWeight: 15, valueLabel: "4.6 / 5.0", status: "High Performance", reason: "High resident appreciation in MVP Colony." },
        workloadHandling: { score: 7.4, maxWeight: 10, valueLabel: "62 Tasks", status: "Warning", reason: "High volume of daily sanitation requests." },
        escalationRate: { score: 4.0, maxWeight: 5, valueLabel: "1.6%", status: "Satisfactory", reason: "Minor delay on 1 street sweeping complaint." }
      },
      improvement_alerts: ["High daily workload volume"],
      recommendations: [
        { type: "Reallocate", action: "Deploy 3 junior sanitation inspectors to assist MVP Colony sector", reason: "Slight workload bottleneck observed.", priority: "Medium" }
      ],
      history: [
        { periodLabel: 'Week 1', score: 85.0, timeframe: 'This Week' },
        { periodLabel: 'Week 2', score: 86.0, timeframe: 'This Week' },
        { periodLabel: 'Current', score: 86.5, timeframe: 'Today' }
      ]
    },
    {
      officer_id: 'GVMC-OFF-404',
      officer_name: 'Sri B. Ramakrishna Rao',
      employee_id: 'EMP-55392',
      department: 'Water Supply & Drainage',
      designation: 'Assistant Engineer (Water)',
      zone: 'Zone 2 - Dwarakanagar',
      efficiency_score: 72.1,
      performance_level: 'Good',
      trend: 'Declining',
      assigned_count: 54,
      resolved_count: 42,
      pending_count: 12,
      overdue_count: 4,
      citizen_rating: 3.9,
      sla_compliance_percent: 77.7,
      avg_resolution_hours: 32.4,
      escalation_count: 3,
      rank_city: 8,
      rank_department: 2,
      breakdown: {
        complaintResolutionRate: { score: 23.3, maxWeight: 30, valueLabel: "77.7%", status: "Satisfactory", reason: "42 resolved out of 54 pipeline leakage complaints." },
        slaCompliance: { score: 19.4, maxWeight: 25, valueLabel: "77.7%", status: "Warning", reason: "Pipeline repair turnaround delayed by material shortages." },
        averageResolutionTime: { score: 10.2, maxWeight: 15, valueLabel: "32.4 Hrs", status: "Warning", reason: "Exceeds standard 24h water supply SLA." },
        citizenSatisfaction: { score: 11.7, maxWeight: 15, valueLabel: "3.9 / 5.0", status: "Satisfactory", reason: "Moderate feedback due to water pressure drops." },
        workloadHandling: { score: 6.0, maxWeight: 10, valueLabel: "54 Tasks", status: "Warning", reason: "High burst-pipe complaint density." },
        escalationRate: { score: 1.5, maxWeight: 5, valueLabel: "5.5%", status: "Warning", reason: "3 supervisor escalations recorded." }
      },
      improvement_alerts: ["Low SLA Compliance", "Slow Resolution Time", "High Escalation Rate"],
      recommendations: [
        { type: "Training", action: "Provide rapid pipe-welding technical training", reason: "Resolution time is 32.4 hours.", priority: "High" },
        { type: "Reallocate", action: "Shift 4 pending valve leakage complaints to Zone 1 team", reason: "Current workload exceeds sustainable bandwidth.", priority: "High" }
      ],
      history: [
        { periodLabel: 'Week 1', score: 76.5, timeframe: 'This Week' },
        { periodLabel: 'Week 2', score: 74.0, timeframe: 'This Week' },
        { periodLabel: 'Current', score: 72.1, timeframe: 'Today' }
      ]
    },
    {
      officer_id: 'GVMC-OFF-405',
      officer_name: 'Sri P. V. S. N. Murthy',
      employee_id: 'EMP-44210',
      department: 'Electrical & Streetlights',
      designation: 'Junior Engineer (Electrical)',
      zone: 'Zone 1 - Bheemili',
      efficiency_score: 54.8,
      performance_level: 'Needs Improvement',
      trend: 'Declining',
      assigned_count: 38,
      resolved_count: 24,
      pending_count: 14,
      overdue_count: 7,
      citizen_rating: 3.2,
      sla_compliance_percent: 63.1,
      avg_resolution_hours: 48.0,
      escalation_count: 5,
      rank_city: 15,
      rank_department: 3,
      breakdown: {
        complaintResolutionRate: { score: 18.9, maxWeight: 30, valueLabel: "63.1%", status: "Warning", reason: "Only 24 street light outages resolved." },
        slaCompliance: { score: 15.8, maxWeight: 25, valueLabel: "63.1%", status: "Critical Failure", reason: "Significant delay in replacement parts." },
        averageResolutionTime: { score: 7.2, maxWeight: 15, valueLabel: "48.0 Hrs", status: "Critical Failure", reason: "Takes 2 full days to resolve streetlight issues." },
        citizenSatisfaction: { score: 9.6, maxWeight: 15, valueLabel: "3.2 / 5.0", status: "Warning", reason: "Residents complaining of dark streets in Bheemili." },
        workloadHandling: { score: 3.3, maxWeight: 10, valueLabel: "38 Tasks", status: "Warning", reason: "Accumulating pending maintenance tickets." },
        escalationRate: { score: 0.0, maxWeight: 5, valueLabel: "13.1%", status: "Critical Failure", reason: "5 grievances escalated to Commissioner." }
      },
      improvement_alerts: ["Low SLA Compliance", "Slow Resolution Time", "High Escalation Rate", "Poor Citizen Feedback"],
      recommendations: [
        { type: "Mentor", action: "Assign Senior EE Sri Satyanarayana as mentor", reason: "Critical performance drop in electrical maintenance.", priority: "Immediate" },
        { type: "Reallocate", action: "Procure emergency LED inventory for Zone 1", reason: "Parts shortage causing 48-hour delays.", priority: "Immediate" }
      ],
      history: [
        { periodLabel: 'Week 1', score: 61.0, timeframe: 'This Week' },
        { periodLabel: 'Week 2', score: 58.2, timeframe: 'This Week' },
        { periodLabel: 'Current', score: 54.8, timeframe: 'Today' }
      ]
    },
    {
      officer_id: 'GVMC-OFF-406',
      officer_name: 'Smt. N. Lalitha Kumari',
      employee_id: 'EMP-33104',
      department: 'Town Planning & Enforcement',
      designation: 'Town Planning Officer',
      zone: 'Zone 5 - Seethammadara',
      efficiency_score: 95.2,
      performance_level: 'Outstanding',
      trend: 'Improving',
      assigned_count: 28,
      resolved_count: 27,
      pending_count: 1,
      overdue_count: 0,
      citizen_rating: 4.9,
      sla_compliance_percent: 98.5,
      avg_resolution_hours: 11.0,
      escalation_count: 0,
      rank_city: 1,
      rank_department: 1,
      breakdown: {
        complaintResolutionRate: { score: 29.5, maxWeight: 30, valueLabel: "96.4%", status: "High Performance", reason: "Resolved 27 out of 28 encroachment complaints." },
        slaCompliance: { score: 24.6, maxWeight: 25, valueLabel: "98.5%", status: "High Performance", reason: "Immaculate adherence to statutory building guidelines." },
        averageResolutionTime: { score: 14.8, maxWeight: 15, valueLabel: "11.0 Hrs", status: "High Performance", reason: "Rapid enforcement response." },
        citizenSatisfaction: { score: 14.7, maxWeight: 15, valueLabel: "4.9 / 5.0", status: "High Performance", reason: "Exceptional resident satisfaction." },
        workloadHandling: { score: 6.6, maxWeight: 10, valueLabel: "28 Tasks", status: "Satisfactory", reason: "Controlled encroachment workload." },
        escalationRate: { score: 5.0, maxWeight: 5, valueLabel: "0%", status: "High Performance", reason: "Zero escalations." }
      },
      improvement_alerts: [],
      recommendations: [
        { type: "Recognition", action: "Public Commendation by Municipal Commissioner", reason: "Highest efficiency score across GVMC Town Planning.", priority: "Low" }
      ],
      history: [
        { periodLabel: 'Week 1', score: 94.0, timeframe: 'This Week' },
        { periodLabel: 'Week 2', score: 94.8, timeframe: 'This Week' },
        { periodLabel: 'Current', score: 95.2, timeframe: 'Today' }
      ]
    }
  ];

  seedOfficers.forEach((o, index) => {
    const id = `EFF-${1001 + index}`;
    officerEfficiencyStore.set(id, {
      ...o,
      efficiency_id: id,
      calculated_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  });
}

// Seed on startup if empty
if (officerEfficiencyStore.size === 0) {
  seedOfficerEfficiencyStore();
}

export function recalculateAllOfficerEfficiencies() {
  officerEfficiencyStore.forEach((record) => {
    // Recompute score based on weighted breakdown
    const crRate = record.resolved_count / Math.max(1, record.assigned_count);
    const slaPercent = record.sla_compliance_percent / 100;
    const timeScore = Math.max(0, 15 * (1 - (record.avg_resolution_hours / 72)));
    const satScore = 15 * (record.citizen_rating / 5.0);
    const workloadScore = Math.min(10, 10 * (1 - (record.pending_count / Math.max(1, record.assigned_count))));
    const escScore = Math.max(0, 5 * (1 - (record.escalation_count / Math.max(1, record.assigned_count))));

    const cRateWeighted = Number((crRate * 30).toFixed(1));
    const slaWeighted = Number((slaPercent * 25).toFixed(1));
    const timeWeighted = Number((timeScore).toFixed(1));
    const satWeighted = Number((satScore).toFixed(1));
    const workloadWeighted = Number((workloadScore).toFixed(1));
    const escWeighted = Number((escScore).toFixed(1));

    const totalScore = Number((cRateWeighted + slaWeighted + timeWeighted + satWeighted + workloadWeighted + escWeighted).toFixed(1));
    const clampedScore = Math.min(100, Math.max(0, totalScore));

    record.efficiency_score = clampedScore;
    record.performance_level = getPerformanceLevel(clampedScore);
    record.updated_at = new Date().toISOString();
  });
}

export function getOfficerEfficiencyDashboardData(userRole: string, currentUserOfficerId?: string): OfficerEfficiencyDashboardData {
  recalculateAllOfficerEfficiencies();
  let records = Array.from(officerEfficiencyStore.values());

  // If role is officer, filter to only their own record
  if (userRole === 'officer' && currentUserOfficerId) {
    records = records.filter(r => r.officer_id === currentUserOfficerId || r.officer_name.toLowerCase().includes('satyanarayana'));
  }

  const totalOfficers = records.length;
  const outstandingOfficersCount = records.filter(r => r.performance_level === 'Outstanding' || r.performance_level === 'Excellent').length;
  const avgScore = totalOfficers > 0 ? Number((records.reduce((acc, r) => acc + r.efficiency_score, 0) / totalOfficers).toFixed(1)) : 0;
  const lowPerformingCount = records.filter(r => r.performance_level === 'Needs Improvement' || r.performance_level === 'Critical').length;

  // Find highest SLA compliance
  let bestSla = { officerName: 'N/A', percent: 0 };
  records.forEach(r => {
    if (r.sla_compliance_percent > bestSla.percent) {
      bestSla = { officerName: r.officer_name, percent: r.sla_compliance_percent };
    }
  });

  const avgSatisfaction = totalOfficers > 0 ? Number((records.reduce((acc, r) => acc + r.citizen_rating, 0) / totalOfficers).toFixed(1)) : 0;

  // Rankings
  const sortedByScore = [...records].sort((a, b) => b.efficiency_score - a.efficiency_score);
  const rankings = sortedByScore.map((r, idx) => ({
    rank: idx + 1,
    officer_id: r.officer_id,
    officer_name: r.officer_name,
    department: r.department,
    efficiency_score: r.efficiency_score,
    performance_level: r.performance_level,
    trend: r.trend
  }));

  return {
    totalOfficers,
    outstandingOfficersCount,
    averageEfficiencyScore: avgScore,
    lowPerformingOfficersCount: lowPerformingCount,
    highestSlaCompliance: bestSla,
    averageCitizenSatisfaction: avgSatisfaction,
    officers: records,
    rankings,
    historicalTrends: {
      today: [
        { label: '08:00 AM', cityAvg: 81.2 },
        { label: '12:00 PM', cityAvg: 83.5 },
        { label: '04:00 PM', cityAvg: 84.1 },
        { label: '08:00 PM', cityAvg: 84.6 }
      ],
      thisWeek: [
        { label: 'Mon', cityAvg: 82.0 },
        { label: 'Tue', cityAvg: 82.8 },
        { label: 'Wed', cityAvg: 83.5 },
        { label: 'Thu', cityAvg: 84.0 },
        { label: 'Fri', cityAvg: 84.6 }
      ],
      thisMonth: [
        { label: 'Week 1', cityAvg: 80.5 },
        { label: 'Week 2', cityAvg: 82.1 },
        { label: 'Week 3', cityAvg: 83.9 },
        { label: 'Week 4', cityAvg: 84.6 }
      ],
      lastQuarter: [
        { label: 'Month 1', cityAvg: 78.4 },
        { label: 'Month 2', cityAvg: 81.0 },
        { label: 'Month 3', cityAvg: 84.6 }
      ]
    }
  };
}
