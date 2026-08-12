export interface OfficerProfileData {
  profile_id: string;
  officer_id: string;
  full_name: string;
  employee_id: string;
  designation: string;
  department: string;
  office_location: string;
  zone: string;
  ward_assigned: string;
  official_email: string;
  mobile_number: string;
  joining_date: string;
  employment_status: 'Permanent' | 'Contract' | 'Deputation';
  reporting_supervisor: string;
  profile_photo?: string;
  bio?: string;
  updated_at: string;
}

export interface OfficerPerformanceMetrics {
  total_assigned: number;
  complaints_resolved: number;
  pending_complaints: number;
  overdue_complaints: number;
  average_resolution_time_hours: number;
  sla_compliance_percent: number;
  citizen_satisfaction: number; // 0 to 5.0
  workload_index: number; // %
}

export interface PriorityCaseItem {
  id: string;
  grievance_no: string;
  category: string;
  ward: number;
  sla_hours_remaining: number;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
}

export interface OfficerResponsibilities {
  assigned_departments: string[];
  assigned_services: string[];
  current_workload: {
    active_cases: number;
    max_capacity: number;
    load_percentage: number;
  };
  priority_cases: PriorityCaseItem[];
}

export interface OfficerActivityLog {
  id: string;
  type: 'complaint_updated' | 'complaint_resolved' | 'complaint_assigned' | 'citizen_response' | 'profile_updated' | 'last_login';
  title: string;
  description: string;
  timestamp: string;
  grievance_no?: string;
}

export interface TrainingCertification {
  id: string;
  title: string;
  category: 'Completed Training' | 'Government Certification' | 'Skill Program' | 'Upcoming Training';
  issuer: string;
  issue_date?: string;
  cert_number?: string;
  valid_until?: string;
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

export interface OfficerAccountSecurity {
  two_factor_enabled: boolean;
  security_score: number; // 0 to 100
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

export interface OfficialDocumentItem {
  id: string;
  title: string;
  type: 'Employee ID Card' | 'Appointment Order' | 'Government ID' | 'Training Certificate';
  file_size: string;
  file_format: string;
  issue_date: string;
  doc_number: string;
  download_url: string;
}

export interface NotificationPreferences {
  email_alerts: boolean;
  sms_alerts: boolean;
  push_notifications: boolean;
  complaint_assignment_alerts: boolean;
  sla_alerts: boolean;
  government_circulars: boolean;
}

export interface WorkPerformanceChartData {
  monthlyResolution: {
    month: string;
    assigned: number;
    resolved: number;
  }[];
  slaComplianceTrend: {
    month: string;
    slaPercent: number;
    targetPercent: number;
  }[];
  satisfactionTrend: {
    month: string;
    rating: number;
  }[];
  workloadDistribution: {
    category: string;
    count: number;
    percentage: number;
  }[];
}
