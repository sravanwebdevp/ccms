import React, { useState, useEffect } from 'react';
import { Grievance } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { SLAIndicator } from '../common/SLAIndicator';
import { PriorityBadge } from '../common/PriorityBadge';
import { PriorityScoreCard } from '../common/PriorityScoreCard';
import { Search, MapPin, Phone, User, Calendar, FileText, CheckCircle2, Clock, AlertTriangle, Star, Check, Bot, Sparkles, AlertCircle } from 'lucide-react';

interface TrackGrievanceProps {
  currentUser?: UserProfile | null;
  grievances: Grievance[];
  onAddFeedback: (grievanceId: string, rating: number, feedback: string) => void;
  initialSearchId?: string;
}

export const TrackGrievance: React.FC<TrackGrievanceProps> = ({
  currentUser,
  grievances,
  onAddFeedback,
  initialSearchId = ''
}) => {
  // Normalize and match complaints registered by this user
  const citizenMobileClean = currentUser?.mobile ? currentUser.mobile.replace(/\D/g, '').slice(-10) : '';
  const citizenEmailClean = currentUser?.email?.toLowerCase().trim() || '';
  const citizenNameClean = currentUser?.name?.toLowerCase().trim() || '';

  const userComplaints = currentUser && currentUser.role === 'citizen'
    ? grievances.filter(g => {
        const gMobileClean = g.citizenMobile.replace(/\D/g, '').slice(-10);
        const gEmailClean = g.citizenEmail?.toLowerCase().trim() || '';
        const gNameClean = g.citizenName?.toLowerCase().trim() || '';
        
        return (
          (citizenMobileClean && gMobileClean === citizenMobileClean) ||
          (citizenEmailClean && gEmailClean === citizenEmailClean) ||
          (citizenNameClean && gNameClean.includes(citizenNameClean)) ||
          (citizenNameClean && citizenNameClean.includes(gNameClean))
        );
      })
    : [];

  const getInitialSelected = () => {
    if (initialSearchId) {
      const found = grievances.find(g => g.id.toLowerCase() === initialSearchId.toLowerCase());
      if (found) return found;
    }
    if (userComplaints.length > 0) {
      return userComplaints[0];
    }
    return grievances[0] || null;
  };

  const [searchQuery, setSearchQuery] = useState(initialSearchId);
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(getInitialSelected());

  const [rating, setRating] = useState<number>(0);
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  // Sync state when initialSearchId, grievances, or user changes
  useEffect(() => {
    if (initialSearchId) {
      setSearchQuery(initialSearchId);
      const found = grievances.find(g => g.id.toLowerCase() === initialSearchId.toLowerCase());
      if (found) {
        setSelectedGrievance(found);
        setRating(found.citizenRating || 0);
        setFeedbackText(found.citizenFeedback || '');
        setFeedbackSubmitted(!!found.citizenRating);
      }
    } else if (userComplaints.length > 0) {
      // If we already have a selected grievance, check if it's still in the list or keep it
      const stillExists = selectedGrievance && grievances.some(g => g.id === selectedGrievance.id);
      if (!stillExists || !selectedGrievance) {
        setSelectedGrievance(userComplaints[0]);
        setRating(userComplaints[0].citizenRating || 0);
        setFeedbackText(userComplaints[0].citizenFeedback || '');
        setFeedbackSubmitted(!!userComplaints[0].citizenRating);
      }
    }
  }, [initialSearchId, grievances, currentUser]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const found = grievances.find(
      g => g.id.toLowerCase() === query || g.citizenMobile.replace(/\D/g, '').slice(-10).includes(query) || g.citizenMobile.includes(query)
    );

    if (found) {
      setSelectedGrievance(found);
      setRating(found.citizenRating || 0);
      setFeedbackText(found.citizenFeedback || '');
      setFeedbackSubmitted(!!found.citizenRating);
    } else {
      alert(`No grievance record found for reference: "${searchQuery}". Please check your Complaint Registration ID (e.g. GVMC-2026-89412) or Mobile Number.`);
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGrievance || rating === 0) {
      alert('Please select a star rating (1 to 5) before submitting your feedback.');
      return;
    }
    onAddFeedback(selectedGrievance.id, rating, feedbackText);
    setFeedbackSubmitted(true);
  };

  const renderGrievanceDetails = (g: Grievance) => {
    return (
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden space-y-6">
        {/* Header Summary Bar */}
        <div className="bg-slate-50 p-6 border-b border-slate-200 flex flex-wrap justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 bg-blue-900 text-white rounded">
                {g.id}
              </span>
              <span className="text-xs font-medium text-slate-600">
                Registered: {new Date(g.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-1">
              {g.category} - {g.subCategory}
            </h3>
            <div className="text-xs text-slate-600 mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
              <span>Ward {g.wardNo}, {g.zone}</span>
            </div>
          </div>

          <div className="text-right space-y-2">
            <div>
              <SLAIndicator
                slaHours={g.slaHours}
                createdAt={g.createdAt}
                slaDueDate={g.slaDueDate}
                status={g.status}
              />
            </div>
            <div className="text-xs text-slate-600 font-medium">
              Mandatory SLA: <strong>{g.slaHours} Hours</strong>
            </div>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Details & Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description Box */}
            <div className="bg-slate-50 p-4 rounded border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-900" />
                Grievance Details
              </h4>
              <p className="text-sm text-slate-800 leading-relaxed">
                {g.description}
              </p>
              <div className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                <strong>Location Address:</strong> {g.address}
              </div>
            </div>

            {/* AI Categorization Engine Insights */}
            {g.ai_department && (
              <div className="bg-slate-50 p-4 rounded border-2 border-blue-900 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider">
                    <Bot className="w-4 h-4 text-blue-900" />
                    <span>🤖 AI Categorization Engine Insights</span>
                  </div>
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full border border-emerald-300">
                    AI Confidence: {g.ai_confidence}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-slate-500 text-[11px] block">AI Department:</span>
                    <strong className="text-slate-900 font-semibold">{g.ai_department}</strong>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-slate-500 text-[11px] block">AI Category:</span>
                    <strong className="text-slate-900 font-semibold">{g.ai_category}</strong>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-slate-500 text-[11px] block">Severity Level:</span>
                    <strong className="text-slate-900 font-semibold">{g.ai_severity}</strong>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-slate-500 text-[11px] block">Suggested Priority:</span>
                    <strong className="text-slate-900 font-semibold">{g.ai_priority}</strong>
                  </div>
                </div>

                {g.ai_keywords && g.ai_keywords.length > 0 && (
                  <div>
                    <span className="text-slate-500 text-[11px] block mb-1">Extracted Keywords:</span>
                    <div className="flex flex-wrap gap-1">
                      {g.ai_keywords.map((kw, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-900 border border-blue-200 rounded text-[11px] font-medium">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* AI Complaint Prioritization Engine Score Card */}
            <PriorityScoreCard
              grievance={g}
              userRole="citizen"
              onPriorityRecalculated={(updated) => setSelectedGrievance(updated)}
            />

            {/* Photo Evidence if uploaded */}
            {g.attachmentUrl && (
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                  Uploaded Photo Evidence
                </h4>
                <img
                  src={g.attachmentUrl}
                  alt="Citizen evidence"
                  className="w-full max-h-60 object-cover rounded border border-slate-300"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* Step by Step Action Timeline */}
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-200 pb-2">
                Citizen Charter Progress Timeline
              </h4>

              <div className="relative pl-6 border-l-2 border-blue-900 space-y-6">
                {g.timeline.map((event, idx) => (
                  <div key={event.id || idx} className="relative group">
                    {/* Circle node */}
                    <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-blue-900 border-2 border-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded border border-slate-200 space-y-1">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">
                          {event.title}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {new Date(event.timestamp).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700">
                        {event.description}
                      </p>
                      <div className="text-[11px] text-slate-500 font-medium pt-1">
                        Action by: <strong>{event.actor}</strong> ({event.actorRole})
                      </div>

                      {event.proofImageUrl && (
                        <div className="pt-2">
                          <span className="text-[11px] font-bold text-emerald-800 block mb-1">
                            Verification Photo Uploaded by Field Officer:
                          </span>
                          <img
                            src={event.proofImageUrl}
                            alt="Officer resolution proof"
                            className="w-48 h-32 object-cover rounded border border-emerald-400 shadow-xs"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resolution Notes if Resolved */}
            {g.status === 'RESOLVED' && (
              <div className="bg-emerald-50 border border-emerald-300 p-4 rounded text-emerald-950 space-y-2">
                <div className="font-bold text-sm flex items-center gap-1.5 text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Grievance Marked Resolved by Field Officer
                </div>
                <p className="text-xs leading-relaxed text-emerald-900">
                  {g.resolutionNotes || 'All work completed as per GVMC Citizen Charter standards.'}
                </p>
              </div>
            )}
          </div>

          {/* Right Col: Designated Officer Info & Citizen Feedback */}
          <div className="space-y-6 border-l border-slate-200 pl-0 lg:pl-6">
            {/* Designated Officer Box */}
            <div className="bg-slate-900 text-white p-4 rounded-lg space-y-3">
              <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Assigned Designated Officer
              </h4>
              <div className="space-y-1">
                <div className="font-bold text-sm text-white">
                  {g.assignedOfficerName}
                </div>
                <div className="text-xs text-slate-300">
                  {g.assignedOfficerRole}
                </div>
                <div className="text-xs text-slate-400">
                  Department: {g.department}
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800 text-xs flex items-center justify-between">
                <span className="text-slate-400">Official Mobile:</span>
                <a
                  href={`tel:${g.assignedOfficerContact}`}
                  className="font-bold text-amber-300 hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  {g.assignedOfficerContact}
                </a>
              </div>
            </div>

            {/* Citizen Rating / Feedback Module */}
            <div className="bg-slate-50 border border-slate-300 p-4 rounded-lg space-y-3">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Citizen Satisfaction Feedback
              </h4>

              {feedbackSubmitted || g.citizenRating ? (
                <div className="bg-white p-3 rounded border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${star <= (g.citizenRating || rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      />
                    ))}
                    <span className="font-bold text-slate-900 ml-1">
                      {(g.citizenRating || rating)} / 5 Stars
                    </span>
                  </div>
                  {g.citizenFeedback && (
                    <p className="text-slate-700 italic">
                      "{g.citizenFeedback}"
                    </p>
                  )}
                  <div className="text-emerald-700 font-bold text-[11px] flex items-center gap-1 pt-1">
                    <Check className="w-3.5 h-3.5" /> Feedback recorded in GVMC Audit Logs.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                  <p className="text-xs text-slate-600">
                    Rate the timeliness and resolution quality of this service request:
                  </p>

                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                        />
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={2}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Add comments on Officer response..."
                    className="w-full text-xs p-2 border border-slate-300 rounded focus:ring-1 focus:ring-blue-900 focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={rating === 0}
                    className="w-full py-1.5 bg-blue-900 disabled:bg-slate-300 text-white font-bold text-xs rounded hover:bg-blue-950 transition-colors cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const hasUserComplaints = userComplaints.length > 0;

  return (
    <div className="space-y-6">
      {/* Search & Header Section */}
      <div className="bg-slate-900 text-white p-6 rounded-lg border-l-4 border-amber-500 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Track Citizen Charter Grievance & SLA Timeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            {currentUser && currentUser.role === 'citizen'
              ? `Welcome back, ${currentUser.name}. Below are all grievances associated with your registered mobile/email. Click any ticket to track live SLA progress.`
              : 'Enter your unique Complaint ID (e.g., GVMC-2026-89412) or registered 10-digit mobile number to view live status.'}
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-wrap gap-3 max-w-2xl">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter Grievance ID (e.g., GVMC-2026-89412) or Mobile..."
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-800 text-white border border-slate-700 rounded focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded shadow-sm transition-colors cursor-pointer"
          >
            Track Status
          </button>
        </form>
      </div>

      {hasUserComplaints ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Left Column: List of Citizen's Complaints */}
          <div className="lg:col-span-1 bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden">
            <div className="bg-blue-900 text-white p-4 font-bold text-xs border-b border-blue-950 flex items-center justify-between uppercase tracking-wider">
              <span>My Complaints ({userComplaints.length})</span>
              <span className="text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-extrabold">Active</span>
            </div>
            <div className="divide-y divide-slate-200 max-h-[600px] overflow-y-auto">
              {userComplaints.map(g => {
                const isSelected = selectedGrievance?.id === g.id;
                return (
                  <button
                    key={g.id}
                    onClick={() => {
                      setSelectedGrievance(g);
                      setRating(g.citizenRating || 0);
                      setFeedbackText(g.citizenFeedback || '');
                      setFeedbackSubmitted(!!g.citizenRating);
                    }}
                    className={`w-full text-left p-3.5 hover:bg-slate-50 transition-colors flex flex-col gap-1.5 focus:outline-none cursor-pointer ${
                      isSelected ? 'bg-amber-50/50 border-l-4 border-amber-500' : ''
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500">{g.id}</span>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wide border ${
                        g.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        g.status === 'ESCALATED' ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' :
                        g.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {g.status}
                      </span>
                    </div>
                    <div className="font-bold text-xs text-slate-800 line-clamp-2">
                      {g.title || `${g.category} - ${g.subCategory}`}
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1">
                      <span>{new Date(g.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                      <span className="font-semibold text-slate-600">Ward {g.wardNo}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Complaint Details */}
          <div className="lg:col-span-3">
            {selectedGrievance ? renderGrievanceDetails(selectedGrievance) : (
              <div className="bg-white p-12 text-center text-slate-500 rounded border border-slate-300">
                Please select a complaint from the left sidebar list to view its real-time SLA tracking details.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Standalone view for officials or citizens with no complaints in system */
        <div>
          {selectedGrievance ? renderGrievanceDetails(selectedGrievance) : (
            <div className="bg-white p-12 text-center text-slate-500 rounded border border-slate-300 flex flex-col items-center justify-center gap-2">
              <AlertCircle className="w-10 h-10 text-slate-400" />
              <div className="font-bold text-slate-700">No Grievance Record Selected</div>
              <p className="text-xs text-slate-500 max-w-sm">
                Enter a Complaint Docket ID or registered mobile number in the search form above to retrieve and track active records.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
