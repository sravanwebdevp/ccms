import {
  SupervisorProfileData,
  SupervisionSummaryKPIs,
  ManagedOfficerItem,
  SupervisionResponsibilities,
  SupervisorActivityLog,
  SupervisorCertifications,
  SupervisorAccountSecurity,
  SupervisorDocumentItem,
  SupervisorNotificationPreferences,
  SupervisorPerformanceAnalyticsData
} from '../types/supervisorProfile';

// Mock DB Store for Supervisor Profile
export const supervisorProfileStore: SupervisorProfileData = {
  profile_id: 'PROF-SUP-1020',
  supervisor_id: 'SUP-GVMC-9021',
  full_name: 'Er. P. Venkateswara Rao, M.Tech',
  employee_id: 'GVMC-SUP-9021',
  designation: 'Superintending Zonal Supervisor (SZS)',
  department: 'Zonal Sanitation & Public Works Supervision Cell',
  office_location: 'GVMC Zonal Office, Gajuwaka Zone 4, Visakhapatnam',
  assigned_zones: 'Zone-4 (Gajuwaka & Industrial Corridor)',
  assigned_wards: 'Wards 58, 59, 60, 61, 62 & 63',
  official_email: 'p.venkateswararao@gvmc.gov.in',
  mobile_number: '+91 98480 98765',
  joining_date: '2012-08-01',
  employment_status: 'Permanent',
  reporting_authority: 'Er. K. S. R. Murthy (Municipal Commissioner / Additional Commissioner)',
  profile_photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  bio: 'Senior Zonal Supervisor with over 13 years of administrative experience leading municipal health, solid waste processing, and multi-ward citizen charter SLA compliance in Zone 4 Gajuwaka.',
  updated_at: '2026-07-31T15:00:00Z'
};

// Supervision KPI Summary
export const supervisorSummaryKPIsStore: SupervisionSummaryKPIs = {
  officers_managed: 18,
  departments_supervised: 3,
  complaints_under_supervision: 342,
  pending_escalations: 7,
  overall_sla_compliance: 96.4,
  citizen_satisfaction: 4.85
};

// Team Managed Officers
export const managedOfficersStore: ManagedOfficerItem[] = [
  {
    id: 'OFF-1',
    officer_name: 'Sri M. Ramesh Babu',
    employee_id: 'GVMC-EMP-4089',
    department: 'Public Health & Sanitation',
    assigned_complaints: 24,
    resolved_complaints: 22,
    pending_complaints: 2,
    performance_score: 97.2,
    status: 'On Field',
    ward_assigned: 'Ward 62',
    contact_number: '+91 98480 12345'
  },
  {
    id: 'OFF-2',
    officer_name: 'Smt. K. Anitha Reddy',
    employee_id: 'GVMC-EMP-4092',
    department: 'Water Supply & Sewerage',
    assigned_complaints: 18,
    resolved_complaints: 17,
    pending_complaints: 1,
    performance_score: 95.8,
    status: 'Active',
    ward_assigned: 'Ward 60 & 61',
    contact_number: '+91 98480 54321'
  },
  {
    id: 'OFF-3',
    officer_name: 'Er. B. Suresh Kumar',
    employee_id: 'GVMC-EMP-4105',
    department: 'Engineering & Roads',
    assigned_complaints: 31,
    resolved_complaints: 28,
    pending_complaints: 3,
    performance_score: 93.5,
    status: 'Active',
    ward_assigned: 'Ward 58 & 59',
    contact_number: '+91 98480 67890'
  },
  {
    id: 'OFF-4',
    officer_name: 'Sri V. Appala Naidu',
    employee_id: 'GVMC-EMP-4112',
    department: 'Public Health & Sanitation',
    assigned_complaints: 20,
    resolved_complaints: 19,
    pending_complaints: 1,
    performance_score: 98.0,
    status: 'On Field',
    ward_assigned: 'Ward 63',
    contact_number: '+91 98480 99887'
  },
  {
    id: 'OFF-5',
    officer_name: 'Smt. P. Lakshmi Devi',
    employee_id: 'GVMC-EMP-4120',
    department: 'Town Planning & Street Lighting',
    assigned_complaints: 15,
    resolved_complaints: 15,
    pending_complaints: 0,
    performance_score: 99.1,
    status: 'Active',
    ward_assigned: 'Ward 61 & 62',
    contact_number: '+91 98480 44332'
  }
];

// Responsibilities
export const supervisorResponsibilitiesStore: SupervisionResponsibilities = {
  assigned_departments: [
    'Public Health & Municipal Sanitation Division',
    'Zonal Water Supply & Stormwater Maintenance',
    'Street Lighting & Electrical Infrastructure Cell'
  ],
  assigned_zones: [
    'Zone-4 Gajuwaka Municipal Sub-Division',
    'Industrial Belt Corridor Wards 58-63',
    'National Highway 16 Municipal Green Belt'
  ],
  current_workload: {
    active_cases: 342,
    max_capacity: 500,
    load_percentage: 684 / 10
  },
  escalated_cases: [
    {
      id: 'ESC-801',
      grievance_no: 'GVMC-2026-8891',
      category: 'Severe Drainage Overflow near School Gate',
      officer_assigned: 'Sri M. Ramesh Babu (AEE)',
      ward: 62,
      sla_overdue_hours: 4.2,
      priority: 'Critical',
      status: 'Escalated to Zonal Supervisor'
    },
    {
      id: 'ESC-802',
      grievance_no: 'GVMC-2026-8902',
      category: 'Drinking Water Pipeline Leakage & Discoloration',
      officer_assigned: 'Smt. K. Anitha Reddy (AE)',
      ward: 60,
      sla_overdue_hours: 2.1,
      priority: 'High',
      status: 'Joint Inspection Requested'
    }
  ],
  priority_issues: [
    'Pre-Monsoon Drain Silt Removal Drive across 6 Wards',
    'Commercial Plastic Waste Inspection in Gajuwaka Market',
    'Biometric Attendance Audit for Contractual Sanitation Crew'
  ]
};

// Activity Log
export const supervisorActivityLogStore: SupervisorActivityLog[] = [
  {
    id: 'SUP-ACT-01',
    type: 'complaint_escalated',
    title: 'Escalated Case Reviewed #GVMC-2026-8891',
    description: 'Directed AEE Ramesh Babu to deploy emergency jetting vehicle at Ward 62 School area.',
    timestamp: '2026-07-31 14:30 IST',
    reference_id: 'GVMC-2026-8891'
  },
  {
    id: 'SUP-ACT-02',
    type: 'officer_performance_reviewed',
    title: 'Monthly Field Officer Audit Completed',
    description: 'Evaluated 18 field officers across Zone 4. Overall SLA resolution index recorded at 96.4%.',
    timestamp: '2026-07-31 11:00 IST'
  },
  {
    id: 'SUP-ACT-03',
    type: 'department_report_generated',
    title: 'Zone-4 Monthly SLA Performance Report Generated',
    description: 'Exported official compliance report for Municipal Commissioner review.',
    timestamp: '2026-07-30 17:45 IST'
  },
  {
    id: 'SUP-ACT-04',
    type: 'complaint_reviewed',
    title: 'Water Supply Pipeline Leakage Approved for Urgent Repair',
    description: 'Approved ₹45,000 emergency repair sanction for Ward 60 main line.',
    timestamp: '2026-07-30 10:15 IST'
  },
  {
    id: 'SUP-ACT-05',
    type: 'profile_updated',
    title: 'Updated Supervisor Contact Credentials',
    description: 'Verified official emergency phone & zonal workstation IP.',
    timestamp: '2026-07-29 16:00 IST'
  },
  {
    id: 'SUP-ACT-06',
    type: 'last_login',
    title: 'Supervisor Session Authenticated',
    description: 'Logged into CCMS Supervision Console from Gajuwaka Zonal HQ Terminal.',
    timestamp: '2026-07-31 08:15 IST'
  }
];

// Performance Analytics
export const supervisorPerformanceAnalyticsStore: SupervisorPerformanceAnalyticsData = {
  departmentPerformanceTrend: [
    { month: 'Feb', publicHealth: 94, engineering: 91, waterSupply: 93 },
    { month: 'Mar', publicHealth: 95, engineering: 92, waterSupply: 94 },
    { month: 'Apr', publicHealth: 96, engineering: 94, waterSupply: 95 },
    { month: 'May', publicHealth: 97, engineering: 95, waterSupply: 96 },
    { month: 'Jun', publicHealth: 98, engineering: 96, waterSupply: 97 },
    { month: 'Jul', publicHealth: 97.2, engineering: 95.8, waterSupply: 96.4 }
  ],
  officerPerformanceComparison: [
    { officerName: 'V. Appala Naidu', resolved: 19, pending: 1, score: 98.0 },
    { officerName: 'M. Ramesh Babu', resolved: 22, pending: 2, score: 97.2 },
    { officerName: 'K. Anitha Reddy', resolved: 17, pending: 1, score: 95.8 },
    { officerName: 'B. Suresh Kumar', resolved: 28, pending: 3, score: 93.5 },
    { officerName: 'P. Lakshmi Devi', resolved: 15, pending: 0, score: 99.1 }
  ],
  complaintResolutionTrend: [
    { month: 'Feb', received: 310, resolved: 295, escalated: 12 },
    { month: 'Mar', received: 340, resolved: 328, escalated: 10 },
    { month: 'Apr', received: 350, resolved: 341, escalated: 8 },
    { month: 'May', received: 365, resolved: 355, escalated: 6 },
    { month: 'Jun', received: 380, resolved: 371, escalated: 5 },
    { month: 'Jul', received: 355, resolved: 342, escalated: 7 }
  ],
  slaComplianceTrend: [
    { month: 'Feb', compliancePercent: 94.2, targetPercent: 92.0 },
    { month: 'Mar', compliancePercent: 95.1, targetPercent: 92.0 },
    { month: 'Apr', compliancePercent: 95.8, targetPercent: 92.0 },
    { month: 'May', compliancePercent: 96.5, targetPercent: 92.0 },
    { month: 'Jun', compliancePercent: 97.1, targetPercent: 92.0 },
    { month: 'Jul', compliancePercent: 96.4, targetPercent: 92.0 }
  ],
  citizenSatisfactionTrend: [
    { month: 'Feb', rating: 4.60 },
    { month: 'Mar', rating: 4.68 },
    { month: 'Apr', rating: 4.72 },
    { month: 'May', rating: 4.80 },
    { month: 'Jun', rating: 4.88 },
    { month: 'Jul', rating: 4.85 }
  ]
};

// Certifications & Leadership Programs
export const supervisorCertificationsStore: SupervisorCertifications[] = [
  {
    id: 'SUP-CERT-01',
    title: 'Senior Municipal Leadership & Governance Executive Program',
    category: 'Leadership Program',
    issuer: 'Indian Institute of Public Administration (IIPA) & APARD',
    issue_date: '2024-10-15',
    cert_number: 'IIPA-AP-2024-8812',
    status: 'Active'
  },
  {
    id: 'SUP-CERT-02',
    title: 'National Swachh Survekshan Zonal Evaluator Certification',
    category: 'Government Certification',
    issuer: 'Ministry of Housing and Urban Affairs (MoHUA)',
    issue_date: '2025-01-20',
    cert_number: 'MOHUA-ZONAL-4091',
    status: 'Active'
  },
  {
    id: 'SUP-CERT-03',
    title: 'Digital Governance & Real-Time Citizen SLA Monitoring',
    category: 'Completed Training',
    issuer: 'AP Centre for Financial Systems and Governance',
    issue_date: '2023-08-10',
    cert_number: 'AP-CFSG-7712',
    status: 'Completed'
  },
  {
    id: 'SUP-CERT-04',
    title: 'Smart City Urban Infrastructure & Emergency Disaster Management',
    category: 'Upcoming Session',
    issuer: 'Visakhapatnam Smart City Corporation Ltd (VSCCL)',
    scheduled_date: '2026-08-25',
    status: 'Enrolled'
  }
];

// Account Security
export const supervisorSecurityStore: SupervisorAccountSecurity = {
  two_factor_enabled: true,
  security_score: 96,
  last_password_changed: '2026-05-18',
  login_history: [
    { id: 'SUP-LOG-01', ip: '103.112.44.18', device: 'Supervisor Workstation (Windows 11)', timestamp: '2026-07-31 08:15 IST', location: 'Gajuwaka Zonal HQ, Visakhapatnam', status: 'Success' },
    { id: 'SUP-LOG-02', ip: '103.112.44.18', device: 'GVMC Admin Tablet Pro', timestamp: '2026-07-30 09:00 IST', location: 'Gajuwaka Zone 4', status: 'Success' },
    { id: 'SUP-LOG-03', ip: '182.74.12.90', device: 'Mobile Safari (iOS)', timestamp: '2026-07-28 18:30 IST', location: 'Visakhapatnam', status: 'Success' }
  ],
  active_devices: [
    { id: 'SUP-DEV-01', device_name: 'Zonal Office Workstation SZS-Z4', browser: 'Chrome 126.0 (Windows)', ip_address: '10.14.201.10', location: 'Gajuwaka Zonal HQ', last_active: 'Active Now', is_current: true },
    { id: 'SUP-DEV-02', device_name: 'GVMC Field Inspection iPad Pro', browser: 'CCMS Supervisor App v4.0', ip_address: '103.112.44.18', location: 'Ward 62 Field Office', last_active: '3 hours ago', is_current: false }
  ]
};

// Official Documents
export const supervisorDocumentsStore: SupervisorDocumentItem[] = [
  {
    id: 'SUP-DOC-01',
    title: 'Supervisor Official Identity Card',
    type: 'Employee ID',
    file_size: '1.4 MB',
    file_format: 'PDF',
    issue_date: '2012-08-05',
    doc_number: 'GVMC-SUP-ID-9021',
    download_url: '/docs/supervisor_id_9021.pdf'
  },
  {
    id: 'SUP-DOC-02',
    title: 'Superintending Zonal Supervisor Appointment & Promotion Order',
    type: 'Appointment Order',
    file_size: '4.2 MB',
    file_format: 'PDF',
    issue_date: '2020-04-01',
    doc_number: 'GO-MS-88-2020-MAUD',
    download_url: '/docs/supervisor_appointment.pdf'
  },
  {
    id: 'SUP-DOC-03',
    title: 'Government Service Verification & Identity Record',
    type: 'Government ID',
    file_size: '2.5 MB',
    file_format: 'PDF',
    issue_date: '2022-09-15',
    doc_number: 'AP-GOVT-VERIFIED-SUP-9021',
    download_url: '/docs/supervisor_govt_id.pdf'
  },
  {
    id: 'SUP-DOC-04',
    title: 'Senior Municipal Leadership Program Certificate',
    type: 'Training Certificates',
    file_size: '2.0 MB',
    file_format: 'PDF',
    issue_date: '2024-10-15',
    doc_number: 'IIPA-AP-8812',
    download_url: '/docs/leadership_cert.pdf'
  },
  {
    id: 'SUP-DOC-05',
    title: 'Zone-4 Quarterly Citizen Charter SLA Audit Report',
    type: 'Performance Reports',
    file_size: '5.8 MB',
    file_format: 'PDF',
    issue_date: '2026-07-01',
    doc_number: 'GVMC-Z4-SLA-Q2-2026',
    download_url: '/docs/zone4_sla_report.pdf'
  }
];

// Notification Preferences
export const supervisorNotificationsStore: SupervisorNotificationPreferences = {
  email_alerts: true,
  sms_alerts: true,
  push_notifications: true,
  complaint_escalation_alerts: true,
  officer_performance_alerts: true,
  government_circulars: true,
  emergency_notifications: true
};
