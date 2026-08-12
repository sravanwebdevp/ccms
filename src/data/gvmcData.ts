import { CitizenCharterRule, Grievance, ZoneSummary } from '../types/ccms';

export const GVMC_ZONES: ZoneSummary[] = [
  {
    zoneId: 'ZONE-01',
    zoneName: 'Zone 1 - Madhurawada & Bheemili',
    totalWards: 16,
    totalComplaints: 245,
    resolvedComplaints: 232,
    slaCompliantPercentage: 94.7,
    pendingBreached: 3,
    zonalCommissioner: 'Sri K. Venkata Rao, APCS'
  },
  {
    zoneId: 'ZONE-02',
    zoneName: 'Zone 2 - Visakhapatnam Central & Asilmetta',
    totalWards: 18,
    totalComplaints: 412,
    resolvedComplaints: 395,
    slaCompliantPercentage: 95.8,
    pendingBreached: 4,
    zonalCommissioner: 'Smt P. Ratna Kumari, APCS'
  },
  {
    zoneId: 'ZONE-03',
    zoneName: 'Zone 3 - Suryabagh, Beach Road & Old City',
    totalWards: 18,
    totalComplaints: 380,
    resolvedComplaints: 352,
    slaCompliantPercentage: 92.6,
    pendingBreached: 9,
    zonalCommissioner: 'Sri M. Appala Naidu, APCS'
  },
  {
    zoneId: 'ZONE-04',
    zoneName: 'Zone 4 - Gajuwaka & Industrial Corridor',
    totalWards: 20,
    totalComplaints: 520,
    resolvedComplaints: 468,
    slaCompliantPercentage: 90.0,
    pendingBreached: 18,
    zonalCommissioner: 'Sri B. Srinivas, APCS'
  },
  {
    zoneId: 'ZONE-05',
    zoneName: 'Zone 5 - Gopalapatnam & Pendurthi',
    totalWards: 14,
    totalComplaints: 290,
    resolvedComplaints: 271,
    slaCompliantPercentage: 93.4,
    pendingBreached: 5,
    zonalCommissioner: 'Smt Ch. Aruna, APCS'
  },
  {
    zoneId: 'ZONE-06',
    zoneName: 'Zone 6 - Anakapalle Municipal Belt',
    totalWards: 12,
    totalComplaints: 185,
    resolvedComplaints: 174,
    slaCompliantPercentage: 94.0,
    pendingBreached: 2,
    zonalCommissioner: 'Sri T. Satyanarayana, APCS'
  }
];

export const CITIZEN_CHARTER_MASTER_RULES: CitizenCharterRule[] = [
  {
    id: 'CC-01',
    serviceName: 'Sanitation (Public & Private Interim Cleaning)',
    category: 'Public Health & Sanitation',
    department: 'Public Health Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'Sanitary Inspector / Sanitary Supervisor',
    appellateOfficer: 'Chief Medical Officer of Health (CMOH)',
    requiredDocuments: ['Location Landmark', 'Ward Number'],
    feeAmount: 0
  },
  {
    id: 'CC-02',
    serviceName: 'Issue of Birth & Death Certificates',
    category: 'Public Records & Vital Statistics',
    department: 'Vital Statistics Cell',
    slaHours: 72, // 3 days
    designatedOfficer: 'Registrar of Births & Deaths / Statistical Officer',
    appellateOfficer: 'Additional Commissioner (Revenue)',
    requiredDocuments: ['Hospital Discharge Summary / Cremation Receipt', 'Parent ID Proof'],
    feeAmount: 30
  },
  {
    id: 'CC-03',
    serviceName: 'Trade License Issuance & Renewal',
    category: 'Revenue & Trade Licensing',
    department: 'Revenue & License Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'License Inspector / Revenue Inspector',
    appellateOfficer: 'Assistant Commissioner (Revenue)',
    requiredDocuments: ['Rental Agreement / Property Ownership Deed', 'Aadhaar Card', 'NOC from Fire/Pollution if applicable'],
    feeAmount: 500
  },
  {
    id: 'CC-04',
    serviceName: 'Other General Public Complaints & Grievances',
    category: 'Public Grievance Redressal',
    department: 'Public Relations & Grievance Cell',
    slaHours: 24, // 24 hours
    designatedOfficer: 'Ward Administrative Officer / PRO',
    appellateOfficer: 'Deputy Commissioner (Grievances)',
    requiredDocuments: ['Citizen Aadhaar Number / Contact Details'],
    feeAmount: 0
  },
  {
    id: 'CC-05',
    serviceName: 'V. C. Complaints (Vigilance & Commissioner Grievances)',
    category: 'Vigilance & Executive Supervision',
    department: 'Vigilance & Special Cell',
    slaHours: 72, // 3 days
    designatedOfficer: 'Vigilance Officer / Executive Engineer',
    appellateOfficer: 'Chief Vigilance Officer / Commissioner GVMC',
    requiredDocuments: ['Detailed Complaint Statement', 'Supporting Evidentiary Photo/Document'],
    feeAmount: 0
  },
  {
    id: 'CC-06',
    serviceName: 'Building Permission Approval',
    category: 'Town Planning & Building Controls',
    department: 'Town Planning Section',
    slaHours: 360, // 15 days
    designatedOfficer: 'Assistant City Planner (ACP)',
    appellateOfficer: 'Chief City Planner (CCP)',
    requiredDocuments: ['Building Plan Layout Drawing', 'Title Deed', 'Structural Stability Certificate'],
    feeAmount: 1500
  },
  {
    id: 'CC-07',
    serviceName: 'Layout Permission & Development Approval',
    category: 'Town Planning & Urban Development',
    department: 'Town Planning Section',
    slaHours: 1440, // 60 days
    designatedOfficer: 'Deputy City Planner (DCP)',
    appellateOfficer: 'Chief City Planner / Municipal Commissioner',
    requiredDocuments: ['Master Layout Plan', 'Land Clearance Certificate', 'Environmental Clearance'],
    feeAmount: 5000
  },
  {
    id: 'CC-08',
    serviceName: 'Maintenance of Water Supply (Pipeline Repairs & Pressure)',
    category: 'Water Supply & Sewerage',
    department: 'Water Works Department',
    slaHours: 24, // 24 hours
    designatedOfficer: 'Assistant Engineer (Water Works)',
    appellateOfficer: 'Executive Engineer (Water Works)',
    requiredDocuments: ['Water Consumer Connection Number', 'Locality Details'],
    feeAmount: 0
  },
  {
    id: 'CC-09',
    serviceName: 'House Tap Water Connection Sanction',
    category: 'Water Supply & Sewerage',
    department: 'Water Works Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'Assistant Executive Engineer (Water)',
    appellateOfficer: 'Superintending Engineer (Water Works)',
    requiredDocuments: ['Property Tax Receipt', 'Aadhaar Card', 'House Ownership Document'],
    feeAmount: 250
  },
  {
    id: 'CC-10',
    serviceName: 'Street Lighting Repairs & LED Fixture Replacement',
    category: 'Electrical & Public Lighting',
    department: 'Electrical Wing',
    slaHours: 24, // 24 hours
    designatedOfficer: 'Assistant Executive Engineer (Electrical)',
    appellateOfficer: 'Superintending Engineer (Electrical)',
    requiredDocuments: ['Pole Identification Number / Street Photo'],
    feeAmount: 0
  },
  {
    id: 'CC-11',
    serviceName: 'Extracts of Council Resolution (Various Registers Copier)',
    category: 'Municipal Records & Governance',
    department: 'Council Secretary Wing',
    slaHours: 48, // 2 days
    designatedOfficer: 'Superintendent / Record Keeper',
    appellateOfficer: 'Municipal Secretary / Additional Commissioner',
    requiredDocuments: ['Requisition Form', 'Resolution Reference Number'],
    feeAmount: 50
  },
  {
    id: 'CC-12',
    serviceName: 'Town Surveyor Copy Issuance',
    category: 'Town Planning & Survey',
    department: 'Town Survey Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'Town Surveyor',
    appellateOfficer: 'Assistant City Planner (ACP)',
    requiredDocuments: ['Survey Map Reference Number', 'Property Document'],
    feeAmount: 100
  },
  {
    id: 'CC-13',
    serviceName: 'Transfer of Property (Mutation & Title Change)',
    category: 'Revenue & Property Tax',
    department: 'Revenue Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'Revenue Inspector (RI)',
    appellateOfficer: 'Assistant Commissioner (Revenue)',
    requiredDocuments: ['Registered Sale Deed / Gift Deed', 'Latest Property Tax Clearance Receipt', 'Aadhaar Card'],
    feeAmount: 200
  },
  {
    id: 'CC-14',
    serviceName: 'New House Tax Assessment',
    category: 'Revenue & Property Tax',
    department: 'Revenue Department',
    slaHours: 168, // 7 days
    designatedOfficer: 'Revenue Inspector / Assistant Revenue Officer',
    appellateOfficer: 'Valuation Officer / Assistant Commissioner (Revenue)',
    requiredDocuments: ['Building Sanction Plan', 'Occupancy Certificate', 'Sale Deed'],
    feeAmount: 100
  },
  {
    id: 'CC-15',
    serviceName: 'Demand Extract Issuance (Tax Statements)',
    category: 'Revenue & Property Tax',
    department: 'Revenue Department',
    slaHours: 72, // 3 days
    designatedOfficer: 'Bill Collector / Revenue Inspector',
    appellateOfficer: 'Assistant Commissioner (Revenue)',
    requiredDocuments: ['Assessment / Door Number'],
    feeAmount: 20
  },
  {
    id: 'CC-16',
    serviceName: 'Deposit of Tax Revision (Dispose of Revision Petition - R.P.)',
    category: 'Revenue & Appeals',
    department: 'Revenue Appellate Section',
    slaHours: 360, // 15 days
    designatedOfficer: 'Valuation Officer / Revenue Inspector',
    appellateOfficer: 'Additional Commissioner (Revenue)',
    requiredDocuments: ['Revision Petition Grounds', 'Tax Assessment Notice Copy'],
    feeAmount: 100
  },
  {
    id: 'CC-17',
    serviceName: 'Deposit on Apartments / Property Appeals (Dispose of Appeal Petition - A.P.)',
    category: 'Revenue & Appeals',
    department: 'Revenue Appellate Section',
    slaHours: 720, // 30 days
    designatedOfficer: 'Deputy Commissioner (Revenue)',
    appellateOfficer: 'Commissioner GVMC',
    requiredDocuments: ['Appeal Petition Document', 'R.P. Disposal Order Copy'],
    feeAmount: 250
  },
  {
    id: 'CC-18',
    serviceName: 'Parks & Playgrounds Maintenance',
    category: 'Urban Forestry & Recreation',
    department: 'Horticulture Division',
    slaHours: 168, // 7 days
    designatedOfficer: 'Horticulture Inspector / Assistant Director',
    appellateOfficer: 'Director of Urban Forestry / Zonal Commissioner',
    requiredDocuments: ['Park Name & Ward Number'],
    feeAmount: 0
  },
  {
    id: 'CC-19',
    serviceName: 'Roads, Drains and Other Civic Infrastructure Amenities',
    category: 'Civil Engineering & Infrastructure',
    department: 'Engineering Department',
    slaHours: 72, // 3 days
    designatedOfficer: 'Assistant Engineer (Civil)',
    appellateOfficer: 'Executive Engineer (Civil)',
    requiredDocuments: ['Location Coordinates / Photo of Damaged Road/Drain'],
    feeAmount: 0
  },
  {
    id: 'CC-20',
    serviceName: 'Veterinary Public Health Services (Carcass Disposal / Stray Animal Control)',
    category: 'Public Health & Veterinary',
    department: 'Veterinary & Sanitation Wing',
    slaHours: 24, // 24 hours
    designatedOfficer: 'Veterinary Assistant Surgeon / Sanitary Inspector',
    appellateOfficer: 'Chief Medical Officer of Health (CMOH)',
    requiredDocuments: ['Exact Location Address / Landmark Phone Alert'],
    feeAmount: 0
  }
];

// Helper to calculate SLA due date relative to current time
const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600 * 1000).toISOString();
const hoursInFuture = (h: number) => new Date(now.getTime() + h * 3600 * 1000).toISOString();

export const MOCK_GRIEVANCES: Grievance[] = [
  {
    id: 'GVMC-2026-89412',
    title: 'High Pressure Water Pipeline Leakage Near Rythu Bazar',
    citizenName: 'K. Ramakrishna Sharma',
    citizenMobile: '+91 98480 12345',
    citizenEmail: 'ramakrishna.k@gmail.com',
    category: 'Water Supply & Sewerage',
    subCategory: 'Major Pipeline Leakage',
    department: 'Water Works Division',
    zone: 'Zone 4 - Gajuwaka & Industrial Corridor',
    wardNo: 45,
    address: 'H.No 12-4-8/A, Near Rythu Bazar, Gajuwaka Main Road, Visakhapatnam',
    description: 'High-pressure 12-inch drinking water supply line leaking heavily into drainage channel since early morning. Large volume of clean water wasted.',
    createdAt: hoursAgo(10),
    slaHours: 24,
    slaDueDate: hoursInFuture(14),
    status: 'IN_PROGRESS',
    priority: 'High',
    assignedOfficerName: 'Sri M. Ramesh Babu',
    assignedOfficerRole: 'Assistant Engineer (Water Works, Ward 45)',
    assignedOfficerContact: '+91 94401 88201',
    ai_department: 'Water Supply',
    ai_category: 'Water Leakage',
    ai_severity: 'High',
    ai_priority: 'High',
    ai_keywords: ['water leak', 'pipeline', 'gajuwaka', 'overflow'],
    ai_confidence: 96,
    analysis_timestamp: hoursAgo(10),
    priority_score: 92,
    priority_level: 'Critical',
    priority_reason: [
      'High Severity Water Pipeline Burst',
      'Location near Rythu Bazar & Primary School Zone',
      'Water Supply Essential Civic Utility',
      'High Citizen Health & Contamination Risk',
      'Repeated Water Leakage Incident in Ward 45'
    ],
    priority_generated_at: hoursAgo(10),
    timeline: [
      {
        id: 'TL-1',
        status: 'SUBMITTED',
        title: 'Grievance Registered',
        description: 'Citizen registered complaint via online portal with photo attachment.',
        actor: 'Citizen (K. Ramakrishna Sharma)',
        actorRole: 'Citizen',
        timestamp: hoursAgo(10)
      },
      {
        id: 'TL-2',
        status: 'ASSIGNED',
        title: 'Auto-Assigned under Citizen Charter',
        description: 'System routed grievance to Ward 45 Water Works Assistant Engineer as per Citizen Charter SLA CC-01.',
        actor: 'CCMS Automated Engine',
        actorRole: 'System',
        timestamp: hoursAgo(9)
      },
      {
        id: 'TL-3',
        status: 'INSPECTION',
        title: 'Site Inspection Conducted',
        description: 'Field staff inspected site. Pipeline isolation valve identified and replacement pipe dispatched from Zonal Yard.',
        actor: 'Sri M. Ramesh Babu',
        actorRole: 'Assistant Engineer',
        timestamp: hoursAgo(3)
      }
    ],
    attachmentUrl: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'GVMC-2026-89418',
    title: 'Non-Functional LED Streetlights on 80-Feet PM Palem Road',
    citizenName: 'Smt B. Lakshmi Devi',
    citizenMobile: '+91 99890 54321',
    category: 'Street Lighting & Electrical',
    subCategory: 'Non-functional Streetlights',
    department: 'Electrical Division',
    zone: 'Zone 1 - Madhurawada & Bheemili',
    wardNo: 6,
    address: 'Sector 5, Near MVGR Park, PM Palem, Madhurawada',
    description: 'Entire row of 8 LED streetlights non-functional on 80-feet road, causing darkness and safety hazards for evening commuters.',
    createdAt: hoursAgo(36),
    slaHours: 48,
    slaDueDate: hoursInFuture(12),
    status: 'ASSIGNED',
    priority: 'Medium',
    assignedOfficerName: 'Sri S. Appa Rao',
    assignedOfficerRole: 'AEE Electrical, Zone 1',
    assignedOfficerContact: '+91 94401 88102',
    ai_department: 'Street Lighting',
    ai_category: 'Street Light Failure',
    ai_severity: 'Medium',
    ai_priority: 'Medium',
    ai_keywords: ['street light', 'electric pole', 'darkness'],
    ai_confidence: 94,
    analysis_timestamp: hoursAgo(36),
    priority_score: 52,
    priority_level: 'Medium',
    priority_reason: [
      'Medium Severity Electrical Fault',
      'Location: Residential Arterial Road',
      'Street Lighting Public Safety Priority',
      'Mid SLA Phase Timer Active'
    ],
    priority_generated_at: hoursAgo(36),
    timeline: [
      {
        id: 'TL-10',
        status: 'SUBMITTED',
        title: 'Grievance Registered',
        description: 'Complaint lodged through mobile app.',
        actor: 'Citizen',
        actorRole: 'Citizen',
        timestamp: hoursAgo(36)
      },
      {
        id: 'TL-11',
        status: 'ASSIGNED',
        title: 'Assigned to Electrical Crew',
        description: 'Dispatched to PM Palem Ward Electrician Team B.',
        actor: 'AEE Electrical',
        actorRole: 'Officer',
        timestamp: hoursAgo(30)
      }
    ]
  },
  {
    id: 'GVMC-2026-89302',
    title: 'Garbage Collection Auto Missed Street for 2 Days',
    citizenName: 'Dr. V. Prasad Rao',
    citizenMobile: '+91 94401 11223',
    category: 'Solid Waste Management',
    subCategory: 'Garbage Collection Missed',
    department: 'Public Health & Sanitation',
    zone: 'Zone 3 - Suryabagh, Beach Road & Old City',
    wardNo: 28,
    address: 'Door 10-2-15, Siripuram Junction Road, Visakhapatnam',
    description: 'Micro-pocket garbage collection auto did not visit street for 2 consecutive days. Overflowing waste bin outside residence.',
    createdAt: hoursAgo(22),
    slaHours: 12,
    slaDueDate: hoursAgo(10), // BREACHED!
    status: 'ESCALATED',
    priority: 'Emergency',
    assignedOfficerName: 'Sri Ch. Nookaraju',
    assignedOfficerRole: 'Sanitary Inspector, Ward 28',
    assignedOfficerContact: '+91 94401 88328',
    escalatedToSupervisor: true,
    ai_department: 'Solid Waste Management',
    ai_category: 'Garbage Collection',
    ai_severity: 'Critical',
    ai_priority: 'Critical',
    ai_keywords: ['garbage', 'waste collection', 'overflow'],
    ai_confidence: 97,
    analysis_timestamp: hoursAgo(22),
    priority_score: 96,
    priority_level: 'Critical',
    priority_reason: [
      'Critical Severity Sanitation Hazard',
      'Statutory SLA Breached (Auto-Escalated to CMOH)',
      'High Public Health Risk & Overflowing Solid Waste',
      'Location: Busy Junction Commercial Area'
    ],
    priority_generated_at: hoursAgo(22),
    timeline: [
      {
        id: 'TL-20',
        status: 'SUBMITTED',
        title: 'Grievance Registered',
        description: 'Garbage non-collection complaint lodged.',
        actor: 'Citizen',
        actorRole: 'Citizen',
        timestamp: hoursAgo(22)
      },
      {
        id: 'TL-21',
        status: 'ESCALATED',
        title: 'Citizen Charter SLA Breached - Auto Escalated',
        description: '12-hour Citizen Charter SLA elapsed without resolution. Complaint automatically escalated to Chief Medical Officer of Health (CMOH) and Zonal Commissioner.',
        actor: 'CCMS SLA Engine',
        actorRole: 'System',
        timestamp: hoursAgo(10)
      }
    ]
  },
  {
    id: 'GVMC-2026-89105',
    title: 'Infant Birth Certificate Application Processing Delay',
    citizenName: 'G. Mohan Das',
    citizenMobile: '+91 98661 77889',
    category: 'Revenue & Public Records',
    subCategory: 'Birth Certificate Issue',
    department: 'Vital Statistics Cell',
    zone: 'Zone 2 - Visakhapatnam Central & Asilmetta',
    wardNo: 15,
    address: 'Near Seven Hills Hospital, Ramnagar, Visakhapatnam',
    description: 'Application submitted for infant birth certificate. Hospital upload complete.',
    createdAt: hoursAgo(68),
    slaHours: 72,
    slaDueDate: hoursInFuture(4), // WARNING
    status: 'INSPECTION',
    priority: 'Standard',
    assignedOfficerName: 'Smt K. Sunitha',
    assignedOfficerRole: 'Statistical Officer, Vital Records',
    assignedOfficerContact: '+91 94401 88215',
    ai_department: 'Public Health',
    ai_category: 'Certificate Issue',
    ai_severity: 'Low',
    ai_priority: 'Low',
    ai_keywords: ['birth certificate', 'hospital', 'vital stats'],
    ai_confidence: 91,
    analysis_timestamp: hoursAgo(68),
    priority_score: 28,
    priority_level: 'Low',
    priority_reason: [
      'Low Severity Certificate Issuance Request',
      'Location near Hospital (Routine vital statistics registry)',
      'Administrative Revenue Category',
      'SLA Compliant Timer Active'
    ],
    priority_generated_at: hoursAgo(68),
    timeline: [
      {
        id: 'TL-30',
        status: 'SUBMITTED',
        title: 'Certificate Application Submitted',
        description: 'Hospital record matched with mother Aadhaar.',
        actor: 'Citizen',
        actorRole: 'Citizen',
        timestamp: hoursAgo(68)
      }
    ]
  },
  {
    id: 'GVMC-2026-88900',
    title: 'Deep Monsoon Pothole Near Simhachalam School Zone',
    citizenName: 'P. Satyanarayana',
    citizenMobile: '+91 97001 33445',
    category: 'Roads & Infrastructure',
    subCategory: 'Pothole Patching',
    department: 'Engineering Department (Roads)',
    zone: 'Zone 5 - Gopalapatnam & Pendurthi',
    wardNo: 72,
    address: 'Near Simhachalam Railway Station Road, Gopalapatnam',
    description: 'Deep pothole created due to monsoon rains near school zone.',
    createdAt: hoursAgo(80),
    slaHours: 72,
    slaDueDate: hoursAgo(8),
    status: 'RESOLVED',
    priority: 'Medium',
    assignedOfficerName: 'Sri D. Bangarraju',
    assignedOfficerRole: 'Assistant Engineer (Roads)',
    assignedOfficerContact: '+91 94401 88572',
    resolutionNotes: 'Bituminous cold mix patch filled and leveled. Bitumen compaction completed on site.',
    resolutionPhotoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600',
    citizenRating: 5,
    citizenFeedback: 'Prompt action taken by Assistant Engineer. Very satisfied with GVMC Citizen Charter response!',
    ai_department: 'Roads',
    ai_category: 'Road Damage',
    ai_severity: 'High',
    ai_priority: 'High',
    ai_keywords: ['road damage', 'pothole', 'school zone'],
    ai_confidence: 95,
    analysis_timestamp: hoursAgo(80),
    priority_score: 74,
    priority_level: 'High',
    priority_reason: [
      'High Severity Road Pothole Damage',
      'Location: Near School Zone & Railway Station Road',
      'High Commuter Safety & Accident Risk',
      'SLA Resolved Successfully'
    ],
    priority_generated_at: hoursAgo(80),
    timeline: [
      {
        id: 'TL-40',
        status: 'SUBMITTED',
        title: 'Grievance Registered',
        description: 'Road damage reported.',
        actor: 'Citizen',
        actorRole: 'Citizen',
        timestamp: hoursAgo(80)
      },
      {
        id: 'TL-41',
        status: 'RESOLVED',
        title: 'Work Completed & Closed',
        description: 'Bitumen patch filled. Work completion photo verified by Zonal EE.',
        actor: 'Sri D. Bangarraju',
        actorRole: 'Officer',
        timestamp: hoursAgo(8),
        proofImageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600'
      }
    ]
  }
];
