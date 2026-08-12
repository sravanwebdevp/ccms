import React, { useState } from 'react';
import { Grievance } from '../../types/ccms';
import { GVMC_ZONES } from '../../data/gvmcData';
import { SLAIndicator } from '../common/SLAIndicator';
import { PriorityBadge } from '../common/PriorityBadge';
import { PriorityScoreCard } from '../common/PriorityScoreCard';
import { Shield, Users, AlertTriangle, CheckCircle2, Building2, TrendingUp, ArrowUpRight, ArrowRightLeft, RefreshCw, Zap } from 'lucide-react';

interface SupervisorDashboardProps {
  grievances: Grievance[];
  onReassignOfficer: (grievanceId: string, newOfficerName: string, newOfficerRole: string) => void;
}

export const SupervisorDashboard: React.FC<SupervisorDashboardProps> = ({
  grievances,
  onReassignOfficer
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [selectedGrievanceForReassign, setSelectedGrievanceForReassign] = useState<Grievance | null>(null);
  const [newOfficerName, setNewOfficerName] = useState('Sri S. Appa Rao');

  const breachedCount = grievances.filter(g => Date.now() > new Date(g.slaDueDate).getTime() || g.status === 'ESCALATED').length;
  const compliantCount = grievances.filter(g => g.status === 'RESOLVED').length;
  const totalCount = grievances.length;

  const filteredList = grievances.filter(g => {
    if (selectedZone === 'ALL') return true;
    return g.zone.includes(selectedZone);
  }).sort((a, b) => {
    const scoreA = a.priority_score ?? (a.priority === 'Emergency' ? 90 : a.priority === 'High' ? 70 : 40);
    const scoreB = b.priority_score ?? (b.priority === 'Emergency' ? 90 : b.priority === 'High' ? 70 : 40);
    return scoreB - scoreA; // Highest Priority Score first
  });

  const handleReassignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGrievanceForReassign) return;

    onReassignOfficer(
      selectedGrievanceForReassign.id,
      newOfficerName,
      `${newOfficerName} (Reassigned by Zonal Supervisor)`
    );

    setSelectedGrievanceForReassign(null);
  };

  return (
    <div className="space-y-6">
      {/* Supervisor Header */}
      <div className="bg-slate-900 text-white p-6 rounded-lg border-l-4 border-amber-500 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            Zonal Supervision & SLA Compliance Center
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Multi-Ward Performance & Workload Reallocation
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Monitoring 98 Wards across 6 GVMC Zones for Andhra Pradesh Citizen Charter Act Enforcement.
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-3 rounded text-xs space-y-1">
          <div className="text-slate-400">Zonal SLA Compliance Rate:</div>
          <div className="text-2xl font-bold text-emerald-400">
            {Math.round(((totalCount - breachedCount) / Math.max(1, totalCount)) * 1000) / 10}%
          </div>
        </div>
      </div>

      {/* Zone Performance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {GVMC_ZONES.map((zone) => (
          <div
            key={zone.zoneId}
            onClick={() => setSelectedZone(zone.zoneName.split(' ')[0])}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${
              selectedZone !== 'ALL' && zone.zoneName.includes(selectedZone)
                ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                : 'bg-white text-slate-800 border-slate-300 hover:border-blue-800'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
              {zone.zoneId}
            </div>
            <div className="font-bold text-xs truncate mt-1">
              {zone.zoneName}
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200/40 flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">SLA Rate:</span>
              <strong className={zone.slaCompliantPercentage >= 93 ? 'text-emerald-600' : 'text-amber-600'}>
                {zone.slaCompliantPercentage}%
              </strong>
            </div>
          </div>
        ))}
      </div>

      {/* Main SLA Breaches & Overdue Oversight Table */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden space-y-4">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap justify-between items-center gap-3">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            Zonal Complaints & Reassignment Management ({filteredList.length})
          </h3>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-600 font-semibold">Filter Zone:</span>
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="border border-slate-300 rounded px-2.5 py-1 text-xs bg-white font-medium"
            >
              <option value="ALL">All 6 GVMC Zones</option>
              <option value="Zone 1">Zone 1 - Madhurawada</option>
              <option value="Zone 2">Zone 2 - Central</option>
              <option value="Zone 3">Zone 3 - Suryabagh</option>
              <option value="Zone 4">Zone 4 - Gajuwaka</option>
              <option value="Zone 5">Zone 5 - Gopalapatnam</option>
              <option value="Zone 6">Zone 6 - Anakapalle</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold uppercase border-b border-slate-300">
                <th className="py-3 px-4">Grievance ID & Ward</th>
                <th className="py-3 px-4">Category & Details</th>
                <th className="py-3 px-4">Priority Score</th>
                <th className="py-3 px-4">Designated Officer</th>
                <th className="py-3 px-4">SLA Compliance Timer</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No complaints found for the selected zone.
                  </td>
                </tr>
              ) : (
                filteredList.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-blue-900 block">{g.id}</span>
                      <span className="text-[11px] text-slate-600 font-medium">Ward {g.wardNo} | {g.zone}</span>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-bold text-slate-900">{g.category}</div>
                      <div className="text-slate-600 truncate">{g.description}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <PriorityBadge score={g.priority_score} level={g.priority_level || g.priority} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      <div>{g.assignedOfficerName}</div>
                      <div className="text-[10px] text-slate-500">{g.department}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <SLAIndicator
                        slaHours={g.slaHours}
                        createdAt={g.createdAt}
                        slaDueDate={g.slaDueDate}
                        status={g.status}
                        showTimerDetail={false}
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedGrievanceForReassign(g)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded text-[11px] inline-flex items-center gap-1"
                      >
                        <ArrowRightLeft className="w-3 h-3 text-amber-400" />
                        Priority & Reassign
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reassign Officer Modal */}
      {selectedGrievanceForReassign && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-lg border-2 border-amber-500 shadow-xl overflow-hidden space-y-4 my-8">
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-400 font-mono font-bold">{selectedGrievanceForReassign.id}</span>
                <h3 className="font-bold text-sm">Supervisor Priority Evaluation & Workload Reassignment</h3>
              </div>
              <button
                onClick={() => setSelectedGrievanceForReassign(null)}
                className="text-slate-300 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="px-6 pt-2">
              <PriorityScoreCard
                grievance={selectedGrievanceForReassign}
                userRole="supervisor"
                onPriorityRecalculated={(updated) => setSelectedGrievanceForReassign(updated)}
              />
            </div>

            <form onSubmit={handleReassignSubmit} className="p-6 space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-slate-500">Currently Assigned To:</div>
                <strong className="text-slate-900 text-sm block">{selectedGrievanceForReassign.assignedOfficerName}</strong>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Select Alternate Officer in Ward / Zone</label>
                <select
                  value={newOfficerName}
                  onChange={(e) => setNewOfficerName(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded bg-white text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-900"
                >
                  <option value="Sri S. Appa Rao">Sri S. Appa Rao (AEE Electrical)</option>
                  <option value="Sri M. Ramesh Babu">Sri M. Ramesh Babu (AE Water Works)</option>
                  <option value="Sri Ch. Nookaraju">Sri Ch. Nookaraju (Sanitary Inspector)</option>
                  <option value="Sri D. Bangarraju">Sri D. Bangarraju (AE Civil)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedGrievanceForReassign(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded shadow-xs"
                >
                  Confirm Reassignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
