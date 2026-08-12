import React, { useState } from 'react';
import {
  Shield,
  Lock,
  User,
  KeyRound,
  Building2,
  AlertCircle,
  HelpCircle,
  FileText,
  Clock,
  BarChart3,
  ShieldCheck,
  Award,
  ArrowLeft,
  UserPlus,
  Landmark,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { RegisterPage } from './RegisterPage';
import { ForgotPasswordPage } from './ForgotPasswordPage';

interface LoginPageProps {
  initialRole?: string;
  onLoginSuccess?: (role: string) => void;
  onNeedHelp?: () => void;
  onBackToLanding?: () => void;
}

type LoginType = 'select' | 'citizen' | 'official' | 'register' | 'forgot-password';

export const LoginPage: React.FC<LoginPageProps> = ({
  initialRole,
  onLoginSuccess,
  onNeedHelp,
  onBackToLanding
}) => {
  const getInitialType = (role?: string): LoginType => {
    if (!role) return 'select';
    if (role === 'citizen') return 'citizen';
    if (role === 'officer' || role === 'official' || role === 'supervisor' || role === 'commissioner' || role === 'admin') return 'official';
    return 'select';
  };

  const [loginType, setLoginType] = useState<LoginType>(() => getInitialType(initialRole));
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  React.useEffect(() => {
    if (initialRole) {
      setLoginType(getInitialType(initialRole));
    }
  }, [initialRole]);

  if (loginType === 'register') {
    return (
      <RegisterPage
        onSwitchToLogin={() => setLoginType('citizen')}
      />
    );
  }

  if (loginType === 'forgot-password') {
    return (
      <ForgotPasswordPage
        onSwitchToLogin={() => setLoginType('citizen')}
      />
    );
  }

  const handleSelectType = (type: LoginType) => {
    setLoginType(type);
    setLoginError('');
    setUsername('');
    setPassword('');
  };

  const handleFillCredentials = (type: 'citizen' | 'officer' | 'supervisor' | 'commissioner') => {
    setLoginError('');
    if (type === 'citizen') {
      setLoginType('citizen');
      setUsername('9848022334');
      setPassword('citizen123');
    } else if (type === 'officer') {
      setLoginType('official');
      setUsername('GVMC-OFF-402');
      setPassword('officer123');
    } else if (type === 'supervisor') {
      setLoginType('official');
      setUsername('GVMC-SUP-101');
      setPassword('super123');
    } else if (type === 'commissioner') {
      setLoginType('official');
      setUsername('GVMC-COMM-001');
      setPassword('comm123');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginType === 'citizen') {
      if (!username.trim()) {
        setLoginError('Please enter your Mobile Number or Email.');
        return;
      }
    } else if (loginType === 'official') {
      if (!username.trim()) {
        setLoginError('Please enter your Employee ID.');
        return;
      }
    }

    if (!password.trim()) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsLoading(true);

    // Simulate login processing
    setTimeout(() => {
      setIsLoading(false);
      if (onLoginSuccess) {
        if (loginType === 'citizen') {
          onLoginSuccess('citizen');
        } else {
          // Official login: auto-redirect based on Employee ID pattern or default to officer
          const lower = username.toLowerCase();
          if (lower.includes('comm')) {
            onLoginSuccess('commissioner');
          } else if (lower.includes('sup')) {
            onLoginSuccess('supervisor');
          } else if (lower.includes('off')) {
            onLoginSuccess('officer');
          } else {
            // Default official role
            onLoginSuccess('officer');
          }
        }
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 flex flex-col font-sans selection:bg-[#0B3D91] selection:text-white">
      
      {/* ========================================================= */}
      {/* TOP GOVERNMENT HEADER                                     */}
      {/* ========================================================= */}
      <header id="gov-header" className="bg-white border-b-4 border-[#0B3D91] shadow-xs sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Icon & Dept */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-900 text-amber-400 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="hidden sm:block text-left border-l border-slate-300 pl-3">
              <span className="block text-[11px] font-black text-[#0B3D91] uppercase tracking-wider">
                Government of Andhra Pradesh
              </span>
              <span className="block text-xs font-bold text-slate-700">
                Department of Municipal Administration & Urban Development
              </span>
            </div>
          </div>

          {/* Center: Main Titles */}
          <div className="text-center space-y-0.5">
            <div className="text-xs sm:text-sm font-black text-[#0B3D91] tracking-wide uppercase">
              Government of Andhra Pradesh
            </div>
            <h1 className="text-base sm:text-xl font-extrabold text-[#0B3D91] tracking-tight">
              Greater Visakhapatnam Municipal Corporation (GVMC)
            </h1>
            <div className="text-sm sm:text-base font-bold text-slate-800">
              Citizen Charter Monitoring System (CCMS)
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-[#00897B] tracking-wide">
              AI-Assisted Citizen Service Monitoring Platform
            </p>
          </div>

          {/* Right: Back to Home & Icon */}
          <div className="flex items-center gap-3">
            {onBackToLanding && (
              <button
                type="button"
                onClick={onBackToLanding}
                className="py-1.5 px-3 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
                <span>Back to Home</span>
              </button>
            )}
            <div className="hidden sm:block text-right border-r border-slate-300 pr-3">
              <span className="block text-[11px] font-extrabold text-slate-800 uppercase">
                GVMC Municipal Command
              </span>
              <span className="block text-[10px] font-bold text-slate-500">
                Visakhapatnam, A.P.
              </span>
            </div>
            <div className="w-12 h-12 bg-amber-400 text-blue-950 rounded-xl flex items-center justify-center shadow-sm shrink-0 font-bold">
              <Building2 className="w-6 h-6" />
            </div>
          </div>

        </div>
      </header>

      {/* ========================================================= */}
      {/* MAIN BODY LAYOUT                                          */}
      {/* ========================================================= */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center justify-center">
        
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* LEFT / CENTER: MAIN LOGIN CARD (Col-Span-6 on Desktop for wide card layout) */}
          <section 
            id="login-card-container" 
            className="lg:col-span-6 flex justify-center w-full"
            aria-labelledby="login-heading"
          >
            <div className="w-full max-w-xl bg-white rounded-xl shadow-md border border-slate-300 p-6 sm:p-8 space-y-6">
              
              {/* Card Header & Shield Emblem */}
              <div className="text-center space-y-2 border-b border-slate-200 pb-5">
                <div className="w-14 h-14 bg-blue-50 text-[#0B3D91] rounded-full border border-blue-200 flex items-center justify-center mx-auto shadow-2xs">
                  <Shield className="w-8 h-8 text-[#0B3D91]" />
                </div>
                
                {loginType === 'select' ? (
                  <>
                    <h2 id="login-heading" className="text-xl sm:text-2xl font-extrabold text-[#0B3D91] tracking-tight">
                      Choose Login Type
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-slate-600">
                      Select your account category to access the CCMS portal
                    </p>
                  </>
                ) : (
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={onBackToLanding || (() => handleSelectType('select'))}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B3D91] hover:bg-blue-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3D91] rounded-lg px-2.5 py-1.5 bg-blue-50 border border-blue-200 shadow-2xs transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-[#0B3D91]" />
                      <span>Back to Home</span>
                    </button>
                    <span className="text-xs font-extrabold text-[#0B3D91] uppercase tracking-wider bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
                      {loginType === 'citizen' ? 'Citizen Portal' : 'Official Portal'}
                    </span>
                  </div>
                )}
              </div>

              {/* Form Validation Alert */}
              {loginError && (
                <div 
                  role="alert" 
                  className="bg-red-50 border-l-4 border-[#C62828] text-[#C62828] p-3 rounded text-xs font-semibold flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* ===================================================== */}
              {/* STATE 1: SELECTION CARDS (DISPLAYED BY DEFAULT)       */}
              {/* ===================================================== */}
              {loginType === 'select' && (
                <div className="space-y-6">
                  
                  {/* Two Large Modern Selection Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* CARD 1: CITIZEN LOGIN */}
                    <div className="bg-slate-50 border-2 border-slate-200 hover:border-[#0B3D91] rounded-xl p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-md group">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 bg-blue-100 text-[#0B3D91] rounded-lg flex items-center justify-center font-bold shrink-0 group-hover:bg-[#0B3D91] group-hover:text-white transition-colors">
                            <User className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-extrabold text-[#0B3D91]">
                              Citizen Login
                            </h3>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">
                              Public Services
                            </span>
                          </div>
                        </div>

                        {/* Description bullet points */}
                        <ul className="space-y-1.5 text-xs text-slate-700 font-medium border-t border-slate-200 pt-3">
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] shrink-0"></span>
                            <span>Register Complaints</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] shrink-0"></span>
                            <span>Track Complaint Status</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] shrink-0"></span>
                            <span>Access Citizen Services</span>
                          </li>
                        </ul>
                      </div>

                      {/* Action Button */}
                      <button
                        type="button"
                        onClick={() => handleSelectType('citizen')}
                        className="w-full py-2.5 px-3 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-lg shadow-2xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                      >
                        <span>Continue as Citizen</span>
                        <ChevronRight className="w-4 h-4 text-amber-300" />
                      </button>
                    </div>

                    {/* CARD 2: OFFICIAL LOGIN */}
                    <div className="bg-slate-50 border-2 border-slate-200 hover:border-[#00897B] rounded-xl p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-md group">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 bg-teal-100 text-[#00897B] rounded-lg flex items-center justify-center font-bold shrink-0 group-hover:bg-[#00897B] group-hover:text-white transition-colors">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-extrabold text-[#00897B]">
                              Official Login
                            </h3>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">
                              GVMC Administration
                            </span>
                          </div>
                        </div>

                        {/* Description bullet points */}
                        <ul className="space-y-1.5 text-xs text-slate-700 font-medium border-t border-slate-200 pt-3">
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00897B] shrink-0"></span>
                            <span>Officer</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00897B] shrink-0"></span>
                            <span>Supervisor</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00897B] shrink-0"></span>
                            <span>Commissioner</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00897B] shrink-0"></span>
                            <span>Access Official Dashboards</span>
                          </li>
                        </ul>
                      </div>

                      {/* Action Button */}
                      <button
                        type="button"
                        onClick={() => handleSelectType('official')}
                        className="w-full py-2.5 px-3 bg-[#00897B] hover:bg-teal-800 text-white font-extrabold text-xs rounded-lg shadow-2xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#00897B]"
                      >
                        <span>Continue as Official</span>
                        <ChevronRight className="w-4 h-4 text-teal-200" />
                      </button>
                    </div>

                  </div>



                  {/* SECURITY NOTICE */}
                  <div id="security-notice-box" className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-1">
                    <div className="font-extrabold text-[#0B3D91] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#0B3D91]" />
                      <span>Secure Government Portal</span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-600 leading-tight">
                      Unauthorized access is strictly prohibited. All login attempts and sessions are recorded under the AP Cybersecurity Standards.
                    </p>
                  </div>

                </div>
              )}

              {/* ===================================================== */}
              {/* STATE 2: CITIZEN LOGIN FORM                           */}
              {/* ===================================================== */}
              {loginType === 'citizen' && (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="space-y-1 pb-1">
                    <h3 className="text-lg font-extrabold text-[#0B3D91]">Citizen Login</h3>
                    <p className="text-xs text-slate-600 font-medium">Enter your registered mobile number or email address.</p>
                  </div>

                  {/* Mobile Number / Email */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="citizen-username-field" 
                      className="block text-xs font-bold text-slate-800 uppercase tracking-wider"
                    >
                      Mobile Number / Email <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        id="citizen-username-field"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter 10-digit Mobile or Email"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:border-[#0B3D91] focus:outline-none transition-colors"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="citizen-password-field" 
                      className="block text-xs font-bold text-slate-800 uppercase tracking-wider"
                    >
                      Password <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <KeyRound className="w-4 h-4" />
                      </div>
                      <input
                        id="citizen-password-field"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your security password"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:border-[#0B3D91] focus:outline-none transition-colors"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 select-none">
                      <input
                        id="citizen-remember-me-checkbox"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-[#0B3D91] border-slate-300 rounded focus:ring-[#0B3D91] cursor-pointer"
                      />
                      <span>Remember Me</span>
                    </label>

                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        setLoginType('forgot-password');
                      }}
                      className="font-bold text-[#0B3D91] hover:underline focus:outline-none focus:ring-2 focus:ring-[#0B3D91] rounded px-1 cursor-pointer"
                    >
                      Forgot Password?
                    </a>
                  </div>



                  {/* Sign In Button */}
                  <button
                    id="citizen-sign-in-button"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 bg-[#0B3D91] hover:bg-blue-900 active:bg-blue-950 text-white font-extrabold text-sm rounded-lg shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B3D91]"
                  >
                    {isLoading ? (
                      <span className="inline-block animate-pulse">Authenticating Citizen Account...</span>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ShieldCheck className="w-4 h-4 text-amber-300" />
                      </>
                    )}
                  </button>

                  {/* Register as Citizen */}
                  <div className="pt-2 text-center border-t border-slate-200">
                    <p className="text-xs text-slate-600 font-medium mb-2">
                      New to the GVMC Citizen Services Portal?
                    </p>
                    <button
                      type="button"
                      onClick={() => setLoginType('register')}
                      className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-[#00897B] border border-emerald-300 font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#00897B]"
                    >
                      <UserPlus className="w-4 h-4 text-[#00897B]" />
                      <span>Register as Citizen</span>
                    </button>
                  </div>

                  {/* Need Help? */}
                  <div className="text-center pt-1">
                    <button
                      id="citizen-need-help-link"
                      type="button"
                      onClick={onNeedHelp || (() => alert('For citizen login support, call GVMC Toll-Free Helpline: 1800-425-0001 or email support-ccms@gvmc.gov.in.'))}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#00897B] hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00897B] rounded px-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Need Help?</span>
                    </button>
                  </div>
                </form>
              )}

              {/* ===================================================== */}
              {/* STATE 3: OFFICIAL LOGIN FORM                          */}
              {/* ===================================================== */}
              {loginType === 'official' && (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="space-y-1 pb-1">
                    <h3 className="text-lg font-extrabold text-[#00897B]">Official Login</h3>
                    <p className="text-xs text-slate-600 font-medium">For Officers, Supervisors, and Executive Commissioners.</p>
                  </div>

                  {/* Employee ID */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="official-employee-id-field" 
                      className="block text-xs font-bold text-slate-800 uppercase tracking-wider"
                    >
                      Employee ID <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <input
                        id="official-employee-id-field"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter Employee ID (e.g., GVMC-OFF-102)"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#00897B] focus:border-[#00897B] focus:outline-none transition-colors"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="official-password-field" 
                      className="block text-xs font-bold text-slate-800 uppercase tracking-wider"
                    >
                      Password <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <KeyRound className="w-4 h-4" />
                      </div>
                      <input
                        id="official-password-field"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your security password"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#00897B] focus:border-[#00897B] focus:outline-none transition-colors"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 select-none">
                      <input
                        id="official-remember-me-checkbox"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-[#00897B] border-slate-300 rounded focus:ring-[#00897B] cursor-pointer"
                      />
                      <span>Remember Me</span>
                    </label>

                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Password reset link will be sent to your registered official email or mobile via OTP.');
                      }}
                      className="font-bold text-[#00897B] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00897B] rounded px-1"
                    >
                      Forgot Password?
                    </a>
                  </div>



                  {/* Sign In Button */}
                  <button
                    id="official-sign-in-button"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 bg-[#00897B] hover:bg-teal-800 active:bg-teal-900 text-white font-extrabold text-sm rounded-lg shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00897B]"
                  >
                    {isLoading ? (
                      <span className="inline-block animate-pulse">Authenticating Official Credentials...</span>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ShieldCheck className="w-4 h-4 text-teal-200" />
                      </>
                    )}
                  </button>

                  {/* Note below Official Login Form (Requirement 6) */}
                  <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 font-medium flex items-start gap-2 leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      After successful authentication, users will be automatically redirected to their authorized dashboard based on their role.
                    </span>
                  </div>

                  {/* Need Help? */}
                  <div className="text-center pt-1">
                    <button
                      id="official-need-help-link"
                      type="button"
                      onClick={onNeedHelp || (() => alert('For official login support, contact GVMC IT Helpdesk at support-ccms@gvmc.gov.in.'))}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#00897B] hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00897B] rounded px-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Need Help?</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </section>

          {/* RIGHT SIDE PANEL (Desktop Only: hidden lg:block lg:col-span-6) */}
          <section 
            id="right-side-panel" 
            className="hidden lg:block lg:col-span-6 space-y-6"
            aria-label="Government Digital Services Information"
          >
            {/* Government-themed Illustration Banner */}
            <div className="bg-gradient-to-br from-[#0B3D91] via-[#0D47A1] to-[#00897B] text-white p-8 rounded-xl shadow-md border border-blue-900 relative overflow-hidden space-y-4">
              
              {/* Background Geometric Accent */}
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
              <div className="absolute right-20 -top-10 w-32 h-32 bg-amber-400/10 rounded-full pointer-events-none"></div>

              <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-widest">
                <Award className="w-4 h-4 text-amber-300" />
                <span>Andhra Pradesh e-Governance Mission</span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight leading-snug">
                Transparent & Time-Bound Municipal Governance
              </h2>

              <p className="text-xs text-slate-100 font-medium leading-relaxed max-w-xl">
                The CCMS framework guarantees citizen rights under the AP Right to Public Services Act. Experience automated grievance routing, field officer accountability, and real-time SLA tracking across all 98 GVMC wards.
              </p>

              {/* Graphic Illustration Grid Placeholder representing Digital Governance */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15 text-center space-y-1">
                  <div className="w-8 h-8 bg-amber-400 text-slate-950 font-black rounded-full flex items-center justify-center mx-auto text-xs shadow-xs">
                    98
                  </div>
                  <div className="text-[11px] font-extrabold text-white">Wards Covered</div>
                  <div className="text-[9px] text-slate-200">Visakhapatnam Zones</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15 text-center space-y-1">
                  <div className="w-8 h-8 bg-emerald-400 text-slate-950 font-black rounded-full flex items-center justify-center mx-auto text-xs shadow-xs">
                    24h
                  </div>
                  <div className="text-[11px] font-extrabold text-white">SLA Guarantee</div>
                  <div className="text-[9px] text-slate-200">Public Service Charter</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15 text-center space-y-1">
                  <div className="w-8 h-8 bg-teal-300 text-slate-950 font-black rounded-full flex items-center justify-center mx-auto text-xs shadow-xs">
                    AI
                  </div>
                  <div className="text-[11px] font-extrabold text-white">Smart Routing</div>
                  <div className="text-[9px] text-slate-200">Geo-Tagged Telemetry</div>
                </div>
              </div>

            </div>

            {/* Three Feature Cards Below Illustration */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Feature Card 1: Complaint Management */}
              <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2 hover:border-[#0B3D91] transition-colors">
                <div className="w-10 h-10 bg-blue-50 text-[#0B3D91] rounded-lg border border-blue-200 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5 text-[#0B3D91]" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">
                  Complaint Management
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Seamless registration, ward-level auto-routing, and status tracking for all municipal grievances.
                </p>
              </div>

              {/* Feature Card 2: SLA Monitoring */}
              <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2 hover:border-[#00897B] transition-colors">
                <div className="w-10 h-10 bg-teal-50 text-[#00897B] rounded-lg border border-teal-200 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5 text-[#00897B]" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">
                  SLA Monitoring
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Real-time compliance monitoring under Andhra Pradesh Right to Public Services Act guarantee.
                </p>
              </div>

              {/* Feature Card 3: Department Analytics */}
              <div className="bg-white p-5 rounded-xl border border-slate-300 shadow-2xs space-y-2 hover:border-[#D97706] transition-colors">
                <div className="w-10 h-10 bg-amber-50 text-amber-700 rounded-lg border border-amber-200 flex items-center justify-center font-bold">
                  <BarChart3 className="w-5 h-5 text-[#D97706]" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">
                  Department Analytics
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Executive dashboards and AI insights for ward-wise performance evaluation.
                </p>
              </div>

            </div>

            {/* Quick Government Portal Notice */}
            <div className="bg-white border border-slate-300 rounded-lg p-4 flex items-center justify-between text-xs font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                <span>256-Bit SSL Encryption • AP State Data Center Certified</span>
              </div>
              <span className="text-slate-400 font-mono text-[11px]">Server: gvmc-ap.gov.in</span>
            </div>

          </section>

        </div>

      </main>

      {/* ========================================================= */}
      {/* GOVERNMENT FOOTER                                         */}
      {/* ========================================================= */}
      <footer id="gov-footer" className="bg-[#0B3D91] text-white border-t-2 border-amber-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-blue-800 pb-4 text-center md:text-left">
            <div className="space-y-0.5">
              <div className="font-extrabold text-sm text-white">
                Government of Andhra Pradesh
              </div>
              <div className="text-xs font-semibold text-amber-300">
                Greater Visakhapatnam Municipal Corporation (GVMC)
              </div>
              <div className="text-xs text-slate-200 font-medium">
                Citizen Charter Monitoring System (CCMS)
              </div>
            </div>

            {/* Links */}
            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-200">
              <a href="#privacy" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#terms" className="hover:text-amber-300 transition-colors">Terms & Conditions</a>
              <span>•</span>
              <a href="#accessibility" className="hover:text-amber-300 transition-colors">Accessibility</a>
              <span>•</span>
              <a href="#contact" className="hover:text-amber-300 transition-colors">Contact Support</a>
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-300 gap-2 font-medium">
            <div>
              Designed & Maintained for Greater Visakhapatnam Municipal Corporation
            </div>
            <div>
              © 2026 GVMC. All Rights Reserved.
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};

