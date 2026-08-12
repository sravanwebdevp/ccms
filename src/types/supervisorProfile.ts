export interface SupervisorProfileData {
  profile_id: string;
  supervisor_id: string;
  full_name: string;
  employee_id: string;
  designation: string;
  department: string;
  office_location: string;
  assigned_zones: string;
  assigned_wards: string;
  official_email: string;
  mobile_number: string;
  joining_date: string;
  employment_status: 'Permanent' | 'Deputation' | 'Contract';
  reporting_authority: string;
  profile_photo?: string;
  bio?: string;
  updated_at: string;
}

export interface SupervisionSummaryKPIs {
  officers_managed: number;
  departments_supervised: number;
  complaints_under_supervision: number;
  pending_escalations: number;
  overall_sla_compliance: number; // percentage
  citizen_satisfaction: number; // 0 to 5.0
}

export interface ManagedOfficerItem {
  id: string;
  officer_name: string;
  employee_id: string;
  department: string;
  assigned_complaints: number;
  resolved_complaints: number;
  pending_complaints: number;
  performance_score: number; // e.g. 94%
  status: 'Active' | 'On Field' | 'On Leave';
  ward_assigned: string;
  contact_number: string;
}

export interface EscalatedCaseItem {
  id: string;
  grievance_no: string;
  category: string;
  officer_assigned: string;
  ward: number;
  sla_overdue_hours: number;
  priority: 'Critical' | 'High' | 'Medium';
  status: string;
}

export interface SupervisionResponsibilities {
  assigned_departments: string[];
  assigned_zones: string[];
  current_workload: {
    active_cases: number;
    max_capacity: number;
    load_percentage: number;
  };
  escalated_cases: EscalatedCaseItem[];
  priority_issues: string[];
}

export interface SupervisorActivityLog {
  id: string;
  type: 'complaint_escalated' | 'complaint_reviewed' | 'officer_performance_reviewed' | 'department_report_generated' | 'profile_updated' | 'last_login';
  title: string;
  description: string;
  timestamp: string;
  reference_id?: string;
}

export interface SupervisorCertifications {
  id: string;
  title: string;
  category: 'Completed Training' | 'Leadership Program' | 'Government Certification' | 'Upcoming Session';
  issuer: string;
  issue_date?: string;
  cert_number?: string;
  scheduled_date?: string;
  status: 'Active' | 'Completed' | 'Enrolled';
}

export interface ActiveDevice {
  id: string;
  device_name: string;
  browser: string;
  ip_address: string;
  location: string;
  last_active: string;
  is_current: boolean;
}

export interface SupervisorAccountSecurity {
  two_factor_enabled: boolean;
  security_score: number;
  last_password_changed: string;
  login_history: {
    id: string;
    ip: string;
    device: string;
    timestamp: string;
    location: string;
    status: 'Success' | 'Failed';
  }[];
  active_devices: ActiveDevice[];
}

export interface SupervisorDocumentItem {
  id: string;
  title: string;
  type: 'Employee ID' | 'Appointment Order' | 'Government ID' | 'Training Certificates' | 'Performance Reports';
  file_size: string;
  file_format: string;
  issue_date: string;
  doc_number: string;
  download_url: string;
}

export interface SupervisorNotificationPreferences {
  email_alerts: boolean;
  sms_alerts: boolean;
  push_notifications: boolean;
  complaint_escalation_alerts: boolean;
  officer_performance_alerts: boolean;
  government_circulars: boolean;
  emergency_notifications: boolean;
}

export interface SupervisorPerformanceAnalyticsData {
  departmentPerformanceTrend: {
    month: string;
    publicHealth: number;
    engineering: number;
    waterSupply: number;
  }[];
  officerPerformanceComparison: {
    officerName: string;
    resolved: number;
    pending: number;
    score: number;
  }[];
  complaintResolutionTrend: {
    month: string;
    received: number;
    resolved: number;
    escalated: number;
  }[];
  slaComplianceTrend: {
    month: string;
    compliancePercent: number;
    targetPercent: number;
  }[];
  citizenSatisfactionTrend: {
    month: string;
    rating: number;
  }[];
}
