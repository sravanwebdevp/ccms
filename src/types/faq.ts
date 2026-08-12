export type FAQCategoryType =
  | 'Account & Login'
  | 'Complaint Registration'
  | 'Complaint Tracking'
  | 'Citizen Charter Services'
  | 'SLA & Service Timelines'
  | 'Notifications'
  | 'Reports & Analytics'
  | 'Technical Support'
  | 'General Questions';

export interface FAQItem {
  faq_id: string;
  category: FAQCategoryType;
  question: string;
  answer: string;
  keywords: string[];
  display_order: number;
  helpful_count?: number;
  unhelpful_count?: number;
  created_at: string;
  updated_at: string;
}

export interface FAQCategoryInfo {
  id: FAQCategoryType;
  title: string;
  description: string;
  iconName: string;
  count: number;
}

export interface VideoGuide {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnailUrl: string;
  category: string;
  youtubeId?: string;
  steps: string[];
}

export interface SupportContact {
  type: 'helpline' | 'email' | 'helpdesk' | 'hours' | 'emergency';
  title: string;
  value: string;
  subtext: string;
  iconName: string;
  actionUrl?: string;
}

export interface FAQFeedback {
  feedback_id: string;
  user_id: string;
  user_role?: string;
  faq_id?: string;
  is_helpful: boolean;
  comments?: string;
  submitted_at: string;
}
