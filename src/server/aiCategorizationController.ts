import { GoogleGenAI } from '@google/genai';
import { AIComplaintAnalysis, Grievance } from '../types/ccms.js';

// In-memory complaint & analysis database store
export const complaintsStore: Map<string, Grievance> = new Map();

// Seed initial mock complaints
const initialMocks: Partial<Grievance>[] = [
  {
    id: 'GVMC-2026-89412',
    title: 'High Pressure Water Pipeline Leakage Near Rythu Bazar',
    description: 'High-pressure 12-inch drinking water supply line leaking heavily into drainage channel since early morning. Large volume of clean water wasted.',
    department: 'Water Works Division',
    category: 'Water Supply & Sewerage',
    priority: 'High',
    ai_department: 'Water Supply',
    ai_category: 'Water Leakage',
    ai_severity: 'High',
    ai_priority: 'High',
    ai_keywords: ['water leak', 'pipeline', 'gajuwaka', 'overflow'],
    ai_confidence: 96,
    createdAt: new Date().toISOString()
  },
  {
    id: 'GVMC-2026-89418',
    title: 'Non-Functional LED Streetlights on 80-Feet PM Palem Road',
    description: 'Entire row of 8 LED streetlights non-functional on 80-feet road, causing darkness and safety hazards for evening commuters.',
    department: 'Electrical Division',
    category: 'Street Lighting & Electrical',
    priority: 'Medium',
    ai_department: 'Street Lighting',
    ai_category: 'Street Light Failure',
    ai_severity: 'Medium',
    ai_priority: 'Medium',
    ai_keywords: ['street light', 'electric pole', 'darkness'],
    ai_confidence: 94,
    createdAt: new Date().toISOString()
  },
  {
    id: 'GVMC-2026-89302',
    title: 'Garbage Collection Auto Missed Street for 2 Days',
    description: 'Micro-pocket garbage collection auto did not visit street for 2 consecutive days. Overflowing waste bin outside residence.',
    department: 'Public Health & Sanitation',
    category: 'Solid Waste Management',
    priority: 'Emergency',
    ai_department: 'Solid Waste Management',
    ai_category: 'Garbage Collection',
    ai_severity: 'Critical',
    ai_priority: 'Critical',
    ai_keywords: ['garbage', 'waste collection', 'overflow'],
    ai_confidence: 97,
    createdAt: new Date().toISOString()
  }
];

initialMocks.forEach(m => {
  if (m.id) {
    complaintsStore.set(m.id.toUpperCase(), m as Grievance);
  }
});

// Helper to get Gemini Client safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// Fallback Rule Engine when AI API key is missing or fails
export function fallbackRuleAnalysis(text: string, title?: string): AIComplaintAnalysis {
  const combined = `${title || ''} ${text}`.toLowerCase();
  const timestamp = new Date().toISOString();

  if (combined.includes('water') || combined.includes('leak') || combined.includes('pipe') || combined.includes('tap') || combined.includes('borewell')) {
    const isCritical = combined.includes('hospital') || combined.includes('school') || combined.includes('major') || combined.includes('burst');
    return {
      department: 'Water Supply',
      category: 'Water Leakage',
      severity: isCritical ? 'Critical' : 'High',
      priority: isCritical ? 'Critical' : 'High',
      keywords: ['water leak', 'pipeline', combined.includes('hospital') ? 'hospital' : 'gvmc supply'],
      confidence: 94,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('garbage') || combined.includes('trash') || combined.includes('waste') || combined.includes('dustbin') || combined.includes('clean')) {
    const isCritical = combined.includes('hospital') || combined.includes('stink') || combined.includes('disease');
    return {
      department: 'Solid Waste Management',
      category: 'Garbage Collection',
      severity: isCritical ? 'High' : 'Medium',
      priority: isCritical ? 'High' : 'Medium',
      keywords: ['garbage', 'waste collection', 'sanitation'],
      confidence: 91,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('light') || combined.includes('pole') || combined.includes('dark') || combined.includes('led') || combined.includes('electric')) {
    return {
      department: 'Street Lighting',
      category: 'Street Light Failure',
      severity: combined.includes('highway') || combined.includes('dark') ? 'High' : 'Medium',
      priority: combined.includes('highway') ? 'High' : 'Medium',
      keywords: ['street light', 'electric pole', 'darkness'],
      confidence: 95,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('road') || combined.includes('pothole') || combined.includes('tar') || combined.includes('asphalt') || combined.includes('crack')) {
    const isCritical = combined.includes('accident') || combined.includes('busy') || combined.includes('highway');
    return {
      department: 'Roads',
      category: 'Road Damage',
      severity: isCritical ? 'Critical' : 'High',
      priority: isCritical ? 'Critical' : 'High',
      keywords: ['road damage', 'pothole', 'traffic danger'],
      confidence: 93,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('drain') || combined.includes('sewer') || combined.includes('overflow') || combined.includes('gutter') || combined.includes('stagnant')) {
    return {
      department: 'Sanitation',
      category: 'Drainage Blockage',
      severity: combined.includes('overflow') ? 'Critical' : 'High',
      priority: combined.includes('overflow') ? 'Critical' : 'High',
      keywords: ['drainage blockage', 'sewage overflow', 'sanitation'],
      confidence: 96,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('tax') || combined.includes('property') || combined.includes('assessment') || combined.includes('bill')) {
    return {
      department: 'Property Tax',
      category: 'Tax Issue',
      severity: 'Low',
      priority: 'Medium',
      keywords: ['property tax', 'assessment bill', 'revenue'],
      confidence: 90,
      analysis_timestamp: timestamp
    };
  }

  if (combined.includes('building') || combined.includes('illegal') || combined.includes('encroach') || combined.includes('construction') || combined.includes('violation')) {
    return {
      department: 'Building Permissions',
      category: 'Building Violation',
      severity: 'High',
      priority: 'High',
      keywords: ['building violation', 'illegal construction', 'town planning'],
      confidence: 92,
      analysis_timestamp: timestamp
    };
  }

  return {
    department: 'Public Health',
    category: 'Certificate Issue',
    severity: 'Medium',
    priority: 'Medium',
    keywords: ['civic request', 'public health', 'gvmc'],
    confidence: 88,
    analysis_timestamp: timestamp
  };
}

/**
 * Service to analyze complaint using Gemini Flash API or Fallback Rule Engine
 */
export async function analyzeComplaintService(data: {
  title?: string;
  description: string;
  location?: string;
  imageBase64?: string;
}): Promise<AIComplaintAnalysis> {
  const { title = '', description, location = '', imageBase64 } = data;
  const timestamp = new Date().toISOString();

  // Basic Validation
  if (!description || description.trim().length === 0) {
    throw new Error('Complaint description is required for AI analysis');
  }

  const ai = getGeminiClient();

  if (!ai) {
    console.log('[AI Categorization Engine] GEMINI_API_KEY not configured. Using rule-based governance engine.');
    return fallbackRuleAnalysis(description, title);
  }

  try {
    const systemPrompt = `You are the AI Complaint Categorization Engine for Greater Visakhapatnam Municipal Corporation (GVMC), Government of Andhra Pradesh.
Your task is to analyze municipal complaints submitted by citizens and automatically extract categorization details.

Classify into one of these standard departments:
- Water Supply
- Sanitation
- Roads
- Street Lighting
- Property Tax
- Public Health
- Building Permissions
- Solid Waste Management

Classify into standard categories:
- Water Leakage
- Garbage Collection
- Road Damage
- Street Light Failure
- Drainage Blockage
- Tax Issue
- Certificate Issue
- Building Violation
(or similar accurate municipal category)

Assign Severity:
- Low
- Medium
- High
- Critical

Assign Suggested Priority:
- Low
- Medium
- High
- Critical

Extract 3-5 important keywords (e.g., ["water leak", "pipeline", "hospital"]).
Provide a confidence score percentage between 70 and 99.

Input Details:
Title: "${title}"
Description: "${description}"
Location: "${location}"

Return strictly JSON in this exact structure with no extra markdown or explanations:
{
  "department": "Department Name",
  "category": "Category Name",
  "severity": "High",
  "priority": "High",
  "keywords": ["keyword1", "keyword2", "keyword3"],
  "confidence": 95
}`;

    const parts: any[] = [{ text: systemPrompt }];

    if (imageBase64) {
      // Strip header if present
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = response.text || '';
    const parsed = JSON.parse(responseText);

    return {
      department: parsed.department || 'Water Supply',
      category: parsed.category || 'Water Leakage',
      severity: parsed.severity || 'High',
      priority: parsed.priority || parsed.severity || 'High',
      keywords: Array.isArray(parsed.keywords) ? parsed.keywords : ['municipal complaint', 'gvmc'],
      confidence: typeof parsed.confidence === 'number' ? parsed.confidence : 95,
      analysis_timestamp: timestamp
    };
  } catch (error: any) {
    console.error('[AI Categorization Engine] Error from Gemini API:', error.message);
    // Return graceful fallback so complaint submission is NEVER blocked
    return fallbackRuleAnalysis(description, title);
  }
}
