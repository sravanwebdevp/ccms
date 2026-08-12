import { FAQItem, FAQFeedback, VideoGuide, SupportContact } from '../types/faq';

export const faqDatabase: FAQItem[] = [
  {
    faq_id: 'FAQ-101',
    category: 'Complaint Registration',
    question: 'How do I register a complaint or lodge a grievance on the CCMS portal?',
    answer: 'To register a complaint, navigate to the "Lodge Grievance" tab in the main navigation. Select the relevant Municipal Department (Water Supply, Public Health & Sanitation, Town Planning, Engineering, Street Lighting, Revenue, etc.), pick your specific sub-category, enter your Ward number and street landmark, attach photo proof if available, and click "Submit Complaint". A 14-character unique Docket ID (e.g. GVMC-2026-89412) will be generated and sent via SMS immediately.',
    keywords: ['register', 'complaint', 'lodge', 'grievance', 'submit', 'docket', 'file', 'create', 'new'],
    display_order: 1,
    helpful_count: 420,
    unhelpful_count: 12,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-102',
    category: 'Complaint Registration',
    question: 'How do I report water supply leakage, pipeline burst, or contaminated water?',
    answer: 'Select "Water Supply" under Department when lodging a grievance. Choose sub-categories like "Main Pipeline Burst", "Low Pressure Supply", "Contaminated Water", or "Illegal Tap Connection". Emergency main pipe bursts carry a strict 24-hour Citizen Charter SLA timeline.',
    keywords: ['water', 'supply', 'leakage', 'pipe', 'burst', 'drinking', 'tap', 'pressure', 'dirty'],
    display_order: 2,
    helpful_count: 380,
    unhelpful_count: 8,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-103',
    category: 'Complaint Registration',
    question: 'How do I report non-working street lights, dark spots, or damaged poles?',
    answer: 'Select "Electrical & Street Lighting" department on the complaint form. Enter your pole number or street landmark. Street light repairs carry a 24-hour resolution guarantee under the statutory GVMC Citizen Charter.',
    keywords: ['street light', 'light', 'dark', 'pole', 'lamp', 'electricity', 'bulb', 'night'],
    display_order: 3,
    helpful_count: 310,
    unhelpful_count: 6,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-104',
    category: 'Complaint Registration',
    question: 'How do I report uncollected garbage, open dumper bins, or clogged drains?',
    answer: 'Choose "Public Health & Sanitation" department. You can log complaints for "Door-to-Door Waste Collection Missing", "Open Garbage Dump", "Drain Overflow / Desilting Required", or "Public Toilet Cleaning". Sanitation issues are attended by the Ward Sanitary Inspector within 24–48 hours.',
    keywords: ['garbage', 'trash', 'waste', 'sanitation', 'clean', 'drain', 'clogged', 'dump', 'dustbin', 'sweeping'],
    display_order: 4,
    helpful_count: 450,
    unhelpful_count: 14,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-105',
    category: 'Complaint Registration',
    question: 'How do I report damaged roads, dangerous potholes, or open manholes?',
    answer: 'Navigate to "Engineering & Works" department and select "Road Potholes & Patchwork" or "Missing Manhole Cover". Manhole cover replacements are categorized as Emergency safety hazards and attended within 12-24 hours.',
    keywords: ['road', 'potholes', 'manhole', 'damage', 'asphalt', 'tar', 'cover', 'hole', 'danger', 'engineering'],
    display_order: 5,
    helpful_count: 290,
    unhelpful_count: 10,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-106',
    category: 'Complaint Tracking',
    question: 'How can I track my registered complaint status and SLA timer?',
    answer: 'Click on "Track Complaint SLA" in the top navigation bar. Type your 14-character Docket ID (e.g. GVMC-2026-89412) or registered 10-digit mobile number. You will see real-time field progress logs, assigned Assistant Engineer name and mobile number, current stage, and live SLA countdown timer.',
    keywords: ['track', 'status', 'docket id', 'progress', 'sla countdown', 'check', 'search', 'mobile', 'find'],
    display_order: 6,
    helpful_count: 610,
    unhelpful_count: 15,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-107',
    category: 'Complaint Tracking',
    question: 'What is a Docket ID and where can I find it?',
    answer: 'A Docket ID is a unique 14-character alphanumeric reference number generated upon successful grievance submission (e.g. GVMC-2026-10042). It is sent to your registered mobile number via SMS and displayed on your screen confirmation receipt.',
    keywords: ['docket id', 'reference number', 'docket', 'receipt', 'sms', 'number'],
    display_order: 7,
    helpful_count: 320,
    unhelpful_count: 4,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-108',
    category: 'Complaint Tracking',
    question: 'Can I reopen a closed complaint if I am dissatisfied with the resolution quality?',
    answer: 'Yes! If a complaint status is marked "Resolved" but field work is incomplete or unsatisfactory, open the Track Complaint view for that Docket ID, click "Reopen Grievance / Appeal", attach fresh photo proof, and specify reasons. Reopened complaints are directly escalated to the Zonal Executive Engineer.',
    keywords: ['reopen', 'dissatisfied', 'appeal', 'unsatisfied', 'not fixed', 'quality', 'escalate', 'again'],
    display_order: 8,
    helpful_count: 490,
    unhelpful_count: 18,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-109',
    category: 'Citizen Charter Services',
    question: 'What is the GVMC Citizen Charter?',
    answer: 'The GVMC Citizen Charter is a statutory legal mandate issued under the Andhra Pradesh Municipal Corporations Act. It guarantees binding time limits (SLAs) for 45+ municipal services, detailing officer responsibilities, public service commitments, and legal rights of citizens.',
    keywords: ['citizen charter', 'charter', 'gvmc', 'guarantee', 'rules', 'sla', 'law', 'rights', 'ap govt'],
    display_order: 9,
    helpful_count: 530,
    unhelpful_count: 8,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-110',
    category: 'SLA & Service Timelines',
    question: 'What are the statutory SLA resolution time limits for major services?',
    answer: 'Statutory resolution timeframes vary by category: Hazardous Manholes/Pipe burst: 24 hours; Street Lights: 24 hours; Garbage clearance: 24-48 hours; Road Potholes: 48-72 hours; Birth/Death Certificates: 72 hours; Major Drainage Engineering: 7 days.',
    keywords: ['sla', 'timelines', 'hours', 'time limit', 'resolution time', 'duration', 'days', 'how long'],
    display_order: 10,
    helpful_count: 580,
    unhelpful_count: 11,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-111',
    category: 'SLA & Service Timelines',
    question: 'What happens when an officer fails to resolve a complaint within the SLA limit?',
    answer: 'When a complaint exceeds its statutory SLA countdown without resolution, the CCMS system automatically triggers a Red SLA Breach Alert. The docket escalates automatically to the Zonal Supervisor, Deputy Commissioner, and Commissioner Executive Dashboard for administrative audit.',
    keywords: ['sla breach', 'escalation', 'delay', 'overdue', 'red alert', 'commissioner', 'supervisor', 'late'],
    display_order: 11,
    helpful_count: 470,
    unhelpful_count: 7,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-112',
    category: 'Notifications',
    question: 'How will I receive updates regarding my complaint progress?',
    answer: 'You receive instant multi-channel alerts via SMS, Email, WhatsApp, and in-app portal notifications at 5 key stages: Registration, Officer Assignment, Site Inspection, Resolution Completion, and Feedback Rating Request.',
    keywords: ['notifications', 'updates', 'sms', 'email', 'whatsapp', 'alerts', 'message', 'text'],
    display_order: 12,
    helpful_count: 360,
    unhelpful_count: 5,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-113',
    category: 'Notifications',
    question: 'How do I enable or disable WhatsApp and SMS alert preferences?',
    answer: 'Go to "My Profile" > "Notification Settings" tab. Toggle the switches for SMS Alerts, WhatsApp Messages, or Email Advisories, then click "Save Preferences".',
    keywords: ['whatsapp', 'sms settings', 'toggle', 'preferences', 'enable', 'disable', 'stop sms'],
    display_order: 13,
    helpful_count: 210,
    unhelpful_count: 9,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-114',
    category: 'Account & Login',
    question: 'How do I change my password or update profile details?',
    answer: 'Log in to your CCMS account, click on "My Profile" in the top header menu, select the "Security & Password" tab, type your current password followed by your new password, and click "Update Password". You can also update your mobile number and Ward address under "Personal Details".',
    keywords: ['change password', 'reset password', 'security', 'account', 'profile', 'edit profile', 'update details'],
    display_order: 14,
    helpful_count: 330,
    unhelpful_count: 10,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-115',
    category: 'Account & Login',
    question: 'What should I do if I forget my login password or username?',
    answer: 'Click "Sign In" on the top header, select "Forgot Password", enter your registered Mobile Number or Citizen Aadhaar ID. A 6-digit OTP will be dispatched via SMS to authenticate your identity and allow password resetting.',
    keywords: ['forgot password', 'reset', 'otp', 'mobile', 'login help', 'aadhaar', 'username', 'unlock'],
    display_order: 15,
    helpful_count: 410,
    unhelpful_count: 8,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-116',
    category: 'Technical Support',
    question: 'What should I do if photo or document uploading fails?',
    answer: 'Ensure your uploaded image file format is JPG, PNG, or WEBP, and file size does not exceed 5 MB per photo. If uploading on mobile devices, grant camera/storage browser permissions when prompted.',
    keywords: ['photo upload', 'image error', 'file size', 'attachment', 'camera', 'upload failed', '5mb'],
    display_order: 16,
    helpful_count: 270,
    unhelpful_count: 21,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-117',
    category: 'Technical Support',
    question: 'What browser versions and mobile platforms support the CCMS portal?',
    answer: 'CCMS is fully responsive and optimized for modern web browsers including Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, and Android/iOS mobile web browsers.',
    keywords: ['browser', 'chrome', 'mobile app', 'safari', 'compatibility', 'technical', 'device'],
    display_order: 17,
    helpful_count: 180,
    unhelpful_count: 3,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-118',
    category: 'General Questions',
    question: 'How do I contact GVMC support, citizen help desk, or 1913 hotline?',
    answer: 'Call 24x7 Toll-Free Helpline 1913 or 0891-2868686. Email support-ccms@gvmc.gov.in or visit GVMC Central Command Center, Tenneti Bhavan, Beach Road, Visakhapatnam (Mon-Sat, 10 AM - 5 PM).',
    keywords: ['contact', 'support', 'help desk', 'helpline', 'phone', '1913', 'email', 'address', 'tenneti bhavan', 'office hours'],
    display_order: 18,
    helpful_count: 640,
    unhelpful_count: 9,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-119',
    category: 'General Questions',
    question: 'Can I lodge a complaint without logging into an account?',
    answer: 'Yes! Guest citizens can lodge complaints directly by providing their name, mobile number, Ward area, and landmark. However, creating a citizen account enables viewing past complaint history and saved profile details.',
    keywords: ['guest', 'without login', 'anonymous', 'no account', 'register without login', 'public'],
    display_order: 19,
    helpful_count: 390,
    unhelpful_count: 11,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  },
  {
    faq_id: 'FAQ-120',
    category: 'Reports & Analytics',
    question: 'How can I view Ward-wise performance ranks and SLA compliance reports?',
    answer: 'Navigate to "Citizen Charter Directory" or "Reports & Analytics" in the main menu to view live Ward performance scores, total resolved dockets, average resolution hours, and officer compliance league tables.',
    keywords: ['reports', 'analytics', 'ward rank', 'performance', 'stats', 'compliance score', 'league table', 'data'],
    display_order: 20,
    helpful_count: 280,
    unhelpful_count: 6,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-07-01T00:00:00Z'
  }
];

export const videoGuidesDatabase: VideoGuide[] = [
  {
    id: 'VID-01',
    title: 'How to Register a Complaint on CCMS',
    description: 'A step-by-step video guide explaining department selection, landmark entry, geo-tagging, and docket creation.',
    duration: '2 mins 30 secs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=600&q=80',
    category: 'Complaint Registration',
    steps: [
      'Click "Lodge Grievance" on the top navigation bar',
      'Select Municipal Department & Ward Number',
      'Describe the issue & upload clear photographs',
      'Click Submit to receive Docket ID via SMS'
    ]
  },
  {
    id: 'VID-02',
    title: 'How to Track Complaint & SLA Countdown',
    description: 'Learn how to enter Docket ID, view field inspector progress logs, and track statutory SLA deadlines.',
    duration: '1 min 45 secs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    category: 'Complaint Tracking',
    steps: [
      'Open "Track Complaint SLA" tab',
      'Enter Docket ID (e.g., GVMC-2026-89412)',
      'View real-time timeline & designated Officer contact info',
      'Submit citizen satisfaction rating after resolution'
    ]
  },
  {
    id: 'VID-03',
    title: 'How to Update Profile & Preferences',
    description: 'Manage your personal details, registered address, Ward preferences, and notification alert channels.',
    duration: '2 mins 10 secs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=600&q=80',
    category: 'Account & Login',
    steps: [
      'Navigate to "My Profile"',
      'Update name, phone number, and Ward secretarial area',
      'Customize SMS, Email, and WhatsApp notification toggles',
      'Save changes to receive instant local advisories'
    ]
  },
  {
    id: 'VID-04',
    title: 'Understanding Citizen Charter & Statutory SLA',
    description: 'An educational breakdown of municipal rules, statutory guarantee laws, and automatic escalation pathways.',
    duration: '3 mins 15 secs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
    category: 'Citizen Charter Services',
    steps: [
      'Access "Citizen Charter Directory"',
      'Search binding SLA hours by department rule',
      'Understand statutory breach escalation mechanics',
      'Know your rights as a GVMC municipal citizen'
    ]
  }
];

export const supportContactsDatabase: SupportContact[] = [
  {
    type: 'helpline',
    title: '24/7 Toll-Free Citizen Helpline',
    value: '1913 / 0891-2868686',
    subtext: 'Free toll-free dialer for municipal complaints & emergency dispatches',
    iconName: 'Phone',
    actionUrl: 'tel:1913'
  },
  {
    type: 'email',
    title: 'Official Email Support',
    value: 'support-ccms@gvmc.gov.in',
    subtext: 'Guaranteed response within 24 working hours',
    iconName: 'Mail',
    actionUrl: 'mailto:support-ccms@gvmc.gov.in'
  },
  {
    type: 'helpdesk',
    title: 'GVMC Central Command Center',
    value: 'Tenneti Bhavan, Beach Road, Visakhapatnam - 530002',
    subtext: 'Physical citizen help desk & Grievance Secretarial Cell',
    iconName: 'Building2'
  },
  {
    type: 'hours',
    title: 'Help Desk Office Hours',
    value: 'Mon - Sat: 10:00 AM - 05:00 PM IST',
    subtext: 'Online portal & 1913 hotline operate 24/7 without interruption',
    iconName: 'Clock'
  }
];

export const faqFeedbackStore: FAQFeedback[] = [
  {
    feedback_id: 'FBD-1001',
    user_id: 'USR-CIT-1001',
    user_role: 'citizen',
    faq_id: 'FAQ-101',
    is_helpful: true,
    comments: 'Very clear instructions on how to lodge a water pipeline leakage grievance.',
    submitted_at: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];
