import React, { useState } from 'react';
import { CITIZEN_CHARTER_MASTER_RULES } from '../../data/gvmcData';
import { Search, Clock, FileText, IndianRupee, Shield, Info, CheckCircle2 } from 'lucide-react';

export const CitizenCharterDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', ...Array.from(new Set(CITIZEN_CHARTER_MASTER_RULES.map(r => r.category)))];

  const formatSla = (hours: number) => {
    if (hours < 24) return `${hours} Hours`;
    const days = hours / 24;
    return days === 1 ? '24 Hours (1 Day)' : `${days} Days (${hours}h)`;
  };

  const filteredRules = CITIZEN_CHARTER_MASTER_RULES.filter(rule => {
    const matchesSearch = rule.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          rule.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          rule.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || rule.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Official Banner Header */}
      <div className="bg-slate-900 text-white p-6 rounded-xl border-l-4 border-amber-500 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-4 h-4" />
            Statutory Public Service Guarantees • GVMC Visakhapatnam
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            Official GVMC Citizens Charter Directory & Response Standards
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Adopting the AP State principle of <strong className="text-amber-300">"SMART" Administration — Simple, Moral, Accountable, Responsive and Transparent</strong>.
            Mandated under the Andhra Pradesh Right to Public Services Act with strict targeted response times.
          </p>
        </div>
        <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg text-xs text-amber-300 font-medium space-y-1">
          <div>Official Toll-Free Grievance: <strong className="text-white text-sm">1913</strong></div>
          <div className="text-[10px] text-slate-400">20 Statutory Municipal Services Covered</div>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-xs flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[280px]">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Municipal Service (e.g., Trade License, Building Permission, Birth Certificate, Sanitation)..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-800 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-600">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-sm border border-slate-300 rounded px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-800"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-900" />
            Showing {filteredRules.length} Official Citizen Charter Services
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Time-Bound Delivery Mandatory under Statutory SLA
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 text-xs font-bold uppercase border-b border-slate-300">
                <th className="py-3 px-4">Service Name & Category</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Target Response Time</th>
                <th className="py-3 px-4">Designated Officer</th>
                <th className="py-3 px-4">Appellate Authority</th>
                <th className="py-3 px-4 text-right">Fee (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRules.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No services found matching search query.
                  </td>
                </tr>
              ) : (
                filteredRules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{rule.serviceName}</div>
                      <div className="text-xs text-[#0B3D91] font-semibold mt-0.5">{rule.category}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 text-xs font-medium">
                      {rule.department}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-300 font-black text-xs shadow-2xs">
                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                        {formatSla(rule.slaHours)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-slate-800">
                      {rule.designatedOfficer}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 font-medium">
                      {rule.appellateOfficer}
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-slate-900">
                      {rule.feeAmount === 0 ? (
                        <span className="text-emerald-700 text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">FREE</span>
                      ) : (
                        <span className="text-slate-900 text-xs flex items-center justify-end gap-0.5">
                          <IndianRupee className="w-3 h-3 text-slate-700" />
                          {rule.feeAmount}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
