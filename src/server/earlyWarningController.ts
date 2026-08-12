import { Grievance, EarlyWarningItem, EarlyWarningKPIs, EarlyWarningRiskLevel, DepartmentWarningSummary } from '../types/ccms.js';
import { MOCK_GRIEVANCES } from '../data/gvmcData.js';

// In-memory store for Early Warning Records
export const earlyWarningsStore: Map<string, EarlyWarningItem> = new Map();

export interface EarlyWarningNotificationLog {
  id: string;
  complaint_id: string;
  recipient_role: 'Officer' | 'Supervisor' | 'Commissioner';
  recipient_name: string;
  channel: 'Dashboard Notification' | 'Email' | 'SMS' | 'Push Notification';
  title: string;
  message: string;
  timestamp: string;
  risk_level: EarlyWarningRiskLevel;
}

export const notificationLogsStore: EarlyWarningNotificationLog[] = [];

// Helper: Calculate Remaining SLA Hours from SLA Due Date
export function calculateRemainingHours(dueDateIso: string): number {
  const due = new Date(dueDateIso).getTime();
  const now = Date.now();
  const diffMs = due - now;
  return Math.round((diffMs / (1000 * 60 * 60)) * 10) / 10;
}

// Calculate Risk Level based on Remaining Hours
export function determineRiskLevel(remainingHours: number, status: Grievance['status']): EarlyWarningRiskLevel {
  if (status === 'RESOLVED') return 'Safe';
  if (remainingHours < 0) return 'SLA Violated';
  if (remainingHours <= 6) return 'Critical';
  if (remainingHours <= 24) return 'Warning';
  if (remainingHours <= 48) return 'Attention';
  return 'Safe';
}

// Auto Escalation Level Rule:
// 6 Hours Remaining -> Officer
// 3 Hours Remaining -> Supervisor
// 1 Hour Remaining -> Commissioner
// Deadline Crossed -> SLA Violated & Commissioner
export function determineEscalationLevel(remainingHours: number, currentEscalation: 'Officer' | 'Supervisor' | 'Commissioner'): 'Officer' | 'Supervisor' | 'Commissioner' {
  if (remainingHours <= 1 || remainingHours < 0) return 'Commissioner';
  if (remainingHours <= 3) return 'Supervisor';
  return currentEscalation || 'Officer';
}

// Generate Smart Recommendation with Explanation
export function generateSmartRecommendation(
  remainingHours: number,
  priorityScore: number,
  department: string,
  officerName: string,
  riskLevel: EarlyWarningRiskLevel,
  status: Grievance['status']
): { action: string; explanation: string } {
  if (status === 'RESOLVED') {
    return {
      action: 'Archive Complaint & Citizen Rating Inspection',
      explanation: 'Grievance successfully resolved within SLA window. No further intervention required.'
    };
  }

  if (riskLevel === 'SLA Violated' || remainingHours < 0) {
    return {
      action: 'Immediate Site Inspection & Emergency Dispatch',
      explanation: `SLA deadline crossed by ${Math.abs(remainingHours)}h. Executive clearance issued to ${officerName} for rapid intervention.`
    };
  }

  if (remainingHours <= 1) {
    return {
      action: 'Escalate to Commissioner & Rapid Directive',
      explanation: `Under 1 hour remaining (${remainingHours}h left). Direct Commissioner alert issued for emergency departmental coordination.`
    };
  }

  if (remainingHours <= 3) {
    return {
      action: 'Escalate to Supervisor & Deploy Backup Unit',
      explanation: `Critical time window (<3 hours remaining). Zonal Supervisor notified to reassign secondary officer to assist ${officerName}.`
    };
  }

  if (remainingHours <= 6) {
    if (priorityScore >= 80) {
      return {
        action: 'Prioritize Complaint & Dispatch Immediate Team',
        explanation: `Critical risk score (${priorityScore}/100) with only ${remainingHours}h remaining. Top priority for ${department}.`
      };
    }
    return {
      action: 'Assign Additional Officer & Workforce Boost',
      explanation: `${remainingHours}h remaining before SLA breach. Additional field staff recommended for ${officerName}'s team.`
    };
  }

  if (remainingHours <= 24) {
    if (department === 'Water Supply & Sewerage' || department === 'Water Works Division') {
      return {
        action: 'Immediate Site Inspection & Pressure Valve Isolation',
        explanation: `Water infrastructure incident nearing 24h threshold. Heavy public impact risk in dense residential zone.`
      };
    }
    return {
      action: 'Prioritize Complaint Execution',
      explanation: `${remainingHours}h remaining (${riskLevel} Risk). Field officer requested to update active progress notes.`
    };
  }

  if (remainingHours <= 48) {
    return {
      action: 'Transfer Complaint or Schedule Field Inspection',
      explanation: `24-48h SLA window active. Ensure equipment procurement and route alignment in ${department}.`
    };
  }

  return {
    action: 'Routine Inspection & Standard SLA Tracking',
    explanation: `SLA timer well within safe parameters (${remainingHours}h remaining). Standard workflow active.`
  };
}

// Convert a Grievance into an Early Warning Item
export function buildEarlyWarningItem(g: Grievance): EarlyWarningItem {
  const remainingHours = calculateRemainingHours(g.slaDueDate);
  const riskLevel = determineRiskLevel(remainingHours, g.status);
  const currentEscalation: 'Officer' | 'Supervisor' | 'Commissioner' = g.escalatedToSupervisor ? 'Supervisor' : 'Officer';
  const escalationLevel = determineEscalationLevel(remainingHours, currentEscalation);
  const priorityScore = g.priority_score ?? (g.priority === 'Emergency' ? 90 : g.priority === 'High' ? 70 : 40);

  const recommendation = generateSmartRecommendation(
    remainingHours,
    priorityScore,
    g.department,
    g.assignedOfficerName,
    riskLevel,
    g.status
  );

  return {
    warning_id: `EW-${g.id}`,
    complaint_id: g.id,
    title: g.title || `${g.category} - ${g.subCategory}`,
    citizen_name: g.citizenName,
    department: g.department,
    zone: g.zone,
    wardNo: g.wardNo,
    assigned_officer: g.assignedOfficerName,
    assigned_officer_role: g.assignedOfficerRole,
    priority: g.priority,
    priority_score: priorityScore,
    remaining_hours: remainingHours,
    risk_level: riskLevel,
    status: g.status,
    escalation_level: escalationLevel,
    recommended_action: recommendation.action,
    recommendation_reason: recommendation.explanation,
    warning_generated_at: new Date().toISOString(),
    notification_sent: riskLevel !== 'Safe',
    resolved: g.status === 'RESOLVED',
    sla_due_date: g.slaDueDate,
    timeline: g.timeline || []
  };
}

// Seed Initial Early Warnings Store
export function seedEarlyWarningsStore() {
  if (earlyWarningsStore.size > 0) return;

  MOCK_GRIEVANCES.forEach(g => {
    const ewItem = buildEarlyWarningItem(g);
    earlyWarningsStore.set(g.id, ewItem);
  });
}

// Run Periodic or On-Demand SLA Check
export function runSLACheck(): {
  updatedCount: number;
  newWarningsGenerated: number;
  autoEscalatedCount: number;
  logs: EarlyWarningNotificationLog[];
} {
  seedEarlyWarningsStore();

  let updatedCount = 0;
  let newWarningsGenerated = 0;
  let autoEscalatedCount = 0;
  const newLogs: EarlyWarningNotificationLog[] = [];

  const nowStr = new Date().toISOString();

  earlyWarningsStore.forEach((item, id) => {
    const previousRisk = item.risk_level;
    const previousEscalation = item.escalation_level;

    const remainingHours = calculateRemainingHours(item.sla_due_date);
    const newRisk = determineRiskLevel(remainingHours, item.status);
    const newEscalation = determineEscalationLevel(remainingHours, previousEscalation);

    const recommendation = generateSmartRecommendation(
      remainingHours,
      item.priority_score,
      item.department,
      item.assigned_officer,
      newRisk,
      item.status
    );

    item.remaining_hours = remainingHours;
    item.risk_level = newRisk;
    item.escalation_level = newEscalation;
    item.recommended_action = recommendation.action;
    item.recommendation_reason = recommendation.explanation;
    item.warning_generated_at = nowStr;

    updatedCount++;

    // Check if new warning state or auto-escalation triggered
    if (newRisk !== 'Safe' && previousRisk === 'Safe') {
      newWarningsGenerated++;
      // Log notification to Officer
      const logObj: EarlyWarningNotificationLog = {
        id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        complaint_id: id,
        recipient_role: 'Officer',
        recipient_name: item.assigned_officer,
        channel: 'Dashboard Notification',
        title: `⚠️ Early SLA Warning (${newRisk})`,
        message: `Grievance ${id} in ${item.department} has ${remainingHours}h remaining before SLA violation.`,
        timestamp: nowStr,
        risk_level: newRisk
      };
      notificationLogsStore.push(logObj);
      newLogs.push(logObj);
    }

    if (newEscalation !== previousEscalation) {
      autoEscalatedCount++;
      // Log auto-escalation notification to Supervisor or Commissioner
      const logObj: EarlyWarningNotificationLog = {
        id: `ESC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        complaint_id: id,
        recipient_role: newEscalation,
        recipient_name: newEscalation === 'Commissioner' ? 'Commissioner GVMC' : `Zonal Supervisor (${item.zone})`,
        channel: 'Email',
        title: `🚨 Auto Escalation Triggered (${newEscalation} Level)`,
        message: `Complaint ${id} auto-escalated to ${newEscalation} due to critical SLA threshold (${remainingHours}h remaining).`,
        timestamp: nowStr,
        risk_level: newRisk
      };
      notificationLogsStore.push(logObj);
      newLogs.push(logObj);
    }
  });

  return {
    updatedCount,
    newWarningsGenerated,
    autoEscalatedCount,
    logs: newLogs
  };
}

// Calculate KPI Dashboard Statistics
export function getEarlyWarningKPIs(userRole?: string, departmentFilter?: string): EarlyWarningKPIs {
  seedEarlyWarningsStore();

  let items = Array.from(earlyWarningsStore.values());

  if (departmentFilter && departmentFilter !== 'ALL') {
    items = items.filter(i => i.department.toLowerCase().includes(departmentFilter.toLowerCase()));
  }

  const active = items.filter(i => !i.resolved && i.status !== 'RESOLVED');
  const totalActiveComplaints = active.length;

  const complaintsNearSLA = active.filter(i => i.remaining_hours >= 6 && i.remaining_hours <= 24).length;
  const criticalComplaints = active.filter(i => i.remaining_hours >= 0 && i.remaining_hours < 6).length;
  const slaViolationsToday = active.filter(i => i.remaining_hours < 0 || i.risk_level === 'SLA Violated').length;
  const escalatedComplaints = active.filter(i => i.escalation_level === 'Supervisor' || i.escalation_level === 'Commissioner' || i.status === 'ESCALATED').length;
  const resolvedBeforeSLA = items.filter(i => i.resolved && i.remaining_hours >= 0).length;

  return {
    totalActiveComplaints,
    complaintsNearSLA,
    criticalComplaints,
    slaViolationsToday,
    escalatedComplaints,
    resolvedBeforeSLA
  };
}

// Get Department-Wise Summary
export function getDepartmentWarningSummaries(): DepartmentWarningSummary[] {
  seedEarlyWarningsStore();
  const map = new Map<string, DepartmentWarningSummary>();

  earlyWarningsStore.forEach(item => {
    const dept = item.department || 'General Administration';
    if (!map.has(dept)) {
      map.set(dept, {
        department: dept,
        total: 0,
        critical: 0,
        warning: 0,
        attention: 0,
        violated: 0
      });
    }

    const summary = map.get(dept)!;
    summary.total++;
    if (item.risk_level === 'Critical') summary.critical++;
    else if (item.risk_level === 'Warning') summary.warning++;
    else if (item.risk_level === 'Attention') summary.attention++;
    else if (item.risk_level === 'SLA Violated') summary.violated++;
  });

  return Array.from(map.values());
}

// Background Task Scheduler (runs every 5 minutes)
let schedulerTimer: NodeJS.Timeout | null = null;

export function initSlaMonitorScheduler() {
  if (schedulerTimer) return;

  // Run initial check
  runSLACheck();

  // Set 5-minute interval (300,000 ms)
  schedulerTimer = setInterval(() => {
    try {
      runSLACheck();
    } catch (err) {
      console.error('[SLA Monitor Scheduler Error]:', err);
    }
  }, 5 * 60 * 1000);
}
