import React, { useState } from 'react';
import { Grievance } from '../../types/ccms';
import { UserProfile } from '../../types/auth';
import { SLAIndicator } from '../common/SLAIndicator';
import { PriorityBadge } from '../common/PriorityBadge';
import { PriorityScoreCard } from '../common/PriorityScoreCard';
import { Shield, Clock, AlertTriangle, CheckCircle2, UserCheck, FileText, Camera, Upload, Send, Filter, MapPin, Phone, ArrowUpDown, Zap } from 'lucide-react';

interface OfficerDashboardProps {
  currentUser?: UserProfile | null;
  grievances: Grievance[];
  onUpdateStatus: (
    id: string,
    newStatus: Grievance['status'],
    notes: string,
    proofPhotoUrl?: string
  ) => void;
}

export const OfficerDashboard: React.FC<OfficerDashboardProps> = ({
  currentUser,
  grievances,
  onUpdateStatus
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [sortByPriority, setSortByPriority] = useState<boolean>(true);
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);

  // Action Form
  const [actionStatus, setActionStatus] = useState<Grievance['status']>('IN_PROGRESS');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [proofPhotoUrl, setProofPhotoUrl] = useState('');

  // Extract Officer Name cleanly for assignment filtering
  const officerNameClean = currentUser?.name ? currentUser.name.toLowerCase().trim() : 'sri m. ramesh babu';
  const myGrievances = grievances.filter(g => {
    const gOfficerClean = g.assignedOfficerName ? g.assignedOfficerName.toLowerCase().trim() : '';
    return gOfficerClean && (gOfficerClean.includes(officerNameClean) || officerNameClean.includes(gOfficerClean));
  });

  const filteredGrievances = myGrievances.filter(g => {
    if (filterStatus === 'ALL') return true;
    if (filterStatus === 'CRITICAL') {
      const score = g.priority_score ?? (g.priority === 'Emergency' ? 90 : 40);
      return score >= 81 || g.priority_level === 'Critical';
    }
    if (filterStatus === 'WARNING') {
      const remaining = (new Date(g.slaDueDate).getTime() - Date.now()) / (3600 * 1000);
      return remaining > 0 && remaining <= 6 && g.status !== 'RESOLVED';
    }
    if (filterStatus === 'BREACHED') {
      return (Date.now() > new Date(g.slaDueDate).getTime() || g.status === 'ESCALATED') && g.status !== 'RESOLVED';
    }
    return g.status === filterStatus;
  }).sort((a, b) => {
    if (sortByPriority) {
      const scoreA = a.priority_score ?? (a.priority === 'Emergency' ? 90 : a.priority === 'High' ? 70 : 40);
      const scoreB = b.priority_score ?? (b.priority === 'Emergency' ? 90 : b.priority === 'High' ? 70 : 40);
      return scoreB - scoreA;
    }
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });

  const handleOpenActionModal = (g: Grievance) => {
    setSelectedGrievance(g);
    setActionStatus(g.status === 'SUBMITTED' ? 'IN_PROGRESS' : g.status);
    setResolutionNotes(g.resolutionNotes || '');
    setProofPhotoUrl(g.resolutionPhotoUrl || '');
  };

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGrievance) return;

    if (actionStatus === 'RESOLVED' && !resolutionNotes) {
      alert('Official resolution notes are mandatory when marking a grievance as RESOLVED.');
      return;
    }

    onUpdateStatus(
      selectedGrievance.id,
      actionStatus,
      resolutionNotes,
      proofPhotoUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600'
    );

    setSelectedGrievance(null);
  };

  return (
    <div className="space-y-6">
      {/* Officer Header Card */}
      <div className="bg-slate-900 text-white p-6 rounded-lg border-l-4 border-blue-600 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <UserCheck className="w-4 h-4" />
            Field Officer Operations Workspace
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Assigned Citizen Charter Tasks & SLA Monitor
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Designated Officer: <strong>{currentUser?.name || 'Sri M. Ramesh Babu'}</strong> ({currentUser?.designation || 'Assistant Engineer, Water Works'} | {currentUser?.zone || 'Zone 4'})
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs bg-slate-800 p-3 rounded border border-slate-700">
          <div>
            <span className="text-slate-400 block">Active Tasks:</span>
            <strong className="text-white text-sm">{myGrievances.filter(g => g.status !== 'RESOLVED').length}</strong>
          </div>
          <div className="border-l border-slate-700 pl-3">
            <span className="text-slate-400 block">SLA Breached:</span>
            <strong className="text-red-400 text-sm">
              {myGrievances.filter(g => (Date.now() > new Date(g.slaDueDate).getTime() || g.status === 'ESCALATED') && g.status !== 'RESOLVED').length}
            </strong>
          </div>
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
          <Filter className="w-4 h-4 text-slate-500" />
          <span>Filter Tasks:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'ALL' ? 'bg-blue-900 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            All Tasks ({myGrievances.length})
          </button>
          <button
            onClick={() => setFilterStatus('CRITICAL')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'CRITICAL' ? 'bg-red-700 text-white font-bold' : 'bg-red-50 text-red-900 hover:bg-red-100 border border-red-300'}`}
          >
            🚨 Critical Priority
          </button>
          <button
            onClick={() => setFilterStatus('IN_PROGRESS')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'IN_PROGRESS' ? 'bg-blue-900 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            In Progress
          </button>
          <button
            onClick={() => setFilterStatus('WARNING')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'WARNING' ? 'bg-amber-600 text-white font-bold' : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300'}`}
          >
            SLA Warning (&lt;6h)
          </button>
          <button
            onClick={() => setFilterStatus('BREACHED')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'BREACHED' ? 'bg-red-700 text-white font-bold' : 'bg-red-50 text-red-900 hover:bg-red-100 border border-red-300'}`}
          >
            SLA Breached / Escalated
          </button>
          <button
            onClick={() => setFilterStatus('RESOLVED')}
            className={`px-3 py-1.5 rounded transition-all ${filterStatus === 'RESOLVED' ? 'bg-emerald-700 text-white font-bold' : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-300'}`}
          >
            Resolved ({myGrievances.filter(g => g.status === 'RESOLVED').length})
          </button>

          <button
            onClick={() => setSortByPriority(!sortByPriority)}
            className={`ml-auto px-3 py-1.5 rounded border font-bold flex items-center gap-1.5 ${
              sortByPriority ? 'bg-blue-50 text-blue-950 border-blue-400' : 'bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-blue-900" />
            <span>{sortByPriority ? 'Sorted by Priority Score (High → Low)' : 'Sorted by Date'}</span>
          </button>
        </div>
      </div>

      {/* Task Cards Grid */}
      <div className="space-y-4">
        {filteredGrievances.length === 0 ? (
          <div className="bg-white p-8 text-center text-slate-500 rounded border border-slate-300">
            No tasks found matching filter status.
          </div>
        ) : (
          filteredGrievances.map((g) => (
            <div key={g.id} className="bg-white rounded-lg border border-slate-300 shadow-xs p-5 hover:border-blue-800 transition-colors space-y-4">
              <div className="flex flex-wrap justify-between items-start gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-blue-900 text-white rounded">
                      {g.id}
                    </span>
                    <PriorityBadge score={g.priority_score} level={g.priority_level || g.priority} size="sm" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {g.category} - {g.subCategory}
                  </h3>
                  <div className="text-xs text-slate-600 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                    <span>Ward {g.wardNo}, {g.zone} | {g.address}</span>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <SLAIndicator
                    slaHours={g.slaHours}
                    createdAt={g.createdAt}
                    slaDueDate={g.slaDueDate}
                    status={g.status}
                  />
                  <div className="text-xs text-slate-500 font-medium">
                    Status: <strong className="text-slate-900 uppercase">{g.status}</strong>
                  </div>
                </div>
              </div>

              {/* Description & Citizen Info */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-xs text-slate-800 space-y-1">
                <div><strong>Citizen Detail:</strong> {g.citizenName} (<Phone className="w-3 h-3 inline text-blue-900" /> {g.citizenMobile})</div>
                <div><strong>Complaint Note:</strong> "{g.description}"</div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap justify-between items-center gap-3 border-t border-slate-200">
                <div className="text-xs text-slate-500">
                  Assigned Officer: <strong>{g.assignedOfficerName}</strong>
                </div>

                <button
                  onClick={() => handleOpenActionModal(g)}
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs rounded shadow-xs flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Priority Score & Update Resolution
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Action Portal Modal */}
      {selectedGrievance && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-lg border-2 border-blue-900 shadow-xl overflow-hidden space-y-4 my-8">
            <div className="bg-blue-950 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{selectedGrievance.id}</span>
                <h3 className="font-bold text-base">Update Citizen Charter Field Resolution</h3>
              </div>
              <button
                onClick={() => setSelectedGrievance(null)}
                className="text-slate-300 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="px-6 pt-2">
              <PriorityScoreCard
                grievance={selectedGrievance}
                userRole="officer"
                onPriorityRecalculated={(updated) => setSelectedGrievance(updated)}
              />
            </div>

            <form onSubmit={handleActionSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Select Action Status</label>
                <select
                  value={actionStatus}
                  onChange={(e) => setActionStatus(e.target.value as Grievance['status'])}
                  className="w-full p-2.5 border border-slate-300 rounded bg-slate-50 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-900"
                >
                  <option value="IN_PROGRESS">IN_PROGRESS (Work Crew Dispatched)</option>
                  <option value="INSPECTION">INSPECTION (Site Assessment Completed)</option>
                  <option value="RESOLVED">RESOLVED (Work Completed & Verified)</option>
                  <option value="ESCALATED">ESCALATE (Require Higher Authority Intervention)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Official Remarks / Work Log <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="Enter details of field inspection, materials replaced, or resolution action taken..."
                  className="w-full p-2.5 border border-slate-300 rounded focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Upload Resolution Evidence Photo URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={proofPhotoUrl}
                    onChange={(e) => setProofPhotoUrl(e.target.value)}
                    placeholder="https://... photo link of completed work"
                    className="flex-1 p-2 border border-slate-300 rounded text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setProofPhotoUrl('https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600')}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 font-semibold text-slate-800 rounded"
                  >
                    Attach Proof Photo
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedGrievance(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-950 text-white font-bold rounded shadow-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Save & Update Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
