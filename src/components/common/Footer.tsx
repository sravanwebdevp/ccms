import React from 'react';
import { Building2, ShieldCheck, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-amber-600 mt-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Corporation Info */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-10 h-10 bg-blue-950 rounded border border-amber-500/50 flex items-center justify-center text-amber-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm leading-tight text-white">
                GREATER VISAKHAPATNAM
              </div>
              <div className="text-xs text-amber-400 font-medium">
                MUNICIPAL CORPORATION (GVMC)
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            CCMS is the official Citizen Charter Monitoring and SLA Enforcement portal of GVMC, Government of Andhra Pradesh. Mandated under AP Right to Public Services Act.
          </p>
          <div className="pt-2 text-xs text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>GVMC Main Office, Tenneti Bhavan, Asilmetta, Visakhapatnam - 530002</span>
          </div>
        </div>

        {/* Col 2: Important Portals */}
        <div>
          <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-3 border-b border-slate-800 pb-1.5 text-amber-400">
            Government Portals
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>
              <a href="https://ap.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-300 flex items-center gap-1">
                <ExternalLink className="w-3 h-3 text-slate-500" /> AP Government Official Portal
              </a>
            </li>
            <li>
              <a href="https://gvmc.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-300 flex items-center gap-1">
                <ExternalLink className="w-3 h-3 text-slate-500" /> GVMC Official Web Portal
              </a>
            </li>
            <li>
              <a href="https://meeseva.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-300 flex items-center gap-1">
                <ExternalLink className="w-3 h-3 text-slate-500" /> MeeSeva Citizen Services AP
              </a>
            </li>
            <li>
              <a href="https://spandana.ap.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-300 flex items-center gap-1">
                <ExternalLink className="w-3 h-3 text-slate-500" /> Spandana Public Grievance AP
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Citizen Charter Contact */}
        <div>
          <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-3 border-b border-slate-800 pb-1.5 text-amber-400">
            Citizen Helpdesk
          </h3>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Toll Free Call Center: <strong>1913</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Alternative Helpline: <strong>1800-42500011</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Grievance Email: <strong>commissioner_gvmc@ap.gov.in</strong></span>
            </div>
            <div className="pt-2 text-[11px] text-slate-400">
              Hours: 24x7 Control Room Operating under Smart City Command Center.
            </div>
          </div>
        </div>

        {/* Col 4: Statutory Legal Info */}
        <div className="space-y-3 text-xs text-slate-400">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-3 border-b border-slate-800 pb-1.5 text-amber-400">
            Statutory & Legal
          </h3>
          <p>
            Designed and developed for Smart India Hackathon (SIH) under Government of Andhra Pradesh Municipal Digitization Standards.
          </p>
          <div className="flex items-center space-x-2 bg-slate-800 p-2 rounded border border-slate-700 text-slate-300">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>NIC Standards Compliant | ISO 27001 Certified Data Security</span>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 py-4 px-4 text-center text-xs text-slate-500 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span>
            © 2026 Greater Visakhapatnam Municipal Corporation. All Rights Reserved.
          </span>
          <span>
            Content Managed by GVMC IT Cell & Municipal Administration Department, Govt. of Andhra Pradesh.
          </span>
        </div>
      </div>
    </footer>
  );
};
