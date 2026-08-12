import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  HelpCircle,
  Phone,
  Mail,
  Building2,
  Clock,
  Play,
  ThumbsUp,
  ThumbsDown,
  FileText,
  UserCheck,
  ShieldCheck,
  Bell,
  BarChart3,
  Wrench,
  AlertTriangle,
  ExternalLink,
  X,
  CheckCircle2,
  Send,
  MessageSquare,
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';
import { UserProfile } from '../../types/auth';
import { FAQItem, FAQCategoryType, VideoGuide, SupportContact } from '../../types/faq';

interface HelpFAQProps {
  currentUser?: UserProfile | null;
  onNavigateToTab?: (tab: string) => void;
  onNavigateToTrack?: (id?: string) => void;
}

const CATEGORIES_CONFIG: {
  id: FAQCategoryType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}[] = [
  {
    id: 'Complaint Registration',
    title: 'Complaint Registration',
    description: 'Guidelines on lodging new grievances & uploading photo proof',
    icon: FileText,
    color: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'Complaint Tracking',
    title: 'Complaint Tracking',
    description: 'Track Docket IDs, assigned AE details, and resolution stages',
    icon: Search,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'Citizen Charter Services',
    title: 'Citizen Charter Services',
    description: 'Statutory rules, municipal guarantees, and service rights',
    icon: ShieldCheck,
    color: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  {
    id: 'SLA & Service Timelines',
    title: 'SLA & Service Timelines',
    description: 'Legal resolution limits, escalation matrix & red alerts',
    icon: Clock,
    color: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'Account & Login',
    title: 'Account & Login',
    description: 'Password reset, profile edits, Aadhaar OTP authentication',
    icon: UserCheck,
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  {
    id: 'Notifications',
    title: 'Notifications',
    description: 'SMS, WhatsApp, Email alerts & frequency preferences',
    icon: Bell,
    color: 'bg-rose-50 text-rose-700 border-rose-200'
  },
  {
    id: 'Reports & Analytics',
    title: 'Reports & Analytics',
    description: 'Ward performance indices, compliance charts & statistics',
    icon: BarChart3,
    color: 'bg-cyan-50 text-cyan-700 border-cyan-200'
  },
  {
    id: 'Technical Support',
    title: 'Technical Support',
    description: 'Photo upload issues, browser cache & app error resolution',
    icon: Wrench,
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    id: 'General Questions',
    title: 'General Questions',
    description: 'Office timings, help desk locations & emergency hotlines',
    icon: HelpCircle,
    color: 'bg-teal-50 text-teal-700 border-teal-200'
  }
];

export const HelpFAQ: React.FC<HelpFAQProps> = ({
  currentUser,
  onNavigateToTab,
  onNavigateToTrack
}) => {
  // State
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('FAQ-101'); // open first by default

  // Video modal state
  const [activeVideo, setActiveVideo] = useState<VideoGuide | null>(null);

  // Emergency contact modal state
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);

  // Page feedback state
  const [pageHelpful, setPageHelpful] = useState<boolean | null>(null);
  const [feedbackComments, setFeedbackComments] = useState<string>('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const [feedbackSubmitting, setFeedbackSubmitting] = useState<boolean>(false);

  // Individual FAQ item helpful rating tracker
  const [ratedFaqs, setRatedFaqs] = useState<Record<string, 'helpful' | 'unhelpful'>>({});

  // Fetch FAQs from REST API
  useEffect(() => {
    fetchFaqs();
  }, [selectedCategory, searchQuery]);

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (searchQuery.trim()) params.append('q', searchQuery.trim());

      const res = await fetch(`/api/faq?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setFaqs(data.faqs);
        if (searchQuery.trim() && data.faqs.length > 0) {
          setExpandedFaqId(data.faqs[0].faq_id);
        }
      }
    } catch (err) {
      console.error('Failed to load FAQs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Video guides data
  const videoGuides: VideoGuide[] = [
    {
      id: 'VID-01',
      title: 'How to Register a Complaint',
      description: 'Step-by-step video guide explaining department selection, landmark entry, photo proof uploading, and instant Docket generation.',
      duration: '2m 30s',
      thumbnailUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=600&q=80',
      category: 'Complaint Registration',
      steps: [
        'Navigate to "Lodge Grievance" in top navigation bar',
        'Select Municipal Department & Ward Secretarial office',
        'Provide landmark description & photo proof',
        'Submit to receive 14-character Docket ID via SMS'
      ]
    },
    {
      id: 'VID-02',
      title: 'How to Track Complaint & SLA Countdown',
      description: 'Learn how to enter Docket ID, inspect field inspector progress logs, and track legal SLA countdown hours.',
      duration: '1m 45s',
      thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      category: 'Complaint Tracking',
      steps: [
        'Open "Track Complaint SLA" tab',
        'Enter Docket ID (e.g. GVMC-2026-89412)',
        'Check assigned Assistant Engineer contact info',
        'Rate officer performance upon job completion'
      ]
    },
    {
      id: 'VID-03',
      title: 'How to Update Profile & Contact Preferences',
      description: 'Manage your registered citizen profile, Ward area selection, password credentials, and SMS/WhatsApp toggles.',
      duration: '2m 10s',
      thumbnailUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=600&q=80',
      category: 'Account & Login',
      steps: [
        'Click on "My Profile" in header menu',
        'Edit mobile number or residential Ward',
        'Configure SMS and WhatsApp alert channels',
        'Save settings to update central database'
      ]
    },
    {
      id: 'VID-04',
      title: 'Understanding Citizen Charter Guarantees',
      description: 'An educational breakdown of statutory municipal laws, binding resolution timeframes, and escalation rules.',
      duration: '3m 15s',
      thumbnailUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
      category: 'Citizen Charter Services',
      steps: [
        'Access "Citizen Charter Directory"',
        'Review department SLA hours (e.g. 24 hrs for Water leakage)',
        'Understand red alert automatic escalation paths',
        'Know your rights as a GVMC municipal citizen'
      ]
    }
  ];

  // Handle individual FAQ rating submission
  const handleFaqRating = async (faqId: string, isHelpful: boolean) => {
    try {
      setRatedFaqs(prev => ({ ...prev, [faqId]: isHelpful ? 'helpful' : 'unhelpful' }));
      await fetch('/api/faq/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser?.id || 'USR-CIT-1001',
          user_role: currentUser?.role || 'citizen',
          faq_id: faqId,
          is_helpful: isHelpful
        })
      });

      // Update local count
      setFaqs(prev =>
        prev.map(f => {
          if (f.faq_id === faqId) {
            return {
              ...f,
              helpful_count: isHelpful ? (f.helpful_count || 0) + 1 : f.helpful_count,
              unhelpful_count: !isHelpful ? (f.unhelpful_count || 0) + 1 : f.unhelpful_count
            };
          }
          return f;
        })
      );
    } catch (err) {
      console.error('Failed to record rating:', err);
    }
  };

  // Handle Page Level Feedback Submission
  const handlePageFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pageHelpful === null) return;

    setFeedbackSubmitting(true);
    try {
      const res = await fetch('/api/faq/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser?.id || 'USR-CIT-1001',
          user_role: currentUser?.role || 'citizen',
          is_helpful: pageHelpful,
          comments: feedbackComments
        })
      });
      const data = await res.json();
      if (data.success) {
        setFeedbackSubmitted(true);
      }
    } catch (err) {
      console.error('Failed to submit page feedback:', err);
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      {/* HEADER SECTION WITH AP GOVT & GVMC BRANDING */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white shadow-md border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-blue-950 rounded-xl shadow-md flex items-center justify-center font-bold shrink-0">
                <Building2 className="w-6 h-6 text-[#0B3D91]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-amber-300 font-bold flex items-center gap-1.5">
                  <span>Government of Andhra Pradesh</span>
                  <span>•</span>
                  <span>GVMC Visakhapatnam</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-0.5">
                  Help & Frequently Asked Questions (FAQ)
                </h1>
                <p className="text-sm text-blue-100 mt-1">
                  Citizen Charter Monitoring System (CCMS) — Statutory Support & Assistance Portal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-blue-900/60 backdrop-blur-sm border border-blue-700/50 rounded-lg px-3.5 py-2 text-xs text-blue-100 shrink-0">
              <div className="w-8 h-8 bg-amber-400 text-blue-950 rounded-lg flex items-center justify-center font-bold shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-white">24/7 Helpline: 1913</div>
                <div className="text-amber-300">Mon-Sat: 10:00 AM - 05:00 PM IST</div>
              </div>
            </div>
          </div>

          {/* BREADCRUMB */}
          <div className="flex items-center text-xs text-blue-200 mt-6 pt-3 border-t border-blue-800/60 font-medium">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              Dashboard
            </button>
            <span className="mx-2 text-blue-400">&gt;</span>
            <span className="text-amber-300 font-semibold">Help & FAQ</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {/* PROMINENT SEARCH BAR SECTION */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-50 rounded-full blur-2xl pointer-events-none" />
          <div className="max-w-3xl mx-auto text-center space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 border border-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Instant Portal Support & Search
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              How can we help you today?
            </h2>
            <p className="text-sm text-slate-600">
              Search answers regarding complaint registration, SLA tracking, Citizen Charter rules, or contact details.
            </p>

            <div className="relative mt-4">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs, services, complaints, or help topics..."
                className="block w-full pl-11 pr-10 py-3.5 border-2 border-slate-300 rounded-xl leading-5 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-700 focus:ring-4 focus:ring-blue-100 text-sm font-medium shadow-inner transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Popular Searches:</span>
              {['Register Complaint', 'Track SLA Status', 'Water Supply Leakage', 'Password Reset', '1913 Helpline'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 text-slate-600 rounded-md transition-colors border border-slate-200"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* QUICK ACTION CARDS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Quick Assistance Actions
            </h2>
            <span className="text-xs text-slate-500 font-medium">Direct Portal Navigation</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition-all text-left group flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-blue-900 transition-colors">
                  Register Complaint
                </div>
                <div className="text-xs text-slate-500 mt-1">Lodge new municipal grievance</div>
              </div>
            </button>

            <button
              onClick={() => onNavigateToTrack && onNavigateToTrack()}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all text-left group flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-emerald-900 transition-colors">
                  Track Complaint
                </div>
                <div className="text-xs text-slate-500 mt-1">Check SLA countdown status</div>
              </div>
            </button>

            <button
              onClick={() => onNavigateToTab && onNavigateToTab('charter')}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-purple-400 transition-all text-left group flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-900 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-purple-900 transition-colors">
                  View Citizen Charter
                </div>
                <div className="text-xs text-slate-500 mt-1">Statutory resolution limits</div>
              </div>
            </button>

            <a
              href="#contact-support"
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-400 transition-all text-left group flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-amber-900 transition-colors">
                  Contact Support
                </div>
                <div className="text-xs text-slate-500 mt-1">Helpline 1913 & GVMC Desk</div>
              </div>
            </a>

            <button
              onClick={() => setShowEmergencyModal(true)}
              className="bg-red-50 p-4 rounded-xl border border-red-200 shadow-sm hover:shadow-md hover:border-red-400 transition-all text-left group flex flex-col justify-between col-span-2 sm:col-span-1"
            >
              <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="font-bold text-red-950 text-sm group-hover:text-red-700 transition-colors">
                  Emergency Contacts
                </div>
                <div className="text-xs text-red-800 mt-1">Disaster, Water & Fire lines</div>
              </div>
            </button>
          </div>
        </div>

        {/* FAQ CATEGORIES GRID */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-900" />
              Browse FAQ Categories
            </h2>
            <div className="flex items-center gap-2">
              {selectedCategory !== 'All' && (
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="text-xs font-semibold text-blue-900 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Show All Categories
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES_CONFIG.map((cat) => {
              const IconComp = cat.icon;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`p-5 rounded-xl border text-left transition-all relative overflow-hidden flex items-start gap-4 ${
                    isSelected
                      ? 'bg-blue-950 text-white border-blue-950 shadow-md ring-2 ring-amber-400'
                      : 'bg-white hover:bg-slate-50 border-slate-200 shadow-sm hover:shadow'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border ${
                      isSelected ? 'bg-amber-500 text-blue-950 border-amber-400' : cat.color
                    }`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`font-bold text-sm truncate ${
                          isSelected ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {cat.title}
                      </h3>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 ml-1" />
                      )}
                    </div>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        isSelected ? 'text-blue-200' : 'text-slate-500'
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ ACCORDION LIST SECTION */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-blue-950" />
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Showing answers for category:{' '}
                <span className="font-bold text-blue-900">{selectedCategory}</span>
                {searchQuery && (
                  <span>
                    {' '}• Filtered by query: <span className="italic font-bold text-amber-700">"{searchQuery}"</span>
                  </span>
                )}
              </p>
            </div>

            <div className="text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full font-semibold self-start sm:self-auto">
              Total Found: {faqs.length} FAQs
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-900" />
              <p className="text-sm font-medium">Fetching official CCMS FAQ answers...</p>
            </div>
          ) : faqs.length === 0 ? (
            <div className="py-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 p-6 space-y-3">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No matching FAQs found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                We couldn't find any questions matching your filter parameters. Try searching with alternative keywords or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-blue-950 text-white rounded-lg text-xs font-bold hover:bg-blue-900 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {faqs.map((item, idx) => {
                const isExpanded = expandedFaqId === item.faq_id;
                const userRating = ratedFaqs[item.faq_id];

                return (
                  <div key={item.faq_id} className="py-4 first:pt-0 last:pb-0">
                    <button
                      onClick={() => setExpandedFaqId(isExpanded ? null : item.faq_id)}
                      className="w-full text-left flex items-start justify-between gap-4 py-2 focus:outline-none group"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-950 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-400 group-hover:text-blue-950 transition-colors">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-0.5">
                            {item.category}
                          </div>
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-950 transition-colors leading-snug">
                            {item.question}
                          </h3>
                        </div>
                      </div>

                      <div className="p-1 rounded-full text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100 transition-all shrink-0">
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-blue-950' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pl-9 pr-2 space-y-4 text-sm text-slate-700 leading-relaxed border-l-2 border-amber-400 bg-amber-50/40 p-4 rounded-r-xl">
                        <div className="prose prose-slate max-w-none text-slate-800 font-medium">
                          {item.answer}
                        </div>

                        {/* KEYWORDS / TAGS */}
                        {item.keywords && item.keywords.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-amber-200/60">
                            <span className="text-xs text-slate-500 font-semibold mr-1">Topics:</span>
                            {item.keywords.map((kw, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 bg-white text-slate-600 rounded text-xs border border-slate-200"
                              >
                                #{kw}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* HELPFUL FEEDBACK ROW FOR SINGLE FAQ */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200/80 text-xs">
                          <div className="text-slate-500 flex items-center gap-3">
                            <span>Was this answer helpful?</span>
                            {userRating ? (
                              <span className="font-semibold text-emerald-800 flex items-center gap-1 bg-emerald-100 px-2 py-0.5 rounded">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Thank you for rating!
                              </span>
                            ) : (
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleFaqRating(item.faq_id, true)}
                                  className="px-2.5 py-1 bg-white hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 rounded flex items-center gap-1 text-slate-700 font-medium transition-colors cursor-pointer"
                                >
                                  <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
                                  Yes ({item.helpful_count || 0})
                                </button>
                                <button
                                  onClick={() => handleFaqRating(item.faq_id, false)}
                                  className="px-2.5 py-1 bg-white hover:bg-red-50 hover:text-red-700 border border-slate-200 rounded flex items-center gap-1 text-slate-700 font-medium transition-colors cursor-pointer"
                                >
                                  <ThumbsDown className="w-3.5 h-3.5 text-red-600" />
                                  No ({item.unhelpful_count || 0})
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="text-slate-400 font-mono text-[11px]">
                            ID: {item.faq_id} • Updated: {new Date(item.updated_at).toLocaleDateString('en-IN')}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* VIDEO TUTORIAL GUIDES */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Play className="w-5 h-5 text-red-600 fill-red-600" />
                Video Help Tutorials & Walkthroughs
              </h2>
              <p className="text-xs text-slate-500">Visual step-by-step guides for citizens and officers</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {videoGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
              >
                {/* THUMBNAIL CONTAINER */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden cursor-pointer" onClick={() => setActiveVideo(guide)}>
                  <img
                    src={guide.thumbnailUrl}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[11px] font-mono px-2 py-0.5 rounded font-semibold backdrop-blur-sm">
                    {guide.duration}
                  </div>
                  <div className="absolute top-2 left-2 bg-blue-950/80 text-amber-300 text-[10px] uppercase font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                    {guide.category}
                  </div>
                </div>

                {/* DETAILS */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-900 transition-colors leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                      {guide.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveVideo(guide)}
                    className="w-full py-2 bg-slate-100 hover:bg-blue-950 hover:text-white text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Watch Video Guide
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT SUPPORT SECTION */}
        <div id="contact-support" className="space-y-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Phone className="w-6 h-6 text-blue-950" />
                Contact Official Support
              </h2>
              <p className="text-xs text-slate-500">Reach GVMC municipal officers & citizen secretarial helpline</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-950 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-blue-900 tracking-wider">24/7 Toll-Free Hotline</div>
                <a href="tel:1913" className="text-base font-extrabold text-slate-900 hover:text-blue-900 block mt-0.5">
                  1913 / 0891-2868686
                </a>
                <p className="text-xs text-slate-500 mt-1">Free dialer for grievance registration and status inquiries</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-emerald-800 tracking-wider">Official Email Desk</div>
                <a href="mailto:support-ccms@gvmc.gov.in" className="text-sm font-extrabold text-slate-900 hover:text-emerald-800 block mt-0.5 break-all">
                  support-ccms@gvmc.gov.in
                </a>
                <p className="text-xs text-slate-500 mt-1">Written inquiries receive response within 24 working hours</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-900 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-purple-900 tracking-wider">GVMC Help Desk</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5 leading-snug">
                  Tenneti Bhavan, Beach Road, Visakhapatnam - 530002
                </div>
                <p className="text-xs text-slate-500 mt-1">Central Command & Citizen Service Secretarial Center</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-amber-900 tracking-wider">Office Hours</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">
                  Mon - Sat: 10:00 AM - 05:00 PM IST
                </div>
                <p className="text-xs text-slate-500 mt-1">Online portal & 1913 hotline operate 24x7 non-stop</p>
              </div>
            </div>
          </div>
        </div>

        {/* FEEDBACK SECTION */}
        <div className="bg-gradient-to-br from-blue-950 to-indigo-900 text-white rounded-2xl shadow-xl p-6 sm:p-8 border-b-4 border-amber-400">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center mx-auto font-bold shadow-md">
              <MessageSquare className="w-6 h-6" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Was this Help & FAQ page helpful?</h2>
              <p className="text-xs text-blue-200 mt-1">
                Your feedback helps GVMC Municipal Corporation refine statutory citizen guidance and service speed.
              </p>
            </div>

            {feedbackSubmitted ? (
              <div className="bg-emerald-800/80 border border-emerald-500 p-4 rounded-xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-amber-300 mx-auto" />
                <h3 className="font-bold text-white text-base">Feedback Submitted Successfully!</h3>
                <p className="text-xs text-emerald-100">
                  Thank you for contributing to Greater Visakhapatnam Municipal Corporation governance quality.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePageFeedbackSubmit} className="space-y-4 text-left">
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPageHelpful(true)}
                    className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 border transition-all cursor-pointer ${
                      pageHelpful === true
                        ? 'bg-emerald-600 text-white border-emerald-400 ring-2 ring-amber-400 scale-105 shadow-lg'
                        : 'bg-blue-900/80 text-blue-100 border-blue-700 hover:bg-blue-800'
                    }`}
                  >
                    <ThumbsUp className="w-5 h-5" />
                    Yes, Helpful
                  </button>

                  <button
                    type="button"
                    onClick={() => setPageHelpful(false)}
                    className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 border transition-all cursor-pointer ${
                      pageHelpful === false
                        ? 'bg-rose-600 text-white border-rose-400 ring-2 ring-amber-400 scale-105 shadow-lg'
                        : 'bg-blue-900/80 text-blue-100 border-blue-700 hover:bg-blue-800'
                    }`}
                  >
                    <ThumbsDown className="w-5 h-5" />
                    No, Needs Improvement
                  </button>
                </div>

                {pageHelpful !== null && (
                  <div className="space-y-3 bg-blue-900/50 p-4 rounded-xl border border-blue-700/60 animate-fadeIn">
                    <label className="block text-xs font-semibold text-blue-200">
                      Additional Suggestions or Feedback (Optional):
                    </label>
                    <textarea
                      rows={3}
                      value={feedbackComments}
                      onChange={(e) => setFeedbackComments(e.target.value)}
                      placeholder="Share how we can make GVMC Citizen Charter help resources clearer..."
                      className="w-full p-3 bg-slate-900/80 border border-blue-600 rounded-lg text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400"
                    />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={feedbackSubmitting}
                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold text-xs rounded-lg transition-colors flex items-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
                      >
                        {feedbackSubmitting ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        Submit Official Feedback
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* VIDEO GUIDE PREVIEW MODAL */}
      {activeVideo && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-blue-950 text-white px-6 py-4 flex items-center justify-between border-b-2 border-amber-500">
              <div className="flex items-center gap-2">
                <Play className="w-5 h-5 text-red-500 fill-red-500" />
                <h3 className="font-bold text-base">{activeVideo.title}</h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-blue-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* VIDEO PLAYER PLACEHOLDER CANVAS */}
              <div className="aspect-video bg-slate-900 rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white border border-slate-800">
                <img
                  src={activeVideo.thumbnailUrl}
                  alt={activeVideo.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative z-10 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-red-600/90 text-white flex items-center justify-center mx-auto shadow-xl ring-4 ring-white/20">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                  <div className="text-sm font-bold text-white">GVMC Official Citizen Tutorial Player</div>
                  <div className="text-xs text-amber-300 font-mono">Duration: {activeVideo.duration} • HD 1080p</div>
                </div>
              </div>

              {/* STEP BY STEP TRANSCRIPT */}
              <div>
                <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider mb-2">
                  Key Walkthrough Steps:
                </h4>
                <div className="space-y-2">
                  {activeVideo.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <span className="w-5 h-5 rounded-full bg-blue-950 text-amber-300 font-bold text-[11px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-medium pt-0.5">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                >
                  Close Video Player
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EMERGENCY CONTACTS MODAL */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-red-200">
            <div className="bg-red-700 text-white px-6 py-4 flex items-center justify-between border-b-2 border-amber-400">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-300 animate-pulse" />
                <h3 className="font-bold text-base">GVMC Emergency Municipal Hotlines</h3>
              </div>
              <button
                onClick={() => setShowEmergencyModal(false)}
                className="text-red-100 hover:text-white p-1 rounded-lg hover:bg-red-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-600">
                For urgent hazardous situations such as main water pipe bursts, major fire outbreaks, fallen high-voltage lines, or flood emergencies:
              </p>

              <div className="space-y-2.5">
                {[
                  { name: 'GVMC Citizen Control Room', phone: '1913', desc: '24/7 Municipal Emergency Dispatch' },
                  { name: 'Water Supply Emergency Cell', phone: '1800-425-0001', desc: 'Main pipeline burst & contamination' },
                  { name: 'Disaster Management Cell', phone: '0891-2560000', desc: 'Cyclone, heavy rain & landslide response' },
                  { name: 'Fire & Rescue Services', phone: '101', desc: 'Fire hazards & structural safety' },
                  { name: 'Andhra Pradesh Police Control', phone: '100 / 112', desc: 'Law & order emergency support' }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-slate-900 text-xs">{item.name}</div>
                      <div className="text-[11px] text-slate-500">{item.desc}</div>
                    </div>
                    <a
                      href={`tel:${item.phone.replace(/[^0-9]/g, '')}`}
                      className="px-3 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-bold transition-colors shrink-0 flex items-center gap-1 shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {item.phone}
                    </a>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowEmergencyModal(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                >
                  Close Emergency Modal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
