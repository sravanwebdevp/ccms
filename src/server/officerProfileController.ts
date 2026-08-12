import {
  OfficerProfileData,
  OfficerPerformanceMetrics,
  OfficerResponsibilities,
  OfficerActivityLog,
  TrainingCertification,
  OfficerAccountSecurity,
  OfficialDocumentItem,
  NotificationPreferences,
  WorkPerformanceChartData
} from '../types/officerProfile';

// Mock DB store for Officer Profile
export const officerProfileStore: OfficerProfileData = {
  profile_id: 'PROF-OFF-8042',
  officer_id: 'OFF-GVMC-4089',
  full_name: 'Sri M. Ramesh Babu, B.Tech',
  employee_id: 'GVMC-EMP-4089',
  designation: 'Assistant Executive Engineer (AEE)',
  department: 'Public Health & Sanitation Division',
  office_location: 'Zone-4 Gajuwaka Zonal Office, Ward 62 Complex',
  zone: 'Zone-4 (Gajuwaka Belt)',
  ward_assigned: 'Wards 60, 61, 62 & 63',
  official_email: 'ramesh.babu.aee@gvmc.gov.in',
  mobile_number: '+91 98480 12345',
  joining_date: '2018-03-15',
  employment_status: 'Permanent',
  reporting_supervisor: 'Er. P. Venkateswara Rao (Superintending Engineer)',
  profile_photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  bio: 'In-charge Assistant Executive Engineer dedicated to municipal sanitation, door-to-door solid waste management, and storm drain maintenance across Zone 4 wards.',
  updated_at: '2026-07-31T14:20:00Z'
};

// Performance Metrics
export const officerPerformanceMetricsStore: OfficerPerformanceMetrics = {
  total_assigned: 142,
  complaints_resolved: 138,
  pending_complaints: 4,
  overdue_complaints: 1,
  average_resolution_time_hours: 12.4,
  sla_compliance_percent: 97.2,
  citizen_satisfaction: 4.8,
  workload_index: 68
};

// Responsibilities
export const officerResponsibilitiesStore: OfficerResponsibilities = {
  assigned_departments: [
    'Public Health & Sanitation',
    'Solid Waste Management Division',
    'Emergency Vector Control Taskforce'
  ],
  assigned_services: [
    'Door-to-Door Garbage Collection Oversight',
    'Drainage Silt Clearing & Jetting operations',
    'Public Toilet Hygiene Certification',
    'Commercial Waste Processing Monitoring'
  ],
  current_workload: {
    active_cases: 4,
    max_capacity: 25,
    load_percentage: 16
  },
  priority_cases: [
    {
      id: 'CASE-9021',
      grievance_no: 'GVMC-2026-8891',
      category: 'Drainage Overflow near School',
      ward: 62,
      sla_hours_remaining: 3.5,
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 'CASE-9024',
      grievance_no: 'GVMC-2026-8904',
      category: 'Garbage Collection Delay',
      ward: 61,
      sla_hours_remaining: 8.0,
      priority: 'Medium',
      status: 'Field Inspection Assigned'
    }
  ]
};

// Activity Log
export const officerActivityLogStore: OfficerActivityLog[] = [
  {
    id: 'ACT-901',
    type: 'complaint_resolved',
    title: 'Grievance Resolved #GVMC-2026-8840',
    description: 'Cleared main market drain blockage in Ward 62 using high-pressure jetting machine.',
    timestamp: '2026-07-31 13:45 IST',
    grievance_no: 'GVMC-2026-8840'
  },
  {
    id: 'ACT-902',
    type: 'citizen_response',
    title: 'Citizen Rating Received',
    description: 'Sri C. Appa Rao rated service 5/5 stars for prompt turnaround on garbage collection.',
    timestamp: '2026-07-31 11:20 IST'
  },
  {
    id: 'ACT-903',
    type: 'complaint_assigned',
    title: 'New Emergency Grievance Assigned',
    description: 'Supervisor assigned High Priority Drainage Overflow case in Ward 62.',
    timestamp: '2026-07-31 09:15 IST',
    grievance_no: 'GVMC-2026-8891'
  },
  {
    id: 'ACT-904',
    type: 'profile_updated',
    title: 'Profile Phone Number Verified',
    description: 'Updated official emergency mobile contact in GVMC HRMS portal.',
    timestamp: '2026-07-30 16:30 IST'
  },
  {
    id: 'ACT-905',
    type: 'last_login',
    title: 'Authenticated Login',
    description: 'Logged into CCMS Field Engineer Portal from Gajuwaka Zonal Office Terminal.',
    timestamp: '2026-07-31 08:30 IST'
  }
];

// Certifications & Trainings
export const officerCertificationsStore: TrainingCertification[] = [
  {
    id: 'CERT-101',
    title: 'Swachh Bharat Urban Municipal Sanitation Masterclass',
    category: 'Government Certification',
    issuer: 'Ministry of Housing and Urban Affairs (MoHUA)',
    issue_date: '2025-11-10',
    cert_number: 'MOHUA-SBM-2025-9982',
    valid_until: '2028-11-10',
    status: 'Active'
  },
  {
    id: 'CERT-102',
    title: 'GVMC Citizen Charter & SLA Enforcement Protocols',
    category: 'Completed Training',
    issuer: 'Andhra Pradesh Academy for Rural Development (APARD)',
    issue_date: '2024-06-20',
    cert_number: 'APARD-CCMS-4012',
    status: 'Completed'
  },
  {
    id: 'CERT-103',
    title: 'Advanced Solid Waste Processing & Recycling Standards',
    category: 'Skill Program',
    issuer: 'AP Urban Infrastructure Development Corporation',
    issue_date: '2025-02-14',
    status: 'Active'
  },
  {
    id: 'CERT-104',
    title: 'Monsoon Flood Mitigation & Stormwater Management Workshop',
    category: 'Upcoming Training',
    issuer: 'GVMC Disaster Management Cell',
    scheduled_date: '2026-08-15',
    status: 'Enrolled'
  }
];

// Security
export const officerSecurityStore: OfficerAccountSecurity = {
  two_factor_enabled: true,
  security_score: 94,
  last_password_changed: '2026-06-10',
  login_history: [
    { id: 'LOG-01', ip: '103.112.44.18', device: 'GVMC Field Tablet (Android)', timestamp: '2026-07-31 08:30 IST', location: 'Gajuwaka, Visakhapatnam', status: 'Success' },
    { id: 'LOG-02', ip: '103.112.44.18', device: 'Chrome Browser (Windows 11)', timestamp: '2026-07-30 09:12 IST', location: 'Corporate HQ, Visakhapatnam', status: 'Success' },
    { id: 'LOG-03', ip: '182.74.12.90', device: 'Mobile Safari (iOS)', timestamp: '2026-07-28 14:05 IST', location: 'Visakhapatnam', status: 'Success' }
  ],
  active_devices: [
    { id: 'DEV-01', device_name: 'GVMC Field Rugged Tablet Tab-S8', browser: 'CCMS Mobile App v3.2', ip_address: '103.112.44.18', location: 'Gajuwaka Zone 4', last_active: 'Active Now', is_current: true },
    { id: 'DEV-02', device_name: 'Desktop Workstation AEE-Z4', browser: 'Chrome 126.0 (Windows)', ip_address: '10.14.201.55', location: 'Ward 62 Office', last_active: '2 hours ago', is_current: false }
  ]
};

// Documents
export const officerDocumentsStore: OfficialDocumentItem[] = [
  {
    id: 'DOC-01',
    title: 'Official Employee ID Card',
    type: 'Employee ID Card',
    file_size: '1.2 MB',
    file_format: 'PDF',
    issue_date: '2018-03-20',
    doc_number: 'GVMC-ID-4089',
    download_url: '/docs/gvmc_id_4089.pdf'
  },
  {
    id: 'DOC-02',
    title: 'Assistant Executive Engineer Appointment Order',
    type: 'Appointment Order',
    file_size: '3.5 MB',
    file_format: 'PDF',
    issue_date: '2018-03-15',
    doc_number: 'GO-MS-142-2018-MAUD',
    download_url: '/docs/appointment_order.pdf'
  },
  {
    id: 'DOC-03',
    title: 'Government Identity Verification (Aadhaar & PAN)',
    type: 'Government ID',
    file_size: '2.1 MB',
    file_format: 'PDF',
    issue_date: '2023-01-10',
    doc_number: 'AP-GOVT-VERIFIED-4089',
    download_url: '/docs/govt_id.pdf'
  },
  {
    id: 'DOC-04',
    title: 'Swachh Bharat Mission Masterclass Certification',
    type: 'Training Certificate',
    file_size: '1.8 MB',
    file_format: 'PDF',
    issue_date: '2025-11-10',
    doc_number: 'MOHUA-SBM-9982',
    download_url: '/docs/sbm_cert.pdf'
  }
];

// Notification Preferences
export const officerNotificationsStore: NotificationPreferences = {
  email_alerts: true,
  sms_alerts: true,
  push_notifications: true,
  complaint_assignment_alerts: true,
  sla_alerts: true,
  government_circulars: false
};

// Work Performance Charts Data
export const officerChartDataStore: WorkPerformanceChartData = {
  monthlyResolution: [
    { month: 'Feb', assigned: 110, resolved: 108 },
    { month: 'Mar', assigned: 125, resolved: 122 },
    { month: 'Apr', assigned: 130, resolved: 128 },
    { month: 'May', assigned: 140, resolved: 136 },
    { month: 'Jun', assigned: 145, resolved: 142 },
    { month: 'Jul', assigned: 142, resolved: 138 }
  ],
  slaComplianceTrend: [
    { month: 'Feb', slaPercent: 95.0, targetPercent: 90.0 },
    { month: 'Mar', slaPercent: 96.2, targetPercent: 90.0 },
    { month: 'Apr', slaPercent: 95.8, targetPercent: 90.0 },
    { month: 'May', slaPercent: 97.0, targetPercent: 90.0 },
    { month: 'Jun', slaPercent: 97.5, targetPercent: 90.0 },
    { month: 'Jul', slaPercent: 97.2, targetPercent: 90.0 }
  ],
  satisfactionTrend: [
    { month: 'Feb', rating: 4.5 },
    { month: 'Mar', rating: 4.6 },
    { month: 'Apr', rating: 4.6 },
    { month: 'May', rating: 4.7 },
    { month: 'Jun', rating: 4.8 },
    { month: 'Jul', rating: 4.8 }
  ],
  workloadDistribution: [
    { category: 'Sanitation & Waste', count: 68, percentage: 48 },
    { category: 'Drainage Clearing', count: 42, percentage: 30 },
    { category: 'Public Hygiene Inspections', count: 20, percentage: 14 },
    { category: 'Special Drives', count: 12, percentage: 8 }
  ]
};
