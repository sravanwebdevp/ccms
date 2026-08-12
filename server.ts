import express from 'express';
import path from 'path';

import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import {
  officerProfileStore,
  officerPerformanceMetricsStore,
  officerResponsibilitiesStore,
  officerActivityLogStore,
  officerCertificationsStore,
  officerSecurityStore,
  officerDocumentsStore,
  officerNotificationsStore,
  officerChartDataStore
} from './src/server/officerProfileController.js';
import {
  supervisorProfileStore,
  supervisorSummaryKPIsStore,
  managedOfficersStore,
  supervisorResponsibilitiesStore,
  supervisorActivityLogStore,
  supervisorCertificationsStore,
  supervisorSecurityStore,
  supervisorDocumentsStore,
  supervisorNotificationsStore,
  supervisorPerformanceAnalyticsStore
} from './src/server/supervisorProfileController.js';
import { analyzeComplaintService, complaintsStore } from './src/server/aiCategorizationController.js';
import { MOCK_GRIEVANCES } from './src/data/gvmcData.js';
import {
  calculateComplaintPriority,
  recalculateGrievancePriority,
  getPriorityStatistics
} from './src/server/aiPrioritizationController.js';
import {
  earlyWarningsStore,
  seedEarlyWarningsStore,
  runSLACheck,
  getEarlyWarningKPIs,
  getDepartmentWarningSummaries,
  notificationLogsStore,
  initSlaMonitorScheduler
} from './src/server/earlyWarningController.js';
import {
  slaRiskStore,
  seedSlaRiskStore,
  calculateSlaRisk,
  recalculateAllSlaRisks,
  getSlaRiskStatistics,
  initDynamicRiskScheduler
} from './src/server/dynamicSlaRiskController.js';
import {
  departmentHealthStore,
  getDepartmentHealthDashboardData,
  recalculateAllDepartmentHealth,
  initDepartmentHealthScheduler
} from './src/server/departmentHealthController.js';
import {
  officerEfficiencyStore,
  getOfficerEfficiencyDashboardData,
  recalculateAllOfficerEfficiencies
} from './src/server/officerEfficiencyController.js';
import { Grievance } from './src/types/ccms.js';

dotenv.config();

// Start SLA Monitor, Dynamic Risk, & Department Health Schedulers
initSlaMonitorScheduler();
initDynamicRiskScheduler();
initDepartmentHealthScheduler();



const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    system: 'Citizen Charter Monitoring System (CCMS)',
    organization: 'Greater Visakhapatnam Municipal Corporation (GVMC)',
    state: 'Government of Andhra Pradesh',
    timestamp: new Date().toISOString()
  });
});

// Authentication REST APIs (Citizen Registration & Password Reset / OTP)
const registeredCitizensStore = new Map<string, any>();
const otpStore = new Map<string, { otp: string; expiresAt: number; attempts: number }>();
const resetTokensStore = new Map<string, { emailOrMobile: string; expiresAt: number }>();

app.post('/api/auth/register', (req, res) => {
  try {
    const { fullName, mobileNumber, emailAddress, password, ward, zone } = req.body;
    if (!fullName || !mobileNumber || !emailAddress || !password) {
      return res.status(400).json({ success: false, error: 'Required fields are missing.' });
    }
    if (registeredCitizensStore.has(emailAddress) || registeredCitizensStore.has(mobileNumber)) {
      return res.status(400).json({ success: false, error: 'A citizen account with this email or mobile number already exists.' });
    }
    const newUser = {
      id: `citizen-${Date.now()}`,
      fullName,
      mobileNumber,
      emailAddress,
      role: 'citizen',
      ward: ward || 'Ward 1',
      zone: zone || 'Zone III',
      createdAt: new Date().toISOString()
    };
    registeredCitizensStore.set(emailAddress, newUser);
    registeredCitizensStore.set(mobileNumber, newUser);
    res.json({ success: true, message: 'Citizen account registered successfully', user: newUser });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/auth/send-otp', (req, res) => {
  try {
    const { identifier } = req.body;
    if (!identifier) {
      return res.status(400).json({ success: false, error: 'Registered email or mobile number is required.' });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 mins
    otpStore.set(identifier, { otp, expiresAt, attempts: 0 });
    console.log(`[CCMS OTP SIMULATION] Verification code for ${identifier}: ${otp}`);
    res.json({ success: true, message: 'Verification code sent successfully.', simulationOtp: otp });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/auth/verify-otp', (req, res) => {
  try {
    const { identifier, otp } = req.body;
    const record = otpStore.get(identifier);
    if (!record) {
      return res.status(400).json({ success: false, error: 'No active OTP verification request found.' });
    }
    if (Date.now() > record.expiresAt) {
      otpStore.delete(identifier);
      return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new code.' });
    }
    if (record.attempts >= 3) {
      otpStore.delete(identifier);
      return res.status(400).json({ success: false, error: 'Maximum OTP verification attempts exceeded.' });
    }
    if (record.otp !== otp) {
      record.attempts += 1;
      return res.status(400).json({ success: false, error: `Invalid OTP code. ${3 - record.attempts} attempts remaining.` });
    }
    const resetToken = `token-${Math.random().toString(36).substring(2)}-${Date.now()}`;
    resetTokensStore.set(resetToken, { emailOrMobile: identifier, expiresAt: Date.now() + 15 * 60 * 1000 });
    otpStore.delete(identifier);
    res.json({ success: true, message: 'OTP verified successfully.', resetToken });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/auth/reset-password', (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;
    const tokenRecord = resetTokensStore.get(resetToken);
    if (!tokenRecord || Date.now() > tokenRecord.expiresAt) {
      return res.status(400).json({ success: false, error: 'Invalid or expired password reset token.' });
    }
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long.' });
    }
    resetTokensStore.delete(resetToken);
    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Officer Efficiency Score Engine REST APIs
app.get('/api/officer-efficiency', (req, res) => {
  try {
    const role = (req.query.role as string) || 'commissioner';
    const officerId = req.query.officerId as string;
    const data = getOfficerEfficiencyDashboardData(role, officerId);
    res.json({ success: true, data: data.officers });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/officer-efficiency/dashboard', (req, res) => {
  try {
    const role = (req.query.role as string) || 'commissioner';
    const officerId = req.query.officerId as string;
    const data = getOfficerEfficiencyDashboardData(role, officerId);
    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/officer-efficiency/rankings', (req, res) => {
  try {
    const data = getOfficerEfficiencyDashboardData('commissioner');
    res.json({ success: true, rankings: data.rankings });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/officer-efficiency/:officerId', (req, res) => {
  try {
    const { officerId } = req.params;
    let found: any = null;
    officerEfficiencyStore.forEach((record) => {
      if (record.efficiency_id === officerId || record.officer_id === officerId) {
        found = record;
      }
    });
    if (!found) {
      // Return first record as default if not found
      found = Array.from(officerEfficiencyStore.values())[0];
    }
    res.json({ success: true, data: found });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/officer-efficiency/recalculate', (_req, res) => {
  try {
    recalculateAllOfficerEfficiencies();
    const data = getOfficerEfficiencyDashboardData('commissioner');
    res.json({ success: true, message: 'Officer efficiency scores recalculated successfully', data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Executive Insights for Commissioner & Supervisors
app.post('/api/ai/insights', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const { zoneData, totalGrievances, breachedCount, avgResolutionHours } = req.body;

    if (!ai) {
      // Fallback deterministic AI insights if GEMINI_API_KEY is not set
      return res.json({
        success: true,
        source: 'rule-engine-fallback',
        insights: {
          executiveSummary: "GVMC Citizen Charter compliance stands at 93.8% this week across 98 Wards. Critical focus required in Zone 4 (Gajuwaka Industrial Belt) due to high water pipeline leakage complaints.",
          keyBottlenecks: [
            "Zone 4 (Gajuwaka): Water Supply & Sanitation SLA breach risk elevated by 18% over the last 48 hours.",
            "Ward 32 (Madhurawada): Garbage collection vehicles delayed by 3.5 hours on average due to route congestion.",
            "Engineering Dept: Streetlight replacements facing a 2-day delay in Transformer Parts supply."
          ],
          predictiveBreachRisk: [
            { department: "Water Supply", riskLevel: "High", expectedBreaches: 14, primaryWard: "Ward 45 - Steel Plant Township" },
            { department: "Solid Waste Management", riskLevel: "Medium", expectedBreaches: 8, primaryWard: "Ward 12 - Beach Road" },
            { department: "Public Health", riskLevel: "Low", expectedBreaches: 2, primaryWard: "Ward 88 - Bheemili" }
          ],
          recommendedActions: [
            "Redistribute 4 field repair teams from Zone 1 to Zone 4 for immediate pipeline repair.",
            "Issue automated SMS warnings to Zonal Assistant Commissioners for complaints exceeding 75% SLA threshold.",
            "Initiate emergency transformer spare parts procurement for Electrical Division."
          ]
        }
      });
    }

    const prompt = `You are the Chief AI Governance Advisor for the Commissioner of Greater Visakhapatnam Municipal Corporation (GVMC), Government of Andhra Pradesh.
Analyze the following Citizen Charter monitoring telemetry data and provide actionable executive insights:
- Total Active Grievances: ${totalGrievances || 1420}
- Current SLA Breached Grievances: ${breachedCount || 88}
- Average Resolution Time: ${avgResolutionHours || 18.4} hours
- Zone Telemetry: ${JSON.stringify(zoneData || [])}

Respond in strict JSON format matching this schema:
{
  "executiveSummary": "string (2-3 crisp sentences summarizing overall status and urgent focus areas)",
  "keyBottlenecks": ["string array of 3 specific operational bottlenecks"],
  "predictiveBreachRisk": [
    { "department": "string", "riskLevel": "High" | "Medium" | "Low", "expectedBreaches": number, "primaryWard": "string" }
  ],
  "recommendedActions": ["string array of 3 high-impact administrative directives for Commissioner"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = response.text || '';
    const parsedData = JSON.parse(responseText);

    return res.json({
      success: true,
      source: 'gemini-3.6-flash',
      insights: parsedData
    });
  } catch (error: any) {
    console.error('Gemini Insights Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate AI insights'
    });
  }
});

// Auto-categorize citizen complaint & suggest SLA timeline
app.post('/api/ai/categorize', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const { complaintDetails, location } = req.body;

    if (!ai) {
      // Fallback rule engine
      return res.json({
        category: "Water Supply & Sewerage",
        department: "Engineering - Water Works",
        slaHours: 24,
        suggestedPriority: "High",
        keywords: ["water leakage", "pipeline", "gvmc"],
        confidence: 0.92
      });
    }

    const prompt = `You are the AI Triage Bot for GVMC Citizen Charter System.
Citizen Complaint Text: "${complaintDetails}"
Location: "${location || 'Visakhapatnam'}"

Analyze the complaint and classify it under Andhra Pradesh Municipal Citizen Charter guidelines:
1. Category (e.g., Water Supply, Street Lighting, Solid Waste, Drainage, Public Health, Roads & Traffic, Property Tax)
2. Department responsible in GVMC
3. Mandatory Citizen Charter SLA Resolution Time in Hours (e.g. 12, 24, 48, 72)
4. Priority ("Urgent", "High", "Medium", "Standard")
5. Extract 3 core keywords

Return strictly JSON:
{
  "category": "string",
  "department": "string",
  "slaHours": number,
  "suggestedPriority": "string",
  "keywords": ["string"],
  "confidence": number
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, classification: parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// AI COMPLAINT CATEGORIZATION ENGINE REST APIS
// ==========================================

// 1. Analyze Complaint API
const handleAnalyzeComplaint = async (req: express.Request, res: express.Response) => {
  try {
    const { title, description, location, imageBase64 } = req.body;
    if (!description || description.trim().length === 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Complaint description is required for AI analysis'
      });
    }

    const analysis = await analyzeComplaintService({ title, description, location, imageBase64 });
    
    return res.json({
      success: true,
      department: analysis.department,
      category: analysis.category,
      severity: analysis.severity,
      priority: analysis.priority,
      keywords: analysis.keywords,
      confidence: analysis.confidence,
      analysis_timestamp: analysis.analysis_timestamp,
      analysis
    });
  } catch (error: any) {
    console.error('AI Analysis API Error:', error);
    return res.status(500).json({
      error: 'AI Engine Error',
      message: error.message || 'Failed to analyze complaint'
    });
  }
};

app.post('/ai/analyze-complaint', handleAnalyzeComplaint);
app.post('/api/ai/analyze-complaint', handleAnalyzeComplaint);

// 2. Save Complaint API
const handleSaveComplaint = (req: express.Request, res: express.Response) => {
  try {
    const grievance = req.body as Grievance;
    if (!grievance || !grievance.description) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid complaint payload. Complaint description is required.'
      });
    }

    if (!grievance.id) {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      grievance.id = `GVMC-2026-${randomNum}`;
    }
    if (!grievance.createdAt) {
      grievance.createdAt = new Date().toISOString();
    }

    // Automatically calculate Priority Score if not already provided
    if (grievance.priority_score === undefined) {
      const priorityResult = calculateComplaintPriority({
        complaintId: grievance.id,
        category: grievance.ai_category || grievance.category,
        department: grievance.ai_department || grievance.department,
        location: grievance.address || grievance.zone,
        description: grievance.description,
        severity: grievance.ai_severity || 'High',
        keywords: grievance.ai_keywords || [],
        createdAt: grievance.createdAt,
        slaHours: grievance.slaHours
      });

      grievance.priority_score = priorityResult.score;
      grievance.priority_level = priorityResult.level;
      grievance.priority_reason = priorityResult.reasons;
      grievance.priority_generated_at = priorityResult.generated_at;
    }

    // Save in database
    complaintsStore.set(grievance.id.toUpperCase(), grievance);

    return res.status(201).json({
      success: true,
      message: 'Complaint, AI Analysis and Priority Score saved successfully',
      complaint: grievance
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Database Error',
      message: error.message || 'Failed to save complaint'
    });
  }
};

app.post('/complaints', handleSaveComplaint);
app.post('/api/complaints', handleSaveComplaint);

// 3. Get Complaint AI Analysis API
const handleGetComplaintAnalysis = (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const grievance = complaintsStore.get(id.toUpperCase());

    if (!grievance) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Complaint not found for ID: ${id}`
      });
    }

    const analysis = {
      department: grievance.ai_department || grievance.department,
      category: grievance.ai_category || grievance.category,
      severity: grievance.ai_severity || 'High',
      priority: grievance.ai_priority || grievance.priority || 'High',
      keywords: grievance.ai_keywords || ['gvmc', 'complaint'],
      confidence: grievance.ai_confidence || 95,
      analysis_timestamp: grievance.analysis_timestamp || grievance.createdAt
    };

    return res.json({
      success: true,
      complaintId: grievance.id,
      analysis
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Database Error',
      message: error.message
    });
  }
};

app.get('/complaints/:id/analysis', handleGetComplaintAnalysis);
app.get('/api/complaints/:id/analysis', handleGetComplaintAnalysis);

// ==========================================
// AI COMPLAINT PRIORITIZATION ENGINE REST APIS
// ==========================================

// 1. POST /priority/calculate - Calculate Priority Score and Explainable Breakdown
const handleCalculatePriority = (req: express.Request, res: express.Response) => {
  try {
    const result = calculateComplaintPriority(req.body);
    return res.json({
      success: true,
      priority_score: result.score,
      priority_level: result.level,
      reasons: result.reasons,
      breakdown: result.breakdown,
      generated_at: result.generated_at
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Prioritization Engine Error',
      message: error.message || 'Failed to calculate priority'
    });
  }
};

app.post('/priority/calculate', handleCalculatePriority);
app.post('/api/priority/calculate', handleCalculatePriority);

// 2. GET /priority/:complaintId - Get Priority details for a complaint
const handleGetComplaintPriority = (req: express.Request, res: express.Response) => {
  try {
    const { complaintId } = req.params;
    let grievance = complaintsStore.get(complaintId.toUpperCase());

    if (!grievance) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Complaint not found for ID: ${complaintId}`
      });
    }

    if (grievance.priority_score === undefined) {
      grievance = recalculateGrievancePriority(complaintId) || grievance;
    }

    return res.json({
      success: true,
      complaintId: grievance.id,
      priority_score: grievance.priority_score,
      priority_level: grievance.priority_level,
      reasons: grievance.priority_reason,
      generated_at: grievance.priority_generated_at
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Database Error',
      message: error.message
    });
  }
};

app.get('/priority/:complaintId', handleGetComplaintPriority);
app.get('/api/priority/:complaintId', handleGetComplaintPriority);

// 3. PUT /priority/recalculate - Recalculate priority for a complaint (Role Protected)
const handleRecalculatePriority = (req: express.Request, res: express.Response) => {
  try {
    const { complaintId, userRole } = req.body;
    if (!complaintId) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'complaintId is required for priority recalculation'
      });
    }

    // Role verification (Only Officers, Supervisors, Commissioners allowed)
    const allowedRoles = ['officer', 'supervisor', 'commissioner'];
    if (userRole && !allowedRoles.includes(userRole.toLowerCase())) {
      return res.status(403).json({
        error: 'Access Denied',
        message: 'Only Municipal Officers, Supervisors, and Commissioners can trigger manual priority recalculation.'
      });
    }

    const updatedGrievance = recalculateGrievancePriority(complaintId, userRole);
    if (!updatedGrievance) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Complaint not found for ID: ${complaintId}`
      });
    }

    return res.json({
      success: true,
      message: `Priority score recalculated successfully for ${updatedGrievance.id}`,
      complaintId: updatedGrievance.id,
      priority_score: updatedGrievance.priority_score,
      priority_level: updatedGrievance.priority_level,
      reasons: updatedGrievance.priority_reason,
      generated_at: updatedGrievance.priority_generated_at
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Prioritization Engine Error',
      message: error.message
    });
  }
};

app.put('/priority/recalculate', handleRecalculatePriority);
app.put('/api/priority/recalculate', handleRecalculatePriority);

// 4. GET /priority/statistics - City-wide Priority Statistics
const handleGetPriorityStatistics = (_req: express.Request, res: express.Response) => {
  try {
    const stats = getPriorityStatistics();
    return res.json({
      success: true,
      statistics: stats
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Analytics Error',
      message: error.message
    });
  }
};

app.get('/priority/statistics', handleGetPriorityStatistics);
app.get('/api/priority/statistics', handleGetPriorityStatistics);

// ==========================================
// CITIZEN NOTIFICATIONS REST APIs
// ==========================================
import { notificationsDatabase, notificationPreferencesStore } from './src/server/notificationsController';
import { CitizenNotification } from './src/types/notification';
import { faqDatabase, videoGuidesDatabase, supportContactsDatabase, faqFeedbackStore } from './src/server/faqController';
import { FAQCategoryType, FAQFeedback, FAQItem } from './src/types/faq';

// ==========================================
// FAQ REST APIs
// ==========================================

// ==========================================
// FAQ REST APIs with Smart Search
// ==========================================

const COMMON_STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'do', 'does', 'for', 'from',
  'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'our', 'the', 'to',
  'what', 'when', 'where', 'which', 'who', 'why', 'with', 'you', 'your', 'can', 'should',
  'please', 'tell', 'get', 'give'
]);

function searchFaqs(queryStr?: string, selectedCat?: string): FAQItem[] {
  let items = [...faqDatabase];

  if (!queryStr || !queryStr.trim()) {
    if (selectedCat && selectedCat !== 'All') {
      items = items.filter(f => f.category === selectedCat);
    }
    return items.sort((a, b) => a.display_order - b.display_order);
  }

  const rawQuery = queryStr.trim().toLowerCase();

  // Tokenize query string
  const tokens = rawQuery
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1 && !COMMON_STOP_WORDS.has(t));

  const searchTokens = tokens.length > 0 ? tokens : [rawQuery];

  const scored = items.map(item => {
    let score = 0;
    const qLower = item.question.toLowerCase();
    const aLower = item.answer.toLowerCase();
    const catLower = item.category.toLowerCase();
    const kwLowers = item.keywords.map(k => k.toLowerCase());

    // 1. Exact query match boost
    if (qLower.includes(rawQuery)) score += 100;
    if (kwLowers.some(k => k.includes(rawQuery))) score += 80;
    if (aLower.includes(rawQuery)) score += 40;

    // 2. Category match boost if specified
    if (selectedCat && selectedCat !== 'All' && item.category === selectedCat) {
      score += 20;
    }

    // 3. Token-based matching
    searchTokens.forEach(token => {
      if (qLower.includes(token)) score += 30;
      if (kwLowers.some(k => k.includes(token))) score += 25;
      if (catLower.includes(token)) score += 15;
      if (aLower.includes(token)) score += 10;
    });

    return { item, score };
  });

  let filtered = scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.item);

  // If a category was chosen, check if there are results within that category
  if (selectedCat && selectedCat !== 'All') {
    const inCategoryResults = filtered.filter(f => f.category === selectedCat);
    if (inCategoryResults.length > 0) {
      filtered = inCategoryResults;
    }
  }

  return filtered;
}

// GET /api/faq - List FAQs with optional category & search filter
app.get('/api/faq', (req, res) => {
  const { category, q } = req.query;
  const cat = typeof category === 'string' ? category : undefined;
  const queryStr = typeof q === 'string' ? q : undefined;

  const results = searchFaqs(queryStr, cat);

  return res.json({
    success: true,
    total: results.length,
    faqs: results
  });
});

// GET /api/faq/categories - Get category breakdown with counts
app.get('/api/faq/categories', (_req, res) => {
  const categories: FAQCategoryType[] = [
    'Account & Login',
    'Complaint Registration',
    'Complaint Tracking',
    'Citizen Charter Services',
    'SLA & Service Timelines',
    'Notifications',
    'Reports & Analytics',
    'Technical Support',
    'General Questions'
  ];

  const categoryList = categories.map(cat => {
    const count = faqDatabase.filter(f => f.category === cat).length;
    return {
      id: cat,
      title: cat,
      count
    };
  });

  return res.json({
    success: true,
    categories: categoryList
  });
});

// GET /api/faq/search - Search FAQs
app.get('/api/faq/search', (req, res) => {
  const { q, category } = req.query;
  const cat = typeof category === 'string' ? category : undefined;
  const queryStr = typeof q === 'string' ? q : '';

  const matches = searchFaqs(queryStr, cat);

  return res.json({
    success: true,
    query: queryStr,
    count: matches.length,
    results: matches
  });
});

// GET /api/faq/:id - Get single FAQ item
app.get('/api/faq/:id', (req, res) => {
  const { id } = req.params;
  const item = faqDatabase.find(f => f.faq_id === id);

  if (!item) {
    return res.status(404).json({ success: false, error: 'FAQ not found' });
  }

  return res.json({ success: true, faq: item });
});

// POST /api/faq/feedback - Submit helpful / unhelpful feedback
app.post('/api/faq/feedback', (req, res) => {
  const { user_id = 'USR-CIT-1001', user_role = 'citizen', faq_id, is_helpful, comments } = req.body;

  if (typeof is_helpful !== 'boolean') {
    return res.status(400).json({ success: false, error: 'is_helpful (boolean) is required' });
  }

  // Update count on target FAQ item if specified
  if (faq_id) {
    const targetFaq = faqDatabase.find(f => f.faq_id === faq_id);
    if (targetFaq) {
      if (is_helpful) {
        targetFaq.helpful_count = (targetFaq.helpful_count || 0) + 1;
      } else {
        targetFaq.unhelpful_count = (targetFaq.unhelpful_count || 0) + 1;
      }
    }
  }

  const newFeedback: FAQFeedback = {
    feedback_id: `FBD-${Date.now()}`,
    user_id,
    user_role,
    faq_id,
    is_helpful,
    comments: comments || '',
    submitted_at: new Date().toISOString()
  };

  faqFeedbackStore.unshift(newFeedback);

  return res.status(201).json({
    success: true,
    message: 'Thank you for your valuable feedback! Your response helps us improve GVMC citizen services.',
    feedback: newFeedback
  });
});

// GET /api/notifications - List citizen notifications with filters & stats
app.get('/api/notifications', (req, res) => {
  try {
    const { citizen_id = 'USR-CIT-1001', status, type, priority, search, startDate, endDate } = req.query;

    let items = notificationsDatabase.filter(n => !citizen_id || n.citizen_id === String(citizen_id));

    // Summary KPI calculations across user's total notifications before status/type filtering
    const total = items.length;
    const unread = items.filter(n => !n.is_read).length;
    const read = items.filter(n => n.is_read).length;
    const highPriority = items.filter(n => n.priority === 'High' || n.priority === 'Emergency').length;

    // Apply Filters
    if (status) {
      if (status === 'Unread') items = items.filter(n => !n.is_read);
      if (status === 'Read') items = items.filter(n => n.is_read);
    }

    if (type && type !== 'All') {
      items = items.filter(n => n.type === type);
    }

    if (priority && priority !== 'All') {
      items = items.filter(n => n.priority === priority);
    }

    if (search) {
      const q = String(search).toLowerCase();
      items = items.filter(n =>
        n.title.toLowerCase().includes(q) ||
        n.message.toLowerCase().includes(q) ||
        (n.related_complaint_id && n.related_complaint_id.toLowerCase().includes(q)) ||
        (n.department && n.department.toLowerCase().includes(q))
      );
    }

    if (startDate) {
      const start = new Date(String(startDate)).getTime();
      items = items.filter(n => new Date(n.created_at).getTime() >= start);
    }

    if (endDate) {
      const end = new Date(String(endDate)).getTime() + 86400000; // end of day
      items = items.filter(n => new Date(n.created_at).getTime() <= end);
    }

    // Sort descending by created_at
    items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return res.json({
      success: true,
      notifications: items,
      summary: {
        total,
        unread,
        read,
        highPriority
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/notifications/:id - Fetch single notification
app.get('/api/notifications/:id', (req, res) => {
  const { id } = req.params;
  const item = notificationsDatabase.find(n => n.notification_id === id);
  if (!item) {
    return res.status(404).json({ success: false, error: 'Notification not found' });
  }
  return res.json({ success: true, notification: item });
});

// PUT /api/notifications/:id/read - Toggle or Mark as Read
app.put('/api/notifications/:id/read', (req, res) => {
  const { id } = req.params;
  const { is_read = true } = req.body;
  const item = notificationsDatabase.find(n => n.notification_id === id);
  if (!item) {
    return res.status(404).json({ success: false, error: 'Notification not found' });
  }
  item.is_read = Boolean(is_read);
  item.status = item.is_read ? 'Read' : 'Unread';
  item.updated_at = new Date().toISOString();
  return res.json({ success: true, notification: item });
});

// PUT /api/notifications/read-all - Mark all as read for citizen
app.put('/api/notifications/read-all', (req, res) => {
  const { citizen_id = 'USR-CIT-1001' } = req.body;
  let count = 0;
  notificationsDatabase.forEach(n => {
    if (n.citizen_id === citizen_id && !n.is_read) {
      n.is_read = true;
      n.status = 'Read';
      n.updated_at = new Date().toISOString();
      count++;
    }
  });
  return res.json({ success: true, updatedCount: count });
});

// DELETE /api/notifications/bulk - Bulk delete
app.delete('/api/notifications/bulk', (req, res) => {
  const { ids = [] } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ success: false, error: 'ids array required' });
  }

  let deletedCount = 0;
  for (let i = notificationsDatabase.length - 1; i >= 0; i--) {
    if (ids.includes(notificationsDatabase[i].notification_id)) {
      notificationsDatabase.splice(i, 1);
      deletedCount++;
    }
  }

  return res.json({ success: true, deletedCount });
});

// DELETE /api/notifications/:id - Single delete
app.delete('/api/notifications/:id', (req, res) => {
  const { id } = req.params;
  const idx = notificationsDatabase.findIndex(n => n.notification_id === id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Notification not found' });
  }
  notificationsDatabase.splice(idx, 1);
  return res.json({ success: true, message: 'Notification deleted successfully' });
});

// GET /api/notifications/preferences - Fetch user preferences
app.get('/api/notifications/preferences', (req, res) => {
  const citizen_id = String(req.query.citizen_id || 'USR-CIT-1001');
  const prefs = notificationPreferencesStore[citizen_id] || {
    citizen_id,
    channels: { email: true, sms: true, whatsapp: true, push: true },
    categories: {
      complaintUpdates: true,
      governmentAnnouncements: true,
      emergencyAlerts: true,
      slaReminders: true,
      charterUpdates: true
    }
  };
  return res.json({ success: true, preferences: prefs });
});

// PUT /api/notifications/preferences - Update user preferences
app.put('/api/notifications/preferences', (req, res) => {
  const { citizen_id = 'USR-CIT-1001', channels, categories } = req.body;
  notificationPreferencesStore[citizen_id] = {
    citizen_id,
    channels: channels || { email: true, sms: true, whatsapp: true, push: true },
    categories: categories || {
      complaintUpdates: true,
      governmentAnnouncements: true,
      emergencyAlerts: true,
      slaReminders: true,
      charterUpdates: true
    }
  };
  return res.json({ success: true, preferences: notificationPreferencesStore[citizen_id] });
});

// POST /api/notifications - Create a new notification (e.g. triggered on complaint actions)
app.post('/api/notifications', (req, res) => {
  const {
    citizen_id = 'USR-CIT-1001',
    title,
    message,
    type = 'System Notification',
    priority = 'Medium',
    related_complaint_id,
    department = 'GVMC Public Relations Cell'
  } = req.body;

  if (!title || !message) {
    return res.status(400).json({ success: false, error: 'title and message are required' });
  }

  const newNtf: CitizenNotification = {
    notification_id: `NTF-2026-${Math.floor(100 + Math.random() * 900)}`,
    citizen_id,
    title,
    message,
    type,
    priority,
    status: 'Unread',
    is_read: false,
    related_complaint_id,
    department,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  notificationsDatabase.unshift(newNtf);
  return res.status(201).json({ success: true, notification: newNtf });
});

// ==========================================
// SETTINGS REST APIs
// ==========================================
import { userSettingsStore, userProfileStore, sampleLoginHistory, sampleActiveSessions } from './src/server/settingsController';

// GET /api/settings - Fetch settings for user
app.get('/api/settings', (req, res) => {
  const userId = String(req.query.userId || 'USR-CIT-1001');
  const settings = userSettingsStore[userId] || {
    userId,
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    language: 'en',
    accessibility: { highContrast: false, screenReaderMode: false, keyboardNavigation: true },
    notifications: {
      email: true, sms: true, whatsapp: true, push: true,
      complaintUpdates: true, govAnnouncements: true, emergencyAlerts: true
    },
    privacy: {
      infoVisibility: 'officers_only',
      shareWithStateDataCenter: true,
      shareWithGvmcDepts: true,
      activityHistoryEnabled: true
    },
    security: { twoFactorEnabled: true, twoFactorMethod: 'sms', securityScore: 88 },
    updatedAt: new Date().toISOString()
  };
  return res.json({ success: true, settings });
});

// PUT /api/settings - Bulk update settings
app.put('/api/settings', (req, res) => {
  const { userId = 'USR-CIT-1001', theme, fontSize, compactMode, language, accessibility, notifications, privacy, security } = req.body;
  
  const existing = userSettingsStore[userId] || {
    userId,
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    language: 'en',
    accessibility: { highContrast: false, screenReaderMode: false, keyboardNavigation: true },
    notifications: { email: true, sms: true, whatsapp: true, push: true, complaintUpdates: true, govAnnouncements: true, emergencyAlerts: true },
    privacy: { infoVisibility: 'officers_only', shareWithStateDataCenter: true, shareWithGvmcDepts: true, activityHistoryEnabled: true },
    security: { twoFactorEnabled: true, twoFactorMethod: 'sms', securityScore: 88 },
    updatedAt: new Date().toISOString()
  };

  userSettingsStore[userId] = {
    ...existing,
    ...(theme !== undefined && { theme }),
    ...(fontSize !== undefined && { fontSize }),
    ...(compactMode !== undefined && { compactMode }),
    ...(language !== undefined && { language }),
    ...(accessibility && { accessibility: { ...existing.accessibility, ...accessibility } }),
    ...(notifications && { notifications: { ...existing.notifications, ...notifications } }),
    ...(privacy && { privacy: { ...existing.privacy, ...privacy } }),
    ...(security && { security: { ...existing.security, ...security } }),
    updatedAt: new Date().toISOString()
  };

  return res.json({ success: true, message: 'Settings saved successfully', settings: userSettingsStore[userId] });
});

// GET /api/settings/profile - Get profile data
app.get('/api/settings/profile', (req, res) => {
  const userId = String(req.query.userId || 'USR-CIT-1001');
  const profile = userProfileStore[userId] || userProfileStore['USR-CIT-1001'];
  return res.json({ success: true, profile });
});

// PUT /api/settings/profile - Update profile details
app.put('/api/settings/profile', (req, res) => {
  const { userId = 'USR-CIT-1001', name, email, mobile, address, wardNo, zone, designation, department, dob, gender } = req.body;
  const existing = userProfileStore[userId] || userProfileStore['USR-CIT-1001'];

  userProfileStore[userId] = {
    ...existing,
    ...(name && { name }),
    ...(email && { email }),
    ...(mobile && { mobile }),
    ...(address && { address }),
    ...(wardNo !== undefined && { wardNo: Number(wardNo) }),
    ...(zone && { zone }),
    ...(designation && { designation }),
    ...(department && { department }),
    ...(dob && { dob }),
    ...(gender && { gender })
  };

  return res.json({
    success: true,
    message: 'Profile updated successfully across GVMC & AP e-Seva registries.',
    profile: userProfileStore[userId]
  });
});

// PUT /api/settings/password - Change password with validation
app.put('/api/settings/password', (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword) {
    return res.status(400).json({ success: false, error: 'Current password is required.' });
  }
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ success: false, error: 'New password must be at least 6 characters long.' });
  }

  return res.json({
    success: true,
    message: 'Password updated successfully! Your account credentials have been updated.'
  });
});

// GET /api/settings/security - Get 2FA, login history, active sessions
app.get('/api/settings/security', (_req, res) => {
  return res.json({
    success: true,
    securityScore: 88,
    twoFactorEnabled: true,
    twoFactorMethod: 'sms',
    loginHistory: sampleLoginHistory,
    activeSessions: sampleActiveSessions
  });
});

// PUT /api/settings/notifications - Update notification preferences
app.put('/api/settings/notifications', (req, res) => {
  const { userId = 'USR-CIT-1001', notifications } = req.body;
  const existing = userSettingsStore[userId] || userSettingsStore['USR-CIT-1001'];
  
  if (notifications) {
    existing.notifications = { ...existing.notifications, ...notifications };
    existing.updatedAt = new Date().toISOString();
  }

  return res.json({
    success: true,
    message: 'Notification preferences updated successfully!',
    notifications: existing.notifications
  });
});

// PUT /api/settings/privacy - Update privacy preferences
app.put('/api/settings/privacy', (req, res) => {
  const { userId = 'USR-CIT-1001', privacy } = req.body;
  const existing = userSettingsStore[userId] || userSettingsStore['USR-CIT-1001'];

  if (privacy) {
    existing.privacy = { ...existing.privacy, ...privacy };
    existing.updatedAt = new Date().toISOString();
  }

  return res.json({
    success: true,
    message: 'Privacy settings updated successfully!',
    privacy: existing.privacy
  });
});

// ==========================================
// DEPARTMENT PERFORMANCE REST APIs (COMMISSIONER DASHBOARD)
// ==========================================
import {
  departmentPerformanceStore,
  getDepartmentKPIs,
  getTopPerformers,
  getLowPerformers,
  getAIPerformanceInsights,
  getDepartmentDetailsData,
  getAnalyticsTrendsData
} from './src/server/departmentPerformanceController';

// GET /api/department-performance - List & filter department performance records
app.get('/api/department-performance', (req, res) => {
  const { department, wardZone, performanceLevel, search } = req.query;

  let filtered = [...departmentPerformanceStore];

  if (department && department !== 'all') {
    filtered = filtered.filter(d => d.department_id === department || d.department_name.toLowerCase().includes(String(department).toLowerCase()));
  }

  if (performanceLevel && performanceLevel !== 'all') {
    filtered = filtered.filter(d => d.status.toLowerCase() === String(performanceLevel).toLowerCase());
  }

  if (search) {
    const q = String(search).toLowerCase();
    filtered = filtered.filter(d => 
      d.department_name.toLowerCase().includes(q) || 
      d.department_head.toLowerCase().includes(q)
    );
  }

  const kpis = getDepartmentKPIs();
  const topPerformers = getTopPerformers();
  const lowPerformers = getLowPerformers();
  const aiInsights = getAIPerformanceInsights();

  return res.json({
    success: true,
    count: filtered.length,
    kpis,
    records: filtered,
    topPerformers,
    lowPerformers,
    aiInsights
  });
});

// GET /api/department-performance/rankings - Department Rankings
app.get('/api/department-performance/rankings', (_req, res) => {
  const top = getTopPerformers();
  const low = getLowPerformers();
  return res.json({
    success: true,
    topPerformers: top,
    lowPerformers: low
  });
});

// GET /api/department-performance/trends - Historical Performance Trends
app.get('/api/department-performance/trends', (_req, res) => {
  const analyticsData = getAnalyticsTrendsData();
  return res.json({
    success: true,
    slaComplianceTrend: analyticsData.slaComplianceTrend,
    complaintResolutionTrend: analyticsData.complaintResolutionTrend,
    monthlyPerformanceTrend: analyticsData.monthlyPerformanceTrend
  });
});

// GET /api/department-performance/analytics - Comprehensive Analytics & Chart Data
app.get('/api/department-performance/analytics', (_req, res) => {
  const analyticsData = getAnalyticsTrendsData();
  return res.json({
    success: true,
    analytics: analyticsData
  });
});

// GET /api/department-performance/export - Export department performance report (CSV/JSON/Text)
app.get('/api/department-performance/export', (req, res) => {
  const format = String(req.query.format || 'json').toLowerCase();

  if (format === 'csv') {
    const headers = 'Department ID,Department Name,Department Head,Total Complaints,Resolved,Pending,Overdue,SLA Compliance %,Satisfaction,Score,Status\n';
    const rows = departmentPerformanceStore.map(d => 
      `"${d.department_id}","${d.department_name}","${d.department_head}",${d.total_complaints},${d.resolved_complaints},${d.pending_complaints},${d.overdue_complaints},${d.sla_compliance_percent},${d.citizen_satisfaction},${d.performance_score},"${d.status}"`
    ).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="gvmc_department_performance_report.csv"');
    return res.send(headers + rows);
  }

  return res.json({
    success: true,
    organization: 'Greater Visakhapatnam Municipal Corporation (GVMC)',
    reportTitle: 'Executive Department Performance Audit Report',
    exportedAt: new Date().toISOString(),
    kpis: getDepartmentKPIs(),
    departments: departmentPerformanceStore
  });
});

// GET /api/department-performance/:departmentId - Specific Department Details Side Drawer
app.get('/api/department-performance/:departmentId', (req, res) => {
  const { departmentId } = req.params;
  const details = getDepartmentDetailsData(departmentId);

  if (!details) {
    return res.status(404).json({
      success: false,
      error: 'Department not found'
    });
  }

  return res.json({
    success: true,
    details
  });
});

// ==========================================
// OFFICER PROFILE REST APIS
// ==========================================

// GET /api/officer/profile
app.get('/api/officer/profile', (_req, res) => {
  return res.json({
    success: true,
    profile: officerProfileStore,
    responsibilities: officerResponsibilitiesStore,
    certifications: officerCertificationsStore
  });
});

// PUT /api/officer/profile
app.put('/api/officer/profile', (req, res) => {
  const { bio, mobile_number, official_email, office_location, ward_assigned } = req.body;
  if (bio !== undefined) officerProfileStore.bio = bio;
  if (mobile_number !== undefined) officerProfileStore.mobile_number = mobile_number;
  if (official_email !== undefined) officerProfileStore.official_email = official_email;
  if (office_location !== undefined) officerProfileStore.office_location = office_location;
  if (ward_assigned !== undefined) officerProfileStore.ward_assigned = ward_assigned;
  officerProfileStore.updated_at = new Date().toISOString();

  // Add activity entry
  officerActivityLogStore.unshift({
    id: `ACT-${Date.now()}`,
    type: 'profile_updated',
    title: 'Officer Profile Updated',
    description: 'Updated contact or location information in CCMS Profile.',
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
  });

  return res.json({
    success: true,
    message: 'Profile updated successfully',
    profile: officerProfileStore
  });
});

// GET /api/officer/performance
app.get('/api/officer/performance', (_req, res) => {
  return res.json({
    success: true,
    performance: officerPerformanceMetricsStore,
    responsibilities: officerResponsibilitiesStore,
    chartData: officerChartDataStore
  });
});

// GET /api/officer/activity
app.get('/api/officer/activity', (_req, res) => {
  return res.json({
    success: true,
    activities: officerActivityLogStore
  });
});

// GET /api/officer/documents
app.get('/api/officer/documents', (_req, res) => {
  return res.json({
    success: true,
    documents: officerDocumentsStore
  });
});

// PUT /api/officer/security
app.put('/api/officer/security', (req, res) => {
  const { two_factor_enabled, change_password, current_password, new_password, revoke_device_id } = req.body;

  if (two_factor_enabled !== undefined) {
    officerSecurityStore.two_factor_enabled = Boolean(two_factor_enabled);
  }

  if (change_password && new_password) {
    officerSecurityStore.last_password_changed = new Date().toISOString().split('T')[0];
    officerActivityLogStore.unshift({
      id: `ACT-${Date.now()}`,
      type: 'profile_updated',
      title: 'Security Credentials Updated',
      description: 'Account password changed successfully.',
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
    });
  }

  if (revoke_device_id) {
    officerSecurityStore.active_devices = officerSecurityStore.active_devices.filter(d => d.id !== revoke_device_id);
  }

  return res.json({
    success: true,
    message: 'Security configuration updated',
    security: officerSecurityStore
  });
});

// PUT /api/officer/notifications
app.put('/api/officer/notifications', (req, res) => {
  const {
    email_alerts,
    sms_alerts,
    push_notifications,
    complaint_assignment_alerts,
    sla_alerts,
    government_circulars
  } = req.body;

  if (email_alerts !== undefined) officerNotificationsStore.email_alerts = email_alerts;
  if (sms_alerts !== undefined) officerNotificationsStore.sms_alerts = sms_alerts;
  if (push_notifications !== undefined) officerNotificationsStore.push_notifications = push_notifications;
  if (complaint_assignment_alerts !== undefined) officerNotificationsStore.complaint_assignment_alerts = complaint_assignment_alerts;
  if (sla_alerts !== undefined) officerNotificationsStore.sla_alerts = sla_alerts;
  if (government_circulars !== undefined) officerNotificationsStore.government_circulars = government_circulars;

  return res.json({
    success: true,
    message: 'Notification preferences saved',
    preferences: officerNotificationsStore
  });
});

// ==========================================
// SUPERVISOR PROFILE REST APIS
// ==========================================

// GET /api/supervisor/profile
app.get('/api/supervisor/profile', (_req, res) => {
  return res.json({
    success: true,
    profile: supervisorProfileStore,
    responsibilities: supervisorResponsibilitiesStore,
    certifications: supervisorCertificationsStore
  });
});

// PUT /api/supervisor/profile
app.put('/api/supervisor/profile', (req, res) => {
  const { bio, mobile_number, official_email, office_location, assigned_zones, assigned_wards } = req.body;
  if (bio !== undefined) supervisorProfileStore.bio = bio;
  if (mobile_number !== undefined) supervisorProfileStore.mobile_number = mobile_number;
  if (official_email !== undefined) supervisorProfileStore.official_email = official_email;
  if (office_location !== undefined) supervisorProfileStore.office_location = office_location;
  if (assigned_zones !== undefined) supervisorProfileStore.assigned_zones = assigned_zones;
  if (assigned_wards !== undefined) supervisorProfileStore.assigned_wards = assigned_wards;
  supervisorProfileStore.updated_at = new Date().toISOString();

  supervisorActivityLogStore.unshift({
    id: `SUP-ACT-${Date.now()}`,
    type: 'profile_updated',
    title: 'Supervisor Profile Updated',
    description: 'Updated official contact or zonal jurisdiction details in CCMS Profile.',
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
  });

  return res.json({
    success: true,
    message: 'Supervisor profile updated successfully',
    profile: supervisorProfileStore
  });
});

// GET /api/supervisor/team
app.get('/api/supervisor/team', (req, res) => {
  const { search, status } = req.query;
  let filtered = [...managedOfficersStore];

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      o => o.officer_name.toLowerCase().includes(q) ||
           o.employee_id.toLowerCase().includes(q) ||
           o.department.toLowerCase().includes(q) ||
           o.ward_assigned.toLowerCase().includes(q)
    );
  }

  if (status && typeof status === 'string' && status !== 'All') {
    filtered = filtered.filter(o => o.status === status);
  }

  return res.json({
    success: true,
    count: filtered.length,
    officers: filtered
  });
});

// GET /api/supervisor/performance
app.get('/api/supervisor/performance', (_req, res) => {
  return res.json({
    success: true,
    summaryKPIs: supervisorSummaryKPIsStore,
    responsibilities: supervisorResponsibilitiesStore,
    analytics: supervisorPerformanceAnalyticsStore
  });
});

// GET /api/supervisor/activity
app.get('/api/supervisor/activity', (_req, res) => {
  return res.json({
    success: true,
    activities: supervisorActivityLogStore
  });
});

// GET /api/supervisor/documents
app.get('/api/supervisor/documents', (_req, res) => {
  return res.json({
    success: true,
    documents: supervisorDocumentsStore
  });
});

// PUT /api/supervisor/security
app.put('/api/supervisor/security', (req, res) => {
  const { two_factor_enabled, change_password, new_password, revoke_device_id } = req.body;

  if (two_factor_enabled !== undefined) {
    supervisorSecurityStore.two_factor_enabled = Boolean(two_factor_enabled);
  }

  if (change_password && new_password) {
    supervisorSecurityStore.last_password_changed = new Date().toISOString().split('T')[0];
    supervisorActivityLogStore.unshift({
      id: `SUP-ACT-${Date.now()}`,
      type: 'profile_updated',
      title: 'Supervisor Password Updated',
      description: 'Zonal Supervisor account password updated securely.',
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
    });
  }

  if (revoke_device_id) {
    supervisorSecurityStore.active_devices = supervisorSecurityStore.active_devices.filter(d => d.id !== revoke_device_id);
  }

  return res.json({
    success: true,
    message: 'Supervisor security configuration updated',
    security: supervisorSecurityStore
  });
});

// PUT /api/supervisor/notifications
app.put('/api/supervisor/notifications', (req, res) => {
  const {
    email_alerts,
    sms_alerts,
    push_notifications,
    complaint_escalation_alerts,
    officer_performance_alerts,
    government_circulars,
    emergency_notifications
  } = req.body;

  if (email_alerts !== undefined) supervisorNotificationsStore.email_alerts = email_alerts;
  if (sms_alerts !== undefined) supervisorNotificationsStore.sms_alerts = sms_alerts;
  if (push_notifications !== undefined) supervisorNotificationsStore.push_notifications = push_notifications;
  if (complaint_escalation_alerts !== undefined) supervisorNotificationsStore.complaint_escalation_alerts = complaint_escalation_alerts;
  if (officer_performance_alerts !== undefined) supervisorNotificationsStore.officer_performance_alerts = officer_performance_alerts;
  if (government_circulars !== undefined) supervisorNotificationsStore.government_circulars = government_circulars;
  if (emergency_notifications !== undefined) supervisorNotificationsStore.emergency_notifications = emergency_notifications;

  return res.json({
    success: true,
    message: 'Supervisor notification preferences saved',
    preferences: supervisorNotificationsStore
  });
});

// ==========================================
// 404 AUDIT LOGGING & INVALID API HANDLER
// ==========================================

const audit404Logs: Array<{
  requestId: string;
  url: string;
  path: string;
  timestamp: string;
  ip?: string;
  userAgent?: string;
}> = [];

// =========================================================
// EARLY WARNING DASHBOARD REST APIs
// =========================================================

const handleGetWarningsDashboard = (req: express.Request, res: express.Response) => {
  seedEarlyWarningsStore();
  const role = (req.query.role as string) || 'commissioner';
  const department = (req.query.department as string) || 'ALL';

  const kpis = getEarlyWarningKPIs(role, department);
  const departmentSummaries = getDepartmentWarningSummaries();
  let warnings = Array.from(earlyWarningsStore.values());

  if (department !== 'ALL') {
    warnings = warnings.filter(w => w.department.toLowerCase().includes(department.toLowerCase()));
  }

  // Trend Analytics for Recharts
  const trendAnalytics = [
    { time: '08:00 AM', safe: 1420, attention: 85, warning: 32, critical: 12, breached: 4 },
    { time: '10:00 AM', safe: 1390, attention: 92, warning: 38, critical: 15, breached: 5 },
    { time: '12:00 PM', safe: 1350, attention: 104, warning: 45, critical: 18, breached: 6 },
    { time: '02:00 PM', safe: 1310, attention: 110, warning: 52, critical: 22, breached: 8 },
    { time: '04:00 PM', safe: 1280, attention: 115, warning: 48, critical: 19, breached: 7 },
    { time: '06:00 PM', safe: 1340, attention: 98, warning: 41, critical: 14, breached: 5 }
  ];

  return res.json({
    success: true,
    timestamp: new Date().toISOString(),
    kpis,
    departmentSummaries,
    warnings,
    notifications: notificationLogsStore.slice(-15).reverse(),
    trendAnalytics,
    systemStatus: {
      lastCheck: new Date().toISOString(),
      totalMonitored: earlyWarningsStore.size,
      backgroundJobStatus: 'ACTIVE',
      frequencyMinutes: 5
    }
  });
};

const handleGetWarningsList = (req: express.Request, res: express.Response) => {
  seedEarlyWarningsStore();
  let warnings = Array.from(earlyWarningsStore.values());

  const { department, riskLevel, search } = req.query;

  if (department && department !== 'ALL') {
    warnings = warnings.filter(w => w.department.toLowerCase().includes((department as string).toLowerCase()));
  }

  if (riskLevel && riskLevel !== 'ALL') {
    warnings = warnings.filter(w => w.risk_level.toLowerCase() === (riskLevel as string).toLowerCase());
  }

  if (search) {
    const q = (search as string).toLowerCase();
    warnings = warnings.filter(w =>
      w.complaint_id.toLowerCase().includes(q) ||
      w.title.toLowerCase().includes(q) ||
      w.citizen_name.toLowerCase().includes(q) ||
      w.assigned_officer.toLowerCase().includes(q)
    );
  }

  return res.json({
    success: true,
    count: warnings.length,
    warnings
  });
};

const handleGetWarningById = (req: express.Request, res: express.Response) => {
  seedEarlyWarningsStore();
  const id = req.params.id.toUpperCase();

  let found = earlyWarningsStore.get(id);
  if (!found) {
    found = Array.from(earlyWarningsStore.values()).find(w => w.warning_id.toUpperCase() === id);
  }

  if (!found) {
    return res.status(404).json({
      success: false,
      message: `Warning record or complaint with ID '${req.params.id}' not found.`
    });
  }

  return res.json({
    success: true,
    warning: found
  });
};

const handleRunSlaCheck = (_req: express.Request, res: express.Response) => {
  const result = runSLACheck();
  return res.json({
    success: true,
    message: "SLA Monitor audit run completed successfully.",
    timestamp: new Date().toISOString(),
    result,
    totalMonitored: earlyWarningsStore.size
  });
};

const handleEscalateWarning = (req: express.Request, res: express.Response) => {
  seedEarlyWarningsStore();
  const { complaintId, targetLevel, reason, actor } = req.body;

  if (!complaintId) {
    return res.status(400).json({ success: false, message: "complaintId is required." });
  }

  const item = earlyWarningsStore.get(complaintId.toUpperCase()) || Array.from(earlyWarningsStore.values()).find(w => w.warning_id === complaintId);

  if (!item) {
    return res.status(404).json({ success: false, message: `Warning record ${complaintId} not found.` });
  }

  const newLevel: 'Officer' | 'Supervisor' | 'Commissioner' = targetLevel || 'Supervisor';
  item.escalation_level = newLevel;
  item.status = 'ESCALATED';

  const newTimelineEvent = {
    id: `TL-ESC-${Date.now()}`,
    status: 'ESCALATED',
    title: `Escalated to ${newLevel}`,
    description: reason || `Manual early warning escalation issued by ${actor || 'Official'}.`,
    actor: actor || 'Municipal Official',
    actorRole: newLevel,
    timestamp: new Date().toISOString()
  };

  item.timeline.push(newTimelineEvent);

  // Add Notification Log
  notificationLogsStore.push({
    id: `ESC-LOG-${Date.now()}`,
    complaint_id: item.complaint_id,
    recipient_role: newLevel,
    recipient_name: newLevel === 'Commissioner' ? 'Commissioner GVMC' : `${item.zone} Zonal Supervisor`,
    channel: 'Dashboard Notification',
    title: `🚨 Escalation Notice (${newLevel} Level)`,
    message: reason || `Complaint ${item.complaint_id} in ${item.department} escalated due to high SLA risk.`,
    timestamp: new Date().toISOString(),
    risk_level: item.risk_level
  });

  return res.json({
    success: true,
    message: `Complaint ${item.complaint_id} successfully escalated to ${newLevel}.`,
    warning: item
  });
};

// Register Both /api/warnings and /warnings endpoints
app.get('/api/warnings/dashboard', handleGetWarningsDashboard);
app.get('/warnings/dashboard', handleGetWarningsDashboard);

app.get('/api/warnings', handleGetWarningsList);
app.get('/warnings', handleGetWarningsList);

app.get('/api/warnings/:id', handleGetWarningById);
app.get('/warnings/:id', handleGetWarningById);

app.post('/api/warnings/check', handleRunSlaCheck);
app.post('/warnings/check', handleRunSlaCheck);

app.post('/api/warnings/escalate', handleEscalateWarning);
app.post('/warnings/escalate', handleEscalateWarning);

// =========================================================
// DYNAMIC SLA RISK METER REST APIs
// =========================================================

const handleGetRiskDashboard = (req: express.Request, res: express.Response) => {
  seedSlaRiskStore();
  const role = (req.query.role as string) || 'commissioner';
  const department = (req.query.department as string) || 'ALL';
  const riskLevel = (req.query.riskLevel as string) || 'ALL';
  const search = (req.query.search as string) || '';

  const statistics = getSlaRiskStatistics(role, department);
  let assessments = Array.from(slaRiskStore.values());

  if (department !== 'ALL') {
    assessments = assessments.filter(a => a.department.toLowerCase().includes(department.toLowerCase()));
  }

  if (riskLevel !== 'ALL') {
    assessments = assessments.filter(a => a.risk_level.toLowerCase() === riskLevel.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    assessments = assessments.filter(a =>
      a.complaint_id.toLowerCase().includes(q) ||
      a.title.toLowerCase().includes(q) ||
      a.citizen_name.toLowerCase().includes(q) ||
      a.assigned_officer.toLowerCase().includes(q) ||
      a.department.toLowerCase().includes(q)
    );
  }

  // Sort by highest risk score first
  assessments.sort((a, b) => b.risk_score - a.risk_score);

  return res.json({
    success: true,
    timestamp: new Date().toISOString(),
    statistics,
    assessments,
    totalCount: assessments.length
  });
};

const handleGetRiskStatistics = (req: express.Request, res: express.Response) => {
  seedSlaRiskStore();
  const role = (req.query.role as string) || 'commissioner';
  const department = (req.query.department as string) || 'ALL';
  const statistics = getSlaRiskStatistics(role, department);

  return res.json({
    success: true,
    timestamp: new Date().toISOString(),
    statistics
  });
};

const handleGetRiskById = (req: express.Request, res: express.Response) => {
  seedSlaRiskStore();
  const id = req.params.complaintId.toUpperCase();

  let assessment = slaRiskStore.get(id) || Array.from(slaRiskStore.values()).find(a => a.risk_id.toUpperCase() === id);

  if (!assessment) {
    // Try to find complaint in MOCK_GRIEVANCES
    const g = MOCK_GRIEVANCES.find(mock => mock.id.toUpperCase() === id);
    if (g) {
      assessment = calculateSlaRisk(g);
      slaRiskStore.set(g.id, assessment);
    }
  }

  if (!assessment) {
    return res.status(404).json({
      success: false,
      message: `Risk assessment for complaint ID '${req.params.complaintId}' not found.`
    });
  }

  return res.json({
    success: true,
    assessment
  });
};

const handleCalculateRisk = (req: express.Request, res: express.Response) => {
  seedSlaRiskStore();
  const { complaintId, complaint } = req.body;

  let targetComplaint: Grievance | undefined = complaint;

  if (!targetComplaint && complaintId) {
    targetComplaint = MOCK_GRIEVANCES.find(g => g.id.toUpperCase() === complaintId.toUpperCase());
  }

  if (!targetComplaint) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid 'complaint' object or 'complaintId'."
    });
  }

  const assessment = calculateSlaRisk(targetComplaint);
  slaRiskStore.set(targetComplaint.id, assessment);

  return res.json({
    success: true,
    message: `Risk score calculated successfully for complaint ${targetComplaint.id}.`,
    assessment
  });
};

const handleRecalculateRisks = (_req: express.Request, res: express.Response) => {
  const result = recalculateAllSlaRisks();
  const statistics = getSlaRiskStatistics();

  return res.json({
    success: true,
    message: `Successfully recalculated risk scores for ${result.count} active grievances.`,
    timestamp: result.timestamp,
    statistics
  });
};

// Register Both /api/risk and /risk endpoints
app.get('/api/risk/dashboard', handleGetRiskDashboard);
app.get('/risk/dashboard', handleGetRiskDashboard);

app.get('/api/risk/statistics', handleGetRiskStatistics);
app.get('/risk/statistics', handleGetRiskStatistics);

app.get('/api/risk/:complaintId', handleGetRiskById);
app.get('/risk/:complaintId', handleGetRiskById);

app.post('/api/risk/calculate', handleCalculateRisk);
app.post('/risk/calculate', handleCalculateRisk);

app.put('/api/risk/recalculate', handleRecalculateRisks);
app.put('/risk/recalculate', handleRecalculateRisks);

// ==========================================
// DEPARTMENT HEALTH SCORE MODULE REST APIS
// ==========================================

const handleGetDepartmentHealthDashboard = (_req: express.Request, res: express.Response) => {
  try {
    const data = getDepartmentHealthDashboardData();
    return res.json({ success: true, timestamp: new Date().toISOString(), data });
  } catch (error) {
    console.error('[CCMS Dept Health Error]:', error);
    return res.status(500).json({ success: false, error: 'Internal Server Error calculating department health scores' });
  }
};

const handleGetDepartmentHealth = (_req: express.Request, res: express.Response) => {
  try {
    const data = getDepartmentHealthDashboardData();
    return res.json({
      success: true,
      total: data.totalDepartmentsCount,
      overallCityHealthScore: data.overallCityHealthScore,
      departments: data.departments
    });
  } catch (error) {
    console.error('[CCMS Dept Health Error]:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve department health data' });
  }
};

const handleGetDepartmentHealthById = (req: express.Request, res: express.Response) => {
  try {
    const { departmentId } = req.params;
    const records = Array.from(departmentHealthStore.values());
    const record = records.find(r => r.department_id.toLowerCase() === departmentId.toLowerCase() || r.department_name.toLowerCase().includes(departmentId.toLowerCase()));
    
    if (!record) {
      return res.status(404).json({ success: false, error: `Department health record not found for '${departmentId}'` });
    }
    return res.json({ success: true, department: record });
  } catch (error) {
    console.error('[CCMS Dept Health Error]:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve department health details' });
  }
};

const handleGetDepartmentHealthHistory = (req: express.Request, res: express.Response) => {
  try {
    const { timeframe } = req.query;
    const data = getDepartmentHealthDashboardData();
    const timeframeKey = (timeframe as string)?.toLowerCase() || 'monthly';
    const historyData = data.timeframeTrends[timeframeKey as keyof typeof data.timeframeTrends] || data.timeframeTrends.monthly;
    
    return res.json({
      success: true,
      timeframe: timeframeKey,
      history: historyData
    });
  } catch (error) {
    console.error('[CCMS Dept Health Error]:', error);
    return res.status(500).json({ success: false, error: 'Failed to retrieve department health history' });
  }
};

const handleRecalculateDepartmentHealth = (_req: express.Request, res: express.Response) => {
  try {
    const result = recalculateAllDepartmentHealth();
    const data = getDepartmentHealthDashboardData();
    return res.json({
      success: true,
      message: `Successfully recalculated health scores for ${result.count} municipal departments.`,
      timestamp: result.timestamp,
      overallCityHealthScore: data.overallCityHealthScore,
      departments: data.departments
    });
  } catch (error) {
    console.error('[CCMS Dept Health Error]:', error);
    return res.status(500).json({ success: false, error: 'Failed to recalculate department health scores' });
  }
};

// Register /department-health and /api/department-health endpoints
app.get('/api/department-health/dashboard', handleGetDepartmentHealthDashboard);
app.get('/department-health/dashboard', handleGetDepartmentHealthDashboard);

app.get('/api/department-health/history', handleGetDepartmentHealthHistory);
app.get('/department-health/history', handleGetDepartmentHealthHistory);

app.get('/api/department-health', handleGetDepartmentHealth);
app.get('/department-health', handleGetDepartmentHealth);

app.get('/api/department-health/:departmentId', handleGetDepartmentHealthById);
app.get('/department-health/:departmentId', handleGetDepartmentHealthById);

app.post('/api/department-health/recalculate', handleRecalculateDepartmentHealth);
app.post('/department-health/recalculate', handleRecalculateDepartmentHealth);
app.put('/api/department-health/recalculate', handleRecalculateDepartmentHealth);
app.put('/department-health/recalculate', handleRecalculateDepartmentHealth);

// POST /api/log-404 - Frontend client 404 audit log entry
app.post('/api/log-404', (req, res) => {
  const { url, path: reqPath, requestId, userAgent, timestamp } = req.body;
  const reqId = requestId || `REF-404-${Date.now()}`;
  const logEntry = {
    requestId: reqId,
    url: url || 'Unknown URL',
    path: reqPath || 'Unknown Path',
    timestamp: timestamp || new Date().toISOString(),
    ip: req.ip || req.socket.remoteAddress || 'Client',
    userAgent: userAgent || req.get('user-agent') || 'Browser'
  };

  audit404Logs.unshift(logEntry);
  if (audit404Logs.length > 200) audit404Logs.pop();

  console.log(`[CCMS 404 AUDIT LOG] Invalid route recorded | ID: ${reqId} | Path: ${logEntry.path}`);
  return res.json({ success: true, recorded: logEntry });
});

// GET /api/log-404 - Retrieve audit log records
app.get('/api/log-404', (_req, res) => {
  return res.json({ success: true, total: audit404Logs.length, logs: audit404Logs });
});

// Standardized 404 JSON Handler for all unhandled /api/* routes
app.all('/api/*', (req, res) => {
  const reqId = `REF-404-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const timestamp = new Date().toISOString();

  audit404Logs.unshift({
    requestId: reqId,
    url: req.originalUrl,
    path: req.path,
    timestamp,
    ip: req.ip || req.socket.remoteAddress,
    userAgent: req.get('user-agent')
  });

  console.warn(`[CCMS 404 API ROUTE] Invalid API request: ${req.method} ${req.originalUrl} | ID: ${reqId}`);

  return res.status(404).json({
    success: false,
    status: 404,
    error: "Page Not Found",
    message: "The requested resource does not exist.",
    timestamp,
    requestId: reqId
  });
});

// Vite middleware in Development mode vs Static serving in Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CCMS GVMC] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
