import React, { useState, useEffect } from 'react';
import { UserRole } from '../../types/ccms';
import {
  Building2,
  Shield,
  PhoneCall,
  UserCheck,
  FileText,
  Clock,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Lock,
  Layers,
  MapPin,
  HelpCircle,
  Users,
  Award,
  Droplets,
  Trash2,
  Receipt,
  FileSpreadsheet,
  Home,
  Construction,
  Lightbulb,
  HeartPulse,
  Recycle,
  User,
  Landmark,
  Check,
  TrendingUp,
  Bell,
  Info,
  ShieldCheck,
  Zap,
  Globe,
  ArrowUp
} from 'lucide-react';

interface LandingPageProps {
  onSelectRoleLogin: (role: UserRole) => void;
  onOpenPublicCharter?: () => void;
  onOpenPublicTrack?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectRoleLogin,
  onOpenPublicCharter,
  onOpenPublicTrack
}) => {
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'top' || id === 'hero-section') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const header = document.getElementById('landing-header');
      const headerOffset = header ? header.offsetHeight + 12 : 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-[#F5F7FA] text-slate-900 font-sans selection:bg-[#0B3D91] selection:text-white flex flex-col scroll-smooth">
      
      {/* ========================================================= */}
      {/* HEADER / STICKY NAVIGATION BAR                            */}
      {/* ========================================================= */}
      <header id="landing-header" className="bg-white border-b-4 border-[#0B3D91] shadow-xs sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          
          {/* Left Branding */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-900 text-amber-400 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Building2 className="w-6 h-6" />
            </div>

            <div className="text-left border-l border-slate-300 pl-3">
              <div className="text-[10px] sm:text-xs font-black text-[#0B3D91] uppercase tracking-wider">
                Government of Andhra Pradesh
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0B3D91] leading-tight">
                Greater Visakhapatnam Municipal Corporation (GVMC)
              </div>
              <div className="text-[10px] sm:text-xs font-bold text-[#00897B] tracking-wide">
                Citizen Charter Monitoring System (CCMS)
              </div>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav aria-label="Landing Page Navigation" className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-700">
            <button 
              onClick={() => scrollToSection('top')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Citizen Services
            </button>
            <button 
              onClick={() => scrollToSection('services-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Departments
            </button>
            <button 
              onClick={() => scrollToSection('features-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('announcements-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Announcements
            </button>
            <button 
              onClick={() => scrollToSection('contact-section')}
              className="hover:text-[#0B3D91] transition-colors cursor-pointer py-1"
            >
              Contact
            </button>
          </nav>

        </div>

        {/* Sub-navigation bar for mobile/tablet screen widths */}
        <div className="lg:hidden bg-slate-100 border-t border-slate-200 px-4 py-2 overflow-x-auto scrollbar-none flex items-center gap-4 text-xs font-bold text-slate-700 whitespace-nowrap">
          <button onClick={() => scrollToSection('top')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Home</button>
          <span>•</span>
          <button onClick={() => scrollToSection('about-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">About</button>
          <span>•</span>
          <button onClick={() => scrollToSection('services-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Citizen Services</button>
          <span>•</span>
          <button onClick={() => scrollToSection('services-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Departments</button>
          <span>•</span>
          <button onClick={() => scrollToSection('features-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Features</button>
          <span>•</span>
          <button onClick={() => scrollToSection('announcements-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Announcements</button>
          <span>•</span>
          <button onClick={() => scrollToSection('contact-section')} className="hover:text-[#0B3D91] active:text-[#0B3D91] cursor-pointer">Contact</button>
        </div>
      </header>

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section id="hero-section" className="scroll-mt-28 bg-gradient-to-br from-[#0B3D91] via-[#0D47A1] to-[#00897B] text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b-2 border-amber-400">
        
        {/* Background Decorative Graphic Accents */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute left-1/3 -bottom-10 w-64 h-64 bg-amber-400/10 rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-300" />
              <span>Government of Andhra Pradesh • e-Governance Initiative</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Ensuring Transparent, Accountable & Timely Citizen Services
            </h1>

            <p className="text-xs sm:text-base text-slate-100 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Citizen Charter Monitoring System enables citizens to register and track grievances while helping GVMC monitor service delivery, SLA compliance, and departmental performance across all 98 wards of Visakhapatnam.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-citizen-btn"
                onClick={() => onSelectRoleLogin('citizen')}
                className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-lg shadow-md transition-all cursor-pointer flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
              >
                <User className="w-4 h-4 text-slate-950" />
                <span>Citizen Login</span>
              </button>

              <button
                id="hero-official-btn"
                onClick={() => onSelectRoleLogin('officer')}
                className="py-3 px-6 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-extrabold text-sm rounded-lg backdrop-blur-xs transition-all cursor-pointer flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Landmark className="w-4 h-4 text-amber-300" />
                <span>Official Login</span>
              </button>
            </div>

            {/* Statutory Key Indicators */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-white/15 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-xl font-black text-amber-300">98 Wards</div>
                <div className="text-[10px] text-slate-200 font-semibold uppercase">Visakhapatnam Zones</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl font-black text-emerald-300">24h - 72h</div>
                <div className="text-[10px] text-slate-200 font-semibold uppercase">Statutory SLA Window</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl font-black text-teal-200">100%</div>
                <div className="text-[10px] text-slate-200 font-semibold uppercase">AP RTPS Guarantee</div>
              </div>
            </div>

          </div>

          {/* Right Column: Government Digital Services Illustration Grid */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl space-y-4 text-slate-100">
              
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-300" />
                  <span className="font-extrabold text-sm text-white uppercase tracking-wide">
                    Smart Governance Hub
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 px-2 py-0.5 rounded-full font-bold">
                  24x7 Live
                </span>
              </div>

              {/* Graphic Illustration Cards Grid representing Digital Governance */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 space-y-1.5 text-center hover:bg-white/15 transition-colors">
                  <div className="w-9 h-9 bg-amber-400 text-slate-950 font-black rounded-lg flex items-center justify-center mx-auto shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="font-extrabold text-white">Citizens</div>
                  <div className="text-[10px] text-slate-200">2+ Million Residents</div>
                </div>

                <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 space-y-1.5 text-center hover:bg-white/15 transition-colors">
                  <div className="w-9 h-9 bg-teal-300 text-slate-950 font-black rounded-lg flex items-center justify-center mx-auto shadow-xs">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div className="font-extrabold text-white">Municipal Officers</div>
                  <div className="text-[10px] text-slate-200">Field Engineers & AEEs</div>
                </div>

                <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 space-y-1.5 text-center hover:bg-white/15 transition-colors">
                  <div className="w-9 h-9 bg-emerald-400 text-slate-950 font-black rounded-lg flex items-center justify-center mx-auto shadow-xs">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="font-extrabold text-white">Smart Governance</div>
                  <div className="text-[10px] text-slate-200">AI Auto-Routing</div>
                </div>

                <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 space-y-1.5 text-center hover:bg-white/15 transition-colors">
                  <div className="w-9 h-9 bg-blue-300 text-slate-950 font-black rounded-lg flex items-center justify-center mx-auto shadow-xs">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="font-extrabold text-white">Public Infrastructure</div>
                  <div className="text-[10px] text-slate-200">8 Municipal Zones</div>
                </div>

              </div>

              <div className="bg-slate-950/40 rounded-lg p-3 border border-white/10 text-[11px] text-slate-200 font-medium flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Protected under AP Right to Public Services Act statutory charter rules.</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* ABOUT SECTION                                             */}
      {/* ========================================================= */}
      <section id="about-section" className="scroll-mt-28 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-300 p-6 sm:p-10 shadow-sm space-y-6">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-black text-[#00897B] uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Overview & Objectives
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight">
              About CCMS
            </h2>
            <div className="w-16 h-1 bg-[#0B3D91] mx-auto rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto text-slate-700 text-sm sm:text-base font-medium leading-relaxed text-center space-y-4">
            <p>
              The Citizen Charter Monitoring System (CCMS) is a centralized platform that empowers citizens to access municipal services efficiently while enabling government officials to monitor service commitments, grievance resolution, and overall departmental performance.
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Built specifically for Greater Visakhapatnam Municipal Corporation (GVMC) under the directives of the Department of Municipal Administration & Urban Development, Government of Andhra Pradesh, CCMS provides end-to-end transparency with real-time statutory SLA countdowns, geo-tagged field verification, and executive monitoring.
            </p>
          </div>

          {/* Core Objectives Bullet Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-center">
              <div className="w-10 h-10 bg-blue-50 text-[#0B3D91] rounded-lg border border-blue-200 flex items-center justify-center mx-auto font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Public Service Guarantee</h3>
              <p className="text-xs text-slate-600 font-medium">Guaranteed resolution timeframes for all municipal civil services.</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-center">
              <div className="w-10 h-10 bg-teal-50 text-[#00897B] rounded-lg border border-teal-200 flex items-center justify-center mx-auto font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Real-time SLA Tracking</h3>
              <p className="text-xs text-slate-600 font-medium">Automated escalation triggers when field resolution exceeds target hours.</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-center">
              <div className="w-10 h-10 bg-amber-50 text-[#D97706] rounded-lg border border-amber-200 flex items-center justify-center mx-auto font-bold">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">Department Performance</h3>
              <p className="text-xs text-slate-600 font-medium">Ward-wise performance ranking and executive analytics for the Commissioner.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* CITIZEN SERVICES SECTION                                  */}
      {/* ========================================================= */}
      <section id="services-section" className="scroll-mt-28 py-12 sm:py-16 bg-slate-100/70 border-y border-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight">
              Citizen Services Covered Under Charter
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              GVMC guarantees time-bound delivery across key municipal public utility departments:
            </p>
          </div>

          {/* Service Cards Grid (9 Cards requested) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* 1. Water Supply */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#0B3D91] transition-colors">
              <div className="w-10 h-10 bg-blue-50 text-[#0B3D91] rounded-lg border border-blue-200 flex items-center justify-center font-bold">
                <Droplets className="w-5 h-5 text-[#0B3D91]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Water Supply</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Pipeline leaks, low pressure complaints, water tanker requests, and new tap connection approvals.</p>
              </div>
              <div className="text-[11px] font-bold text-[#0B3D91] bg-blue-50 px-2 py-1 rounded w-fit">
                SLA: 24h - 48h
              </div>
            </div>

            {/* 2. Sanitation */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#00897B] transition-colors">
              <div className="w-10 h-10 bg-teal-50 text-[#00897B] rounded-lg border border-teal-200 flex items-center justify-center font-bold">
                <Trash2 className="w-5 h-5 text-[#00897B]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Sanitation</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Garbage clearance, door-to-door waste collection issues, public toilet cleanliness, and drain desilting.</p>
              </div>
              <div className="text-[11px] font-bold text-[#00897B] bg-teal-50 px-2 py-1 rounded w-fit">
                SLA: 12h - 24h
              </div>
            </div>

            {/* 3. Property Tax */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#D97706] transition-colors">
              <div className="w-10 h-10 bg-amber-50 text-[#D97706] rounded-lg border border-amber-200 flex items-center justify-center font-bold">
                <Receipt className="w-5 h-5 text-[#D97706]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Property Tax</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Property assessment, title transfer (mutation), tax demand corrections, and digital receipt issuance.</p>
              </div>
              <div className="text-[11px] font-bold text-[#D97706] bg-amber-50 px-2 py-1 rounded w-fit">
                SLA: 7 Days
              </div>
            </div>

            {/* 4. Birth & Death Certificates */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-purple-800 transition-colors">
              <div className="w-10 h-10 bg-purple-50 text-purple-800 rounded-lg border border-purple-200 flex items-center justify-center font-bold">
                <FileSpreadsheet className="w-5 h-5 text-purple-800" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Birth & Death Certificates</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Fresh registration, certified extract copies, name corrections, and digital DigiLocker integration.</p>
              </div>
              <div className="text-[11px] font-bold text-purple-800 bg-purple-50 px-2 py-1 rounded w-fit">
                SLA: 3 - 5 Days
              </div>
            </div>

            {/* 5. Building Permissions */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#0B3D91] transition-colors">
              <div className="w-10 h-10 bg-blue-50 text-[#0B3D91] rounded-lg border border-blue-200 flex items-center justify-center font-bold">
                <Home className="w-5 h-5 text-[#0B3D91]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Building Permissions</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Layout plan approvals, occupancy certificates, setback verification, and unauthorized construction reports.</p>
              </div>
              <div className="text-[11px] font-bold text-[#0B3D91] bg-blue-50 px-2 py-1 rounded w-fit">
                SLA: 15 Days
              </div>
            </div>

            {/* 6. Roads & Drainage */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#00897B] transition-colors">
              <div className="w-10 h-10 bg-teal-50 text-[#00897B] rounded-lg border border-teal-200 flex items-center justify-center font-bold">
                <Construction className="w-5 h-5 text-[#00897B]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Roads & Drainage</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Pothole repairs, storm water drain repairs, damaged footpath restoration, and trench closing.</p>
              </div>
              <div className="text-[11px] font-bold text-[#00897B] bg-teal-50 px-2 py-1 rounded w-fit">
                SLA: 48h - 72h
              </div>
            </div>

            {/* 7. Street Lighting */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#D97706] transition-colors">
              <div className="w-10 h-10 bg-amber-50 text-[#D97706] rounded-lg border border-amber-200 flex items-center justify-center font-bold">
                <Lightbulb className="w-5 h-5 text-[#D97706]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Street Lighting</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Non-functional LED street lights, pole damage repair, timer adjustments, and dark spot illumination.</p>
              </div>
              <div className="text-[11px] font-bold text-[#D97706] bg-amber-50 px-2 py-1 rounded w-fit">
                SLA: 24 Hours
              </div>
            </div>

            {/* 8. Public Health */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-red-700 transition-colors">
              <div className="w-10 h-10 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-center justify-center font-bold">
                <HeartPulse className="w-5 h-5 text-red-700" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Public Health</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Mosquito fogging, anti-larval operations, stray animal control, and food hygiene inspections.</p>
              </div>
              <div className="text-[11px] font-bold text-red-700 bg-red-50 px-2 py-1 rounded w-fit">
                SLA: 24 Hours
              </div>
            </div>

            {/* 9. Solid Waste Management */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-3 hover:border-[#00897B] transition-colors">
              <div className="w-10 h-10 bg-emerald-50 text-[#00897B] rounded-lg border border-emerald-200 flex items-center justify-center font-bold">
                <Recycle className="w-5 h-5 text-[#00897B]" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Solid Waste Management</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">Bulk waste collection, debris removal (C&D waste), compost plant requests, and plastic ban enforcement.</p>
              </div>
              <div className="text-[11px] font-bold text-[#00897B] bg-emerald-50 px-2 py-1 rounded w-fit">
                SLA: 24h - 48h
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* FEATURES SECTION                                          */}
      {/* ========================================================= */}
      <section id="features-section" className="scroll-mt-28 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-black text-[#00897B] uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Platform Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight">
            Key Features of CCMS
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Advanced digital tools designed to ensure accountability across all levels of municipal administration.
          </p>
        </div>

        {/* Feature Cards Grid (8 Cards requested) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-blue-50 text-[#0B3D91] rounded-lg flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Register Complaint</h3>
            <p className="text-xs text-slate-600 font-medium">Lodge municipal grievances instantly with ward selection, photos, and precise location details.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-teal-50 text-[#00897B] rounded-lg flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Track Complaint Status</h3>
            <p className="text-xs text-slate-600 font-medium">Real-time status tracking using Grievance ID or registered mobile number.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-amber-50 text-[#D97706] rounded-lg flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Citizen Charter Services</h3>
            <p className="text-xs text-slate-600 font-medium">Public access to official maximum resolution timelines guaranteed under AP law.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-purple-50 text-purple-800 rounded-lg flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">SLA Monitoring</h3>
            <p className="text-xs text-slate-600 font-medium">Automated countdown timers and multi-tier escalation triggers for pending tasks.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-blue-50 text-[#0B3D91] rounded-lg flex items-center justify-center font-bold">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Department Performance</h3>
            <p className="text-xs text-slate-600 font-medium">Executive rank scorecards for engineering, sanitation, public health, and tax branches.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-teal-50 text-[#00897B] rounded-lg flex items-center justify-center font-bold">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Reports & Analytics</h3>
            <p className="text-xs text-slate-600 font-medium">Comprehensive ward-level resolution reports for weekly municipal review meetings.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-amber-50 text-[#D97706] rounded-lg flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">AI-Assisted Insights</h3>
            <p className="text-xs text-slate-600 font-medium">Automated complaint category prediction and bottleneck identification using Gemini AI.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2">
            <div className="w-9 h-9 bg-emerald-50 text-[#2E7D32] rounded-lg flex items-center justify-center font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Transparency & Accountability</h3>
            <p className="text-xs text-slate-600 font-medium">Mandatory officer photo proof upload before closing any citizen grievance.</p>
          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* WHY CHOOSE CCMS                                           */}
      {/* ========================================================= */}
      <section id="why-choose-section" className="scroll-mt-28 py-12 sm:py-16 bg-[#0B3D91] text-white border-y-2 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-black text-amber-300 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
              Pillars of Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Why Choose CCMS
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              A transformative step towards citizen-centric e-Governance in Andhra Pradesh.
            </p>
          </div>

          {/* Four Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-xl border border-white/20 space-y-3">
              <div className="w-10 h-10 bg-amber-400 text-slate-950 font-black rounded-lg flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-white">Transparent Governance</h3>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                Open tracking of resolution progress and field officer details without hidden delays.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-xl border border-white/20 space-y-3">
              <div className="w-10 h-10 bg-teal-300 text-slate-950 font-black rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-white">Faster Grievance Resolution</h3>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                Automated ward-level routing directly to designated Assistant Executive Engineers.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-xl border border-white/20 space-y-3">
              <div className="w-10 h-10 bg-emerald-300 text-slate-950 font-black rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-white">AI-Assisted Monitoring</h3>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                Gemini AI powered trend analysis detecting recurring ward issues and SLA risks.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-xl border border-white/20 space-y-3">
              <div className="w-10 h-10 bg-blue-300 text-slate-950 font-black rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-white">Department Accountability</h3>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                Strict adherence to AP Right to Public Services Act with commissioner oversight.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* STATISTICS SECTION                                        */}
      {/* ========================================================= */}
      <section id="statistics-section" className="scroll-mt-28 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-black text-[#0B3D91] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Real-Time Metrics
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight">
            System Operational Impact
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Key performance statistics updated live across all 8 GVMC Zonal Divisions:
          </p>
        </div>

        {/* 5 KPI Cards Requested */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          
          {/* Card 1: Departments */}
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-[#0B3D91]">12</div>
            <div className="text-xs font-extrabold text-slate-800">Departments</div>
            <div className="text-[10px] text-slate-500 font-medium">Municipal Wings</div>
          </div>

          {/* Card 2: Citizen Charter Services */}
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-[#00897B]">48+</div>
            <div className="text-xs font-extrabold text-slate-800">Citizen Charter Services</div>
            <div className="text-[10px] text-slate-500 font-medium">Guaranteed Services</div>
          </div>

          {/* Card 3: Complaints Resolved */}
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-[#2E7D32]">1,28,450+</div>
            <div className="text-xs font-extrabold text-slate-800">Complaints Resolved</div>
            <div className="text-[10px] text-slate-500 font-medium">Verified Resolutions</div>
          </div>

          {/* Card 4: SLA Compliance */}
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-[#D97706]">96.4%</div>
            <div className="text-xs font-extrabold text-slate-800">SLA Compliance</div>
            <div className="text-[10px] text-slate-500 font-medium">On-Time Deliveries</div>
          </div>

          {/* Card 5: Citizen Satisfaction */}
          <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs text-center space-y-1 col-span-2 sm:col-span-1">
            <div className="text-2xl sm:text-3xl font-black text-purple-800">4.8 / 5</div>
            <div className="text-xs font-extrabold text-slate-800">Citizen Satisfaction</div>
            <div className="text-[10px] text-slate-500 font-medium">Public Feedback Rating</div>
          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* ANNOUNCEMENTS SECTION                                     */}
      {/* ========================================================= */}
      <section id="announcements-section" className="scroll-mt-28 py-12 sm:py-16 bg-slate-100/70 border-t border-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-black text-[#00897B] uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Official Bulletins
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight">
              Government Notices & Announcements
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              Latest municipal updates, revised charter timelines, and public circulars.
            </p>
          </div>

          {/* Announcement Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Notice 1 */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-[#0B3D91] rounded-lg border border-blue-200 shrink-0">
                <Bell className="w-5 h-5 text-[#0B3D91]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-blue-100 text-[#0B3D91] text-[10px] font-extrabold rounded uppercase">Notice</span>
                  <span className="text-xs text-slate-500 font-medium">July 2026</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">New Citizen Charter Guidelines Published</h3>
                <p className="text-xs text-slate-600 font-medium">Revised statutory SLAs for drinking water tanker requests reduced from 48h to 24h across all 98 GVMC wards.</p>
              </div>
            </div>

            {/* Notice 2 */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-teal-50 text-[#00897B] rounded-lg border border-teal-200 shrink-0">
                <Info className="w-5 h-5 text-[#00897B]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-teal-100 text-[#00897B] text-[10px] font-extrabold rounded uppercase">PSA</span>
                  <span className="text-xs text-slate-500 font-medium">July 2026</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Public Service Announcement: Monsoon Preparedness</h3>
                <p className="text-xs text-slate-600 font-medium">Special emergency teams deployed for rapid drainage desilting. Use CCMS or Call 1800-425-0001 for urgent reports.</p>
              </div>
            </div>

            {/* Notice 3 */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-amber-50 text-[#D97706] rounded-lg border border-amber-200 shrink-0">
                <AlertTriangle className="w-5 h-5 text-[#D97706]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-amber-100 text-[#D97706] text-[10px] font-extrabold rounded uppercase">Maintenance</span>
                  <span className="text-xs text-slate-500 font-medium">Scheduled</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Maintenance Notifications</h3>
                <p className="text-xs text-slate-600 font-medium">Server sync with AP State Data Center scheduled for Sunday 02:00 AM to 04:00 AM. SMS services remain operational.</p>
              </div>
            </div>

            {/* Notice 4 */}
            <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs flex items-start gap-4">
              <div className="p-3 bg-purple-50 text-purple-800 rounded-lg border border-purple-200 shrink-0">
                <FileText className="w-5 h-5 text-purple-800" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-extrabold rounded uppercase">Circular</span>
                  <span className="text-xs text-slate-500 font-medium">Circular No. 104/2026</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Important Circulars on Property Tax Mutation</h3>
                <p className="text-xs text-slate-600 font-medium">Property tax mutation now 100% digital via CCMS with mandatory e-Sign verification and 7-day auto approval.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* CONTACT & HELPLINE SECTION                                */}
      {/* ========================================================= */}
      <section id="contact-section" className="scroll-mt-28 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-gradient-to-r from-[#0B3D91] to-[#00897B] rounded-2xl p-6 sm:p-10 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-black text-amber-300 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
              Helpline & Support
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">Need Assistance with Citizen Services?</h2>
            <p className="text-xs sm:text-sm text-slate-100 font-medium">
              Contact the GVMC Municipal Command Center Toll-Free Helpline or email our IT support desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <div className="bg-white text-slate-900 p-4 rounded-xl shadow-xs text-center border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Toll-Free Helpline</div>
              <div className="text-xl font-black text-[#0B3D91]">1800-425-0001</div>
              <div className="text-[9px] text-slate-500 font-medium">24x7 Control Room</div>
            </div>

            <div className="bg-white text-slate-900 p-4 rounded-xl shadow-xs text-center border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Email Support</div>
              <div className="text-sm font-extrabold text-[#00897B]">support-ccms@gvmc.gov.in</div>
              <div className="text-[9px] text-slate-500 font-medium">IT Helpdesk</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FOOTER                                                    */}
      {/* ========================================================= */}
      <footer id="landing-footer" className="bg-[#0B3D91] text-white border-t-2 border-amber-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-blue-800 pb-8">
            
            {/* Col 1: Government Titles */}
            <div className="md:col-span-6 space-y-3">
              <div className="w-10 h-10 bg-amber-400 text-blue-950 rounded-lg flex items-center justify-center font-bold shadow-sm">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="font-extrabold text-base text-white">
                  Government of Andhra Pradesh
                </div>
                <div className="text-sm font-semibold text-amber-300">
                  Greater Visakhapatnam Municipal Corporation (GVMC)
                </div>
                <div className="text-xs text-slate-200 font-medium">
                  Citizen Charter Monitoring System (CCMS)
                </div>
              </div>
              <p className="text-xs text-slate-300 font-medium pt-1 max-w-md">
                Department of Municipal Administration & Urban Development. Built for public service guarantee under the AP Right to Public Services Act.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="md:col-span-6 flex flex-col md:items-end space-y-3">
              <div className="text-xs font-black uppercase text-amber-300 tracking-wider">
                Quick Links
              </div>
              <nav aria-label="Footer Navigation Links" className="flex flex-wrap gap-4 text-xs font-semibold text-slate-200">
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: All citizen data protected under AP IT Security Guidelines.'); }} className="hover:text-amber-300 transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms & Conditions: Official Portal of Greater Visakhapatnam Municipal Corporation.'); }} className="hover:text-amber-300 transition-colors">Terms & Conditions</a>
                <span>•</span>
                <a href="#accessibility" onClick={(e) => { e.preventDefault(); alert('Accessibility Statement: Compliant with GIGW (Guidelines for Indian Government Websites).'); }} className="hover:text-amber-300 transition-colors">Accessibility</a>
                <span>•</span>
                <a href="#charter" onClick={(e) => { e.preventDefault(); if (onOpenPublicCharter) onOpenPublicCharter(); }} className="hover:text-amber-300 transition-colors">Citizen Charter</a>
                <span>•</span>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact-section'); }} className="hover:text-amber-300 transition-colors">Contact Us</a>
              </nav>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 font-medium gap-2">
            <div>
              Designed & Maintained for Greater Visakhapatnam Municipal Corporation
            </div>
            <div>
              © 2026 Greater Visakhapatnam Municipal Corporation. All Rights Reserved.
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={() => scrollToSection('top')}
          className="fixed bottom-6 right-6 z-50 p-3 bg-[#0B3D91] hover:bg-blue-900 active:bg-blue-950 text-white rounded-full shadow-lg border-2 border-amber-400 transition-all duration-300 transform hover:scale-110 cursor-pointer flex items-center justify-center group"
          aria-label="Back to Top"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 text-amber-300 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

    </div>
  );
};
