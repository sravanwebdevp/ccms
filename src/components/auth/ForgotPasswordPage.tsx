import React, { useState, useEffect } from 'react';
import { KeyRound, ShieldCheck, ArrowLeft, Mail, Phone, CheckCircle2, AlertCircle, RefreshCcw, Building2 } from 'lucide-react';

interface ForgotPasswordPageProps {
  onSwitchToLogin: () => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  onSwitchToLogin
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [simulationOtp, setSimulationOtp] = useState('');

  // Countdown timer for resend OTP
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let timer: any;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim()) {
      setError('Please enter your registered email address or mobile number.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim() })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send verification code.');
      }
      if (data.simulationOtp) {
        setSimulationOtp(data.simulationOtp);
      }
      setStep(2);
      setCountdown(60);
      setCanResend(false);
    } catch (err: any) {
      setError(err.message || 'An error occurred while sending OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!otp.trim() || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP code.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim(), otp: otp.trim() })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid OTP verification code.');
      }
      setResetToken(data.resetToken);
      setStep(3);
    } catch (err: any) {
      setError(err.message || 'OTP verification failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, newPassword })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to reset password.');
      }
      setSuccessMessage('Password Updated Successfully');
      setStep('success');
    } catch (err: any) {
      setError(err.message || 'Password reset error.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim() })
      });
      const data = await res.json();
      if (data.simulationOtp) {
        setSimulationOtp(data.simulationOtp);
      }
      setCountdown(60);
      setCanResend(false);
    } catch (err: any) {
      setError('Failed to resend OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900">
      
      {/* HEADER BAR */}
      <header className="bg-[#0B3D91] text-white border-b-4 border-amber-400 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 text-blue-950 rounded-xl flex items-center justify-center font-bold shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-extrabold tracking-wider uppercase text-amber-300">
                Government of Andhra Pradesh
              </div>
              <div className="text-sm sm:text-base font-black tracking-tight text-white">
                Greater Visakhapatnam Municipal Corporation (GVMC)
              </div>
            </div>
          </div>

          <button
            onClick={onSwitchToLogin}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-blue-900 hover:bg-blue-800 text-amber-300 px-3 py-2 rounded-lg border border-blue-700 transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Login</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-12 flex items-center justify-center">
        
        <div className="bg-white border border-slate-300 rounded-2xl shadow-xl w-full overflow-hidden">
          
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#0B3D91] to-blue-900 text-white p-6 space-y-2 border-b-4 border-amber-400 text-center">
            <div className="w-12 h-12 bg-white/10 text-amber-300 rounded-full flex items-center justify-center mx-auto border border-white/20">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Forgot Password
            </h1>
            <p className="text-xs text-blue-100 font-medium">
              Recover Your Citizen Account
            </p>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8 space-y-6">

            {error && (
              <div role="alert" className="bg-red-50 border-l-4 border-red-600 text-red-700 p-3 rounded-lg text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            {/* STEP 1: SEND VERIFICATION CODE */}
            {step === 1 && (
              <form onSubmit={handleSendOtp} className="space-y-4" noValidate>
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0B3D91]">Step 1: Verification Request</h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Enter your registered email address or mobile number to receive a 6-digit verification code.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Registered Email or Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. 9848022334 or email@example.com"
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Sending Code...' : 'Send Verification Code'}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="text-xs font-bold text-[#0B3D91] hover:underline cursor-pointer"
                  >
                    Remember your password? Login
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: OTP VERIFICATION */}
            {step === 2 && (
              <form onSubmit={handleVerifyOtp} className="space-y-4" noValidate>
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0B3D91]">Step 2: Enter Verification Code</h3>
                  <p className="text-xs text-slate-600 font-medium">
                    We sent a 6-digit OTP to <span className="font-bold text-slate-900">{identifier}</span>.
                  </p>
                  {simulationOtp && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 p-2 rounded text-[11px] font-mono mt-2">
                      💡 Simulation OTP Code: <strong>{simulationOtp}</strong>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                    6-Digit OTP <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    placeholder="Enter 6-digit OTP"
                    className="w-full px-3.5 py-3 text-center text-lg tracking-widest bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono font-bold focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Verifying...' : 'Verify OTP'}
                </button>

                <div className="flex items-center justify-between text-xs pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Change Identifier
                  </button>

                  {canResend ? (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="font-bold text-[#0B3D91] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCcw className="w-3.5 h-3.5" />
                      <span>Resend OTP</span>
                    </button>
                  ) : (
                    <span className="text-slate-400 font-medium">
                      Resend OTP in <strong className="font-mono">{countdown}s</strong>
                    </span>
                  )}
                </div>
              </form>
            )}

            {/* STEP 3: RESET PASSWORD */}
            {step === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-4" noValidate>
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0B3D91]">Step 3: Reset Password</h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Create a secure new password for your citizen account.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                    New Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Confirm New Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    required
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 px-4 bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 py-3 px-4 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow transition-colors cursor-pointer"
                  >
                    {isLoading ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </form>
            )}

            {/* SUCCESS STATE */}
            {step === 'success' && (
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#0B3D91]">
                    ✅ Password Updated Successfully
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Your password has been successfully reset. You can now login with your new credentials.
                  </p>
                </div>
                <button
                  onClick={onSwitchToLogin}
                  className="w-full py-3 px-4 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow transition-colors cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            )}

          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B3D91] text-white border-t-2 border-amber-400 mt-auto py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <div className="font-bold text-amber-300">Government of Andhra Pradesh • GVMC Citizen Charter Monitoring System</div>
          <div className="text-slate-300 text-[11px]">© 2026 GVMC. All Rights Reserved.</div>
        </div>
      </footer>

    </div>
  );
};
