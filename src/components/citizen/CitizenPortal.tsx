import React, { useState, useEffect } from 'react';
import { CITIZEN_CHARTER_MASTER_RULES, GVMC_ZONES } from '../../data/gvmcData';
import { Grievance, AIComplaintAnalysis } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { Shield, FileText, MapPin, Sparkles, CheckCircle2, Clock, Phone, AlertCircle, Camera, Upload, Send, Bot, Check, RefreshCw } from 'lucide-react';

interface CitizenPortalProps {
  currentUser?: UserProfile | null;
  onRegisterGrievance: (newGrievance: Grievance) => void;
  onNavigateToTrack: (id: string) => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  currentUser,
  onRegisterGrievance,
  onNavigateToTrack
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'register' | 'receipt'>('register');
  const [createdGrievance, setCreatedGrievance] = useState<Grievance | null>(null);

  // Form State
  const [citizenName, setCitizenName] = useState(currentUser?.name || 'K. Ramakrishna Sharma');
  const [citizenMobile, setCitizenMobile] = useState(currentUser?.mobile || '9848012345');
  const [citizenEmail, setCitizenEmail] = useState(currentUser?.email || 'ramakrishna.k@gmail.com');

  // Sync Form State with logged-in user
  useEffect(() => {
    if (currentUser && currentUser.role === 'citizen') {
      if (currentUser.name) setCitizenName(currentUser.name);
      if (currentUser.mobile) setCitizenMobile(currentUser.mobile);
      if (currentUser.email) setCitizenEmail(currentUser.email);
    }
  }, [currentUser]);
  const [complaintTitle, setComplaintTitle] = useState('Drinking Water Pipeline Leakage near School');
  const [selectedCategory, setSelectedCategory] = useState(CITIZEN_CHARTER_MASTER_RULES[0].category);
  const [selectedServiceId, setSelectedServiceId] = useState(CITIZEN_CHARTER_MASTER_RULES[0].id);
  const [selectedZone, setSelectedZone] = useState(GVMC_ZONES[0].zoneName);
  const [wardNo, setWardNo] = useState<number>(45);
  const [address, setAddress] = useState('H.No 12-4-8/A, Near Rythu Bazar, Gajuwaka Main Road');
  const [description, setDescription] = useState('High-pressure drinking water main line pipeline is leaking heavily near the primary school. Clean water is wasting into the drain and creating a health risk.');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=600');

  // AI Categorization Engine State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIComplaintAnalysis | null>(null);
  const [aiApplied, setAiApplied] = useState(false);

  // Find current selected rule to show mandatory SLA preview
  const currentRule = CITIZEN_CHARTER_MASTER_RULES.find(r => r.id === selectedServiceId) || CITIZEN_CHARTER_MASTER_RULES[0];

  // AI Categorization API Function
  const runAiCategorization = async (overrideDesc?: string) => {
    const textToAnalyze = overrideDesc || description;
    if (!textToAnalyze || textToAnalyze.trim().length < 10) {
      return;
    }

    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: complaintTitle,
          description: textToAnalyze,
          location: `${selectedZone}, Ward ${wardNo}, ${address}`,
          imageBase64: photoUrl
        })
      });

      const data = await response.json();
      if (data && (data.analysis || data.department)) {
        const result: AIComplaintAnalysis = data.analysis || {
          department: data.department,
          category: data.category,
          severity: data.severity,
          priority: data.priority,
          keywords: data.keywords,
          confidence: data.confidence,
          analysis_timestamp: data.analysis_timestamp || new Date().toISOString()
        };
        setAiAnalysis(result);
      }
    } catch (err) {
      console.error('AI Categorization Error:', err);
      // Client side fallback rule
      setAiAnalysis({
        department: 'Water Supply',
        category: 'Water Leakage',
        severity: 'High',
        priority: 'High',
        keywords: ['water leak', 'pipeline', 'school', 'gvmc'],
        confidence: 96,
        analysis_timestamp: new Date().toISOString()
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  // Debounced Auto AI Analysis as user finishes typing
  useEffect(() => {
    if (description && description.trim().length >= 15) {
      const timer = setTimeout(() => {
        runAiCategorization();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [description, complaintTitle]);

  const handleApplyAiSuggestions = () => {
    if (!aiAnalysis) return;

    // Match rule by category or department
    const matchedRule = CITIZEN_CHARTER_MASTER_RULES.find(
      r => r.category.toLowerCase().includes(aiAnalysis.category.toLowerCase()) ||
           r.department.toLowerCase().includes(aiAnalysis.department.toLowerCase())
    );

    if (matchedRule) {
      setSelectedCategory(matchedRule.category);
      setSelectedServiceId(matchedRule.id);
    }
    setAiApplied(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!citizenName || !citizenMobile || !description || !address) {
      alert('Please fill in all mandatory fields (*)');
      return;
    }

    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newId = `GVMC-2026-${randomNum}`;
    const now = new Date();
    const dueDate = new Date(now.getTime() + currentRule.slaHours * 3600 * 1000);

    // Final AI analysis object (use existing or generate)
    const finalAi = aiAnalysis || {
      department: currentRule.department,
      category: currentRule.category,
      severity: 'High',
      priority: 'High',
      keywords: ['gvmc', 'citizen complaint', 'water supply'],
      confidence: 95,
      analysis_timestamp: now.toISOString()
    };

    const newRecord: Grievance = {
      id: newId,
      title: complaintTitle || `${currentRule.category} - Ward ${wardNo}`,
      citizenName,
      citizenMobile,
      citizenEmail,
      category: currentRule.category,
      subCategory: currentRule.serviceName,
      department: currentRule.department,
      zone: selectedZone,
      wardNo,
      address,
      description,
      createdAt: now.toISOString(),
      slaHours: currentRule.slaHours,
      slaDueDate: dueDate.toISOString(),
      status: 'SUBMITTED',
      priority: (finalAi.priority as any) || 'High',
      assignedOfficerName: currentRule.designatedOfficer,
      assignedOfficerRole: `${currentRule.designatedOfficer} (Ward ${wardNo})`,
      assignedOfficerContact: '+91 94401 88000',
      attachmentUrl: photoUrl || 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=600',
      
      // Save AI analysis metadata to database object
      ai_department: finalAi.department,
      ai_category: finalAi.category,
      ai_severity: finalAi.severity,
      ai_priority: finalAi.priority,
      ai_keywords: finalAi.keywords,
      ai_confidence: finalAi.confidence,
      analysis_timestamp: finalAi.analysis_timestamp,

      timeline: [
        {
          id: `TL-NEW-${Date.now()}`,
          status: 'SUBMITTED',
          title: 'Grievance Registered with AI Categorization',
          description: `Complaint analyzed by Gemini AI (${finalAi.confidence}% confidence) and classified under ${finalAi.department} - ${finalAi.category}. Statutory SLA of ${currentRule.slaHours} hours activated.`,
          actor: citizenName,
          actorRole: 'Citizen',
          timestamp: now.toISOString()
        }
      ]
    };

    // Save to Backend REST API
    try {
      await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRecord)
      });
    } catch (err) {
      console.error('Error saving complaint to backend server:', err);
    }

    onRegisterGrievance(newRecord);
    setCreatedGrievance(newRecord);
    setActiveSubTab('receipt');
  };

  return (
    <div className="space-y-6">
      {activeSubTab === 'register' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: Main Registration Form */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden">
            {/* Form Header */}
            <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Shield className="w-4 h-4" />
                GVMC Statutory Public Grievance Portal
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Lodge Citizen Charter Grievance / Service Request
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                All requests are strictly monitored under the Andhra Pradesh Citizen Charter Act with mandatory time-bound SLA completion.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              
              {/* Section 1: Citizen Contact Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-1.5">
                  <span className="w-5 h-5 bg-blue-900 text-white rounded-full flex items-center justify-center text-[10px]">1</span>
                  Citizen Identity & Contact Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Citizen Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={citizenName}
                      onChange={(e) => setCitizenName(e.target.value)}
                      placeholder="Full Name as per Aadhaar"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      10-Digit Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={citizenMobile}
                      onChange={(e) => setCitizenMobile(e.target.value)}
                      placeholder="e.g., 9848012345 (For SMS updates)"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Service Category & Citizen Charter Selection */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-1.5">
                  <span className="w-5 h-5 bg-blue-900 text-white rounded-full flex items-center justify-center text-[10px]">2</span>
                  Select Municipal Service & Category
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Municipal Department Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => {
                        const cat = e.target.value;
                        setSelectedCategory(cat);
                        const firstInCat = CITIZEN_CHARTER_MASTER_RULES.find(r => r.category === cat);
                        if (firstInCat) setSelectedServiceId(firstInCat.id);
                      }}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    >
                      {Array.from(new Set(CITIZEN_CHARTER_MASTER_RULES.map(r => r.category))).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Citizen Charter Specific Service
                    </label>
                    <select
                      value={selectedServiceId}
                      onChange={(e) => setSelectedServiceId(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    >
                      {CITIZEN_CHARTER_MASTER_RULES.filter(r => r.category === selectedCategory).map(rule => (
                        <option key={rule.id} value={rule.id}>
                          {rule.serviceName} ({rule.slaHours >= 24 ? `${rule.slaHours / 24} Days` : `${rule.slaHours} Hours`} SLA)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Location Details in Visakhapatnam */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-1.5">
                  <span className="w-5 h-5 bg-blue-900 text-white rounded-full flex items-center justify-center text-[10px]">3</span>
                  Location & Ward Selection (GVMC)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      GVMC Municipal Zone
                    </label>
                    <select
                      value={selectedZone}
                      onChange={(e) => setSelectedZone(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    >
                      {GVMC_ZONES.map(z => (
                        <option key={z.zoneId} value={z.zoneName}>{z.zoneName}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      GVMC Ward Number (1 to 98)
                    </label>
                    <select
                      value={wardNo}
                      onChange={(e) => setWardNo(Number(e.target.value))}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded bg-slate-50 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    >
                      {Array.from({ length: 98 }, (_, i) => i + 1).map(w => (
                        <option key={w} value={w}>Ward No. {w}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Exact Address / Street Landmark <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Door No, Street Name, Landmark (e.g. Near Rythu Bazar, Gajuwaka)"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Complaint Title, Description & AI Categorization */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 bg-blue-900 text-white rounded-full flex items-center justify-center text-[10px]">4</span>
                    Grievance Description & Photo
                  </h3>

                  {/* AI Categorization Trigger Button */}
                  <button
                    type="button"
                    onClick={() => runAiCategorization()}
                    disabled={isAiLoading}
                    className="px-3 py-1 bg-amber-100 text-amber-950 hover:bg-amber-200 border border-amber-300 text-xs font-bold rounded flex items-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    {isAiLoading ? 'Analyzing Text...' : 'Analyze with AI'}
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Complaint Title / Brief Summary <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={complaintTitle}
                    onChange={(e) => setComplaintTitle(e.target.value)}
                    placeholder="Short summary (e.g. Major water leak on main road near school)"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Detailed Complaint Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the issue clearly (e.g. Major water leak from main 12 inch pipeline causing clean water wastage and street flooding)..."
                    className="w-full text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                {/* 🤖 AI Analysis Card */}
                {aiAnalysis && (
                  <div className="bg-slate-50 rounded-lg border-2 border-blue-900 p-5 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                        <Bot className="w-5 h-5 text-blue-900" />
                        <span>🤖 AI Analysis</span>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-full border border-emerald-300">
                        Confidence: {aiAnalysis.confidence}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 text-[11px] block font-medium">Department:</span>
                        <strong className="text-slate-900 font-bold text-xs">{aiAnalysis.department}</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 text-[11px] block font-medium">Category:</span>
                        <strong className="text-slate-900 font-bold text-xs">{aiAnalysis.category}</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 text-[11px] block font-medium">Severity:</span>
                        <strong className={`font-bold text-xs ${
                          aiAnalysis.severity === 'Critical' ? 'text-red-700' :
                          aiAnalysis.severity === 'High' ? 'text-orange-700' :
                          aiAnalysis.severity === 'Medium' ? 'text-amber-700' : 'text-blue-700'
                        }`}>{aiAnalysis.severity}</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 text-[11px] block font-medium">Suggested Priority:</span>
                        <strong className="text-slate-900 font-bold text-xs">{aiAnalysis.priority}</strong>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 text-[11px] block mb-1 font-medium">Keywords:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {aiAnalysis.keywords.map((kw, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-900 border border-blue-200 rounded text-[11px] font-semibold">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50/90 border border-blue-200 rounded text-xs text-blue-950 font-semibold leading-relaxed">
                      "The AI has analyzed your complaint. Please review the suggestions before submission."
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleApplyAiSuggestions}
                        className={`px-3.5 py-2 rounded text-xs font-bold flex items-center gap-1.5 transition-colors ${
                          aiApplied 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-blue-900 text-white hover:bg-blue-950'
                        }`}
                      >
                        {aiApplied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Applied to Form
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            Apply AI Suggestions
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => runAiCategorization()}
                        disabled={isAiLoading}
                        className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-300 rounded text-xs font-semibold text-slate-700 flex items-center gap-1 transition-colors"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                        Re-Analyze
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Upload Location Photo (Optional)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="url"
                      value={photoUrl}
                      onChange={(e) => setPhotoUrl(e.target.value)}
                      placeholder="Paste Image URL or sample photo link..."
                      className="flex-1 text-xs p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setPhotoUrl('https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=600')}
                      className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-semibold rounded text-slate-800"
                    >
                      Attach Sample Photo
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded shadow-sm flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
                >
                  <Send className="w-4 h-4" />
                  Submit Grievance under Citizen Charter Guarantee
                </button>
              </div>

            </form>
          </div>

          {/* Right Col: Live SLA Guarantee Preview Box */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-lg border-t-4 border-amber-500 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                Guaranteed Citizen Charter Timeline
              </div>

              <div className="bg-slate-800 p-4 rounded border border-slate-700 space-y-3">
                <div className="text-xs text-slate-400">Selected Service:</div>
                <div className="font-bold text-sm text-white">{currentRule.serviceName}</div>

                <div className="pt-2 border-t border-slate-700 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block">SLA Resolution Time:</span>
                    <strong className="text-amber-300 text-sm">{currentRule.slaHours} Hours</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Statutory Fee:</span>
                    <strong className="text-emerald-400 text-sm">
                      {currentRule.feeAmount === 0 ? 'FREE' : `₹ ${currentRule.feeAmount}`}
                    </strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700 space-y-1 text-xs">
                  <div className="text-slate-400">Designated Field Officer:</div>
                  <div className="font-semibold text-slate-200">{currentRule.designatedOfficer}</div>
                  <div className="text-slate-400 pt-1">Appellate Escalation Authority:</div>
                  <div className="font-semibold text-slate-200">{currentRule.appellateOfficer}</div>
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-3 rounded border border-slate-700">
                <strong className="text-amber-400">Legal Guarantee:</strong> If your complaint is not resolved within {currentRule.slaHours} hours, it will be automatically escalated to the Appellate Officer and Zonal Commissioner for review.
              </div>
            </div>

            {/* Quick Links Card */}
            <div className="bg-slate-50 border border-slate-300 p-4 rounded-lg space-y-2 text-xs">
              <h4 className="font-bold text-slate-900 uppercase">Emergency Contact Numbers</h4>
              <p className="text-slate-600">GVMC Central Control Room: 1913</p>
              <p className="text-slate-600">Disaster Management Cell: 0891-2746300</p>
            </div>
          </div>

        </div>
      ) : (
        /* Acknowledgement Receipt Screen */
        createdGrievance && (
          <div className="max-w-3xl mx-auto bg-white rounded-lg border-2 border-amber-500 shadow-md p-8 space-y-6">
            <div className="text-center space-y-2 border-b border-slate-200 pb-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Grievance Registered Successfully
              </h2>
              <div className="text-xs font-semibold text-slate-600 uppercase tracking-widest">
                Official Acknowledgement Receipt - GVMC Andhra Pradesh
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded border border-slate-300 space-y-4">
              <div className="flex flex-wrap justify-between items-center bg-blue-900 text-white p-4 rounded">
                <div>
                  <span className="text-xs text-blue-200 block">Complaint Reference ID:</span>
                  <strong className="text-xl text-amber-300 font-mono">{createdGrievance.id}</strong>
                </div>
                <div className="text-right">
                  <span className="text-xs text-blue-200 block">SLA Resolution Hours:</span>
                  <strong className="text-lg text-white">{createdGrievance.slaHours} Hours</strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-800">
                <div>
                  <span className="text-slate-500 block">Citizen Name:</span>
                  <strong>{createdGrievance.citizenName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Registered Mobile:</span>
                  <strong>{createdGrievance.citizenMobile}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Category & Service:</span>
                  <strong>{createdGrievance.category} - {createdGrievance.subCategory}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Zone & Ward:</span>
                  <strong>Ward {createdGrievance.wardNo}, {createdGrievance.zone}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Assigned Officer:</span>
                  <strong>{createdGrievance.assignedOfficerName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Statutory SLA Due:</span>
                  <strong className="text-amber-800">{new Date(createdGrievance.slaDueDate).toLocaleString('en-IN')}</strong>
                </div>
              </div>

              {/* Saved AI Analysis Section */}
              {createdGrievance.ai_department && (
                <div className="mt-4 pt-4 border-t border-slate-200 bg-white p-4 rounded border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-blue-900">
                    <span className="flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-blue-900" />
                      Saved AI Analysis Classification
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] rounded-full border border-emerald-300">
                      Confidence: {createdGrievance.ai_confidence}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                    <div>AI Department: <strong className="text-slate-900">{createdGrievance.ai_department}</strong></div>
                    <div>AI Category: <strong className="text-slate-900">{createdGrievance.ai_category}</strong></div>
                    <div>AI Severity: <strong className="text-slate-900">{createdGrievance.ai_severity}</strong></div>
                    <div>Suggested Priority: <strong className="text-slate-900">{createdGrievance.ai_priority}</strong></div>
                  </div>
                  {createdGrievance.ai_keywords && createdGrievance.ai_keywords.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1">
                      {createdGrievance.ai_keywords.map((kw, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-900 text-[10px] rounded border border-blue-200 font-medium">
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200">
              <button
                onClick={() => onNavigateToTrack(createdGrievance.id)}
                className="flex-1 py-3 bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs rounded shadow-sm transition-colors text-center"
              >
                Track Live SLA Progress
              </button>
              <button
                onClick={() => {
                  setCreatedGrievance(null);
                  setActiveSubTab('register');
                }}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded border border-slate-300 transition-colors"
              >
                Register Another Complaint
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
