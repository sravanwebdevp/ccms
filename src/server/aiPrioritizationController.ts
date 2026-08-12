import { Grievance, PriorityCalculationRequest, PriorityCalculationResult, PriorityStatistics } from '../types/ccms.js';
import { complaintsStore } from './aiCategorizationController.js';

/**
 * Calculates Priority Score (0-100), Level, and Explainable Reasons
 * based on multi-criteria weighting business rules.
 */
export function calculateComplaintPriority(req: PriorityCalculationRequest): PriorityCalculationResult {
  const description = (req.description || '').toLowerCase();
  const location = (req.location || '').toLowerCase();
  const category = (req.category || '').toLowerCase();
  const department = (req.department || '').toLowerCase();
  const severity = (req.severity || 'High').toString();
  const keywords = (req.keywords || []).map(k => k.toLowerCase());

  const reasons: string[] = [];

  // 1. Severity Level Score (Max 35 points)
  let severityScore = 15;
  if (severity.toLowerCase() === 'critical') {
    severityScore = 35;
    reasons.push('Critical Severity Level identified by AI Engine');
  } else if (severity.toLowerCase() === 'high') {
    severityScore = 25;
    reasons.push('High Severity Level requirement');
  } else if (severity.toLowerCase() === 'medium') {
    severityScore = 15;
    reasons.push('Medium Severity Level');
  } else {
    severityScore = 5;
    reasons.push('Low Severity Level');
  }

  // 2. Location Importance Score (Max 20 points)
  let locationScore = 6;
  const combinedText = `${description} ${location} ${keywords.join(' ')}`;
  
  if (combinedText.includes('hospital') || combinedText.includes('medical') || combinedText.includes('clinic') || combinedText.includes('nursing home')) {
    locationScore = 20;
    reasons.push('Location Importance: Near Hospital / Medical Facilities');
  } else if (combinedText.includes('school') || combinedText.includes('college') || combinedText.includes('university') || combinedText.includes('institution')) {
    locationScore = 18;
    reasons.push('Location Importance: Near Educational Institution / School Zone');
  } else if (combinedText.includes('railway') || combinedText.includes('bus stand') || combinedText.includes('station') || combinedText.includes('transit hub')) {
    locationScore = 16;
    reasons.push('Location Importance: Near Major Transit Hub / Railway / Bus Stand');
  } else if (combinedText.includes('collectorate') || combinedText.includes('gvmc hq') || combinedText.includes('government office') || combinedText.includes('court')) {
    locationScore = 16;
    reasons.push('Location Importance: High-Priority Government Facility Zone');
  } else if (combinedText.includes('market') || combinedText.includes('rythu bazar') || combinedText.includes('commercial') || combinedText.includes('complex')) {
    locationScore = 14;
    reasons.push('Location Importance: High Density Commercial / Rythu Bazar Area');
  } else if (combinedText.includes('highway') || combinedText.includes('main road') || combinedText.includes('arterial') || combinedText.includes('junction')) {
    locationScore = 12;
    reasons.push('Location Importance: Main Arterial Road / Junction Traffic Route');
  } else {
    reasons.push('Location: Standard Residential Ward Area');
  }

  // 3. Complaint Category & Service Criticality (Max 15 points)
  let categoryScore = 8;
  if (category.includes('water') || department.includes('water') || combinedText.includes('leak') || combinedText.includes('pipeline')) {
    categoryScore = 15;
    reasons.push('Essential Service: Water Supply & Clean Drinking Line Security');
  } else if (category.includes('drainage') || category.includes('sewage') || combinedText.includes('sewer') || combinedText.includes('overflow')) {
    categoryScore = 14;
    reasons.push('Public Sanitation: Sewage Overflow & Drainage Contamination Hazard');
  } else if (category.includes('garbage') || category.includes('solid waste') || combinedText.includes('trash')) {
    categoryScore = 12;
    reasons.push('Public Health: Solid Waste Accumulation & Sanitation Hazard');
  } else if (category.includes('road') || combinedText.includes('pothole') || combinedText.includes('accident')) {
    categoryScore = 12;
    reasons.push('Infrastructure Risk: Road Surface Damage & Commuter Hazard');
  } else if (category.includes('street light') || combinedText.includes('electric') || combinedText.includes('dark')) {
    categoryScore = 10;
    reasons.push('Public Safety: Dark Spot & Electrical Pole Hazard');
  } else {
    categoryScore = 6;
    reasons.push('Standard Civic Administrative Service');
  }

  // 4. Public Impact Score (Max 10 points)
  let publicImpactScore = 4;
  if (combinedText.includes('hospital') || combinedText.includes('school') || combinedText.includes('epidemic') || combinedText.includes('outbreak') || combinedText.includes('burst')) {
    publicImpactScore = 10;
    reasons.push('High Citizen Impact: Multiple Households / Essential Facilities Affected');
  } else if (combinedText.includes('traffic') || combinedText.includes('block') || combinedText.includes('stink') || combinedText.includes('danger')) {
    publicImpactScore = 8;
    reasons.push('Public Safety Risk & Traffic Disruption Impact');
  } else if (combinedText.includes('contamination') || combinedText.includes('overflow')) {
    publicImpactScore = 7;
    reasons.push('Environmental & Health Risk to Neighborhood Citizens');
  } else {
    publicImpactScore = 4;
    reasons.push('Localized Individual Citizen Impact');
  }

  // 5. Repeat Complaints & History Score (Max 10 points)
  let repeatComplaintScore = 2;
  // Count matching complaints in store
  let matchCount = 0;
  complaintsStore.forEach((existing) => {
    if (existing.id !== req.complaintId) {
      if (existing.category && category && existing.category.toLowerCase().includes(category)) {
        matchCount++;
      } else if (existing.address && location && existing.address.toLowerCase().includes(location.slice(0, 10))) {
        matchCount++;
      }
    }
  });

  if (matchCount >= 2) {
    repeatComplaintScore = 10;
    reasons.push(`Repeated Complaint Detected: ${matchCount} previous incidents logged in same sector`);
  } else if (matchCount === 1) {
    repeatComplaintScore = 6;
    reasons.push('Prior Related Complaint Detected in Same Locality');
  } else {
    repeatComplaintScore = 2;
    reasons.push('First Incident Registered at Location');
  }

  // 6. Remaining SLA Time Score (Max 10 points)
  let slaTimeScore = 3;
  if (req.createdAt && req.slaHours) {
    const createdTime = new Date(req.createdAt).getTime();
    const nowTime = Date.now();
    const elapsedHours = (nowTime - createdTime) / (1000 * 3600);
    const remainingHours = req.slaHours - elapsedHours;

    if (remainingHours <= 0) {
      slaTimeScore = 10;
      reasons.push('SLA Breached: Requires immediate emergency escalation');
    } else if (remainingHours / req.slaHours < 0.25) {
      slaTimeScore = 8;
      reasons.push('SLA Expiry Warning: Less than 25% statutory time remaining');
    } else if (remainingHours / req.slaHours < 0.5) {
      slaTimeScore = 6;
      reasons.push('Mid SLA Phase: 50% statutory timeline remaining');
    } else {
      slaTimeScore = 3;
      reasons.push('Fresh Registration: Statutory SLA timer active');
    }
  } else {
    slaTimeScore = 3;
  }

  // Calculate final score bounded 0 - 100
  const rawScore = severityScore + locationScore + categoryScore + publicImpactScore + repeatComplaintScore + slaTimeScore;
  const score = Math.min(100, Math.max(0, rawScore));

  // Determine Level
  let level: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  if (score >= 81) {
    level = 'Critical';
  } else if (score >= 61) {
    level = 'High';
  } else if (score >= 31) {
    level = 'Medium';
  } else {
    level = 'Low';
  }

  return {
    score,
    level,
    reasons,
    breakdown: {
      severityScore,
      locationScore,
      categoryScore,
      publicImpactScore,
      repeatComplaintScore,
      slaTimeScore
    },
    generated_at: new Date().toISOString()
  };
}

/**
 * Recalculates priority for a specific complaint in store and persists updates
 */
export function recalculateGrievancePriority(complaintId: string, role?: string): Grievance | null {
  const grievance = complaintsStore.get(complaintId.toUpperCase());
  if (!grievance) return null;

  const result = calculateComplaintPriority({
    complaintId: grievance.id,
    category: grievance.ai_category || grievance.category,
    department: grievance.ai_department || grievance.department,
    location: grievance.address || grievance.zone,
    description: grievance.description,
    severity: grievance.ai_severity || 'High',
    keywords: grievance.ai_keywords || [],
    createdAt: grievance.createdAt,
    slaHours: grievance.slaHours,
    userRole: role as any
  });

  grievance.priority_score = result.score;
  grievance.priority_level = result.level;
  grievance.priority_reason = result.reasons;
  grievance.priority_generated_at = result.generated_at;

  complaintsStore.set(grievance.id.toUpperCase(), grievance);
  return grievance;
}

/**
 * Calculates aggregate priority statistics for Commissioner & Supervisor analytics
 */
export function getPriorityStatistics(): PriorityStatistics {
  const all = Array.from(complaintsStore.values());
  const total = all.length;

  let criticalCount = 0;
  let highCount = 0;
  let mediumCount = 0;
  let lowCount = 0;
  let totalScoreSum = 0;

  all.forEach((item) => {
    // If priority_score not yet set, calculate on the fly
    const score = item.priority_score ?? (item.priority === 'Emergency' ? 88 : item.priority === 'High' ? 72 : 45);
    totalScoreSum += score;

    const lvl = item.priority_level || (score >= 81 ? 'Critical' : score >= 61 ? 'High' : score >= 31 ? 'Medium' : 'Low');
    if (lvl === 'Critical') criticalCount++;
    else if (lvl === 'High') highCount++;
    else if (lvl === 'Medium') mediumCount++;
    else lowCount++;
  });

  const avgScore = total > 0 ? Math.round(totalScoreSum / total) : 0;

  return {
    total,
    criticalCount,
    highCount,
    mediumCount,
    lowCount,
    averageScore: avgScore,
    distributionPercentage: {
      critical: total > 0 ? Math.round((criticalCount / total) * 100) : 0,
      high: total > 0 ? Math.round((highCount / total) * 100) : 0,
      medium: total > 0 ? Math.round((mediumCount / total) * 100) : 0,
      low: total > 0 ? Math.round((lowCount / total) * 100) : 0
    }
  };
}
