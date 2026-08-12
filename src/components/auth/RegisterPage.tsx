import React, { useState } from 'react';
import { User, ShieldCheck, ArrowLeft, UserPlus, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
  onRegistrationSuccess?: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onSwitchToLogin,
  onRegistrationSuccess
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    aadhaarNumber: '',
    dateOfBirth: '',
    gender: 'Male',
    houseNumber: '',
    street: '',
    area: '',
    ward: 'Ward 1 - MVP Colony / Seethammadhara',
    zone: 'Zone III (Bheemunipatnam / MVP)',
    city: 'Visakhapatnam',
    pincode: '530017',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleClear = () => {
    setFormData({
      fullName: '',
      mobileNumber: '',
      emailAddress: '',
      aadhaarNumber: '',
      dateOfBirth: '',
      gender: 'Male',
      houseNumber: '',
      street: '',
      area: '',
      ward: 'Ward 1 - MVP Colony / Seethammadhara',
      zone: 'Zone III (Bheemunipatnam / MVP)',
      city: 'Visakhapatnam',
      pincode: '530017',
      password: '',
      confirmPassword: '',
      agreeTerms: false
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.fullName.trim()) {
      setError('Full Name is required.');
      return;
    }
    if (!/^\d{10}$/.test(formData.mobileNumber.trim())) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.emailAddress.includes('@') || !formData.emailAddress.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!formData.agreeTerms) {
      setError('You must agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Registration failed');
      }
      setSuccess(true);
      if (onRegistrationSuccess) {
        onRegistrationSuccess();
      }
      // Auto redirect after 5 seconds
      setTimeout(() => {
        onSwitchToLogin();
      }, 5000);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during registration.');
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
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {success ? (
          <div className="bg-white border border-slate-300 rounded-2xl shadow-xl p-8 text-center space-y-6 max-w-lg mx-auto my-12">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-[#0B3D91]">
                ✅ Registration Successful
              </h2>
              <p className="text-sm text-slate-600 font-medium">
                Your Citizen Account has been created successfully. You can now log in to register grievances and track status in real-time.
              </p>
            </div>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={onSwitchToLogin}
                className="py-3 px-6 bg-[#0B3D91] hover:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow transition-colors cursor-pointer"
              >
                Go to Login
              </button>
              <button
                onClick={() => { setSuccess(false); handleClear(); }}
                className="py-3 px-6 bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Register Another Citizen
              </button>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Automatically redirecting to Login in 5 seconds...
            </p>
          </div>
        ) : (
          <div className="bg-white border border-slate-300 rounded-2xl shadow-xl overflow-hidden">
            
            {/* Banner Header */}
            <div className="bg-gradient-to-r from-[#0B3D91] to-blue-900 text-white p-6 sm:p-8 space-y-2 border-b-4 border-amber-400">
              <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-[11px] font-black tracking-wide uppercase">
                <UserPlus className="w-3.5 h-3.5" />
                <span>Citizen Portal Registration</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Citizen Registration
              </h1>
              <p className="text-xs sm:text-sm text-blue-100 font-medium">
                Create your Citizen Account for Greater Visakhapatnam Municipal Corporation (GVMC)
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" noValidate>
              
              {error && (
                <div role="alert" className="bg-red-50 border-l-4 border-red-600 text-red-700 p-4 rounded-lg text-xs font-bold flex items-center gap-2 shadow-2xs">
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              {/* Personal Information Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-extrabold text-[#0B3D91] uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#0B3D91]" />
                  <span>Personal Information</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter full name as per Aadhaar"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="emailAddress"
                      value={formData.emailAddress}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>

                  {/* Aadhaar Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Aadhaar Number <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="aadhaarNumber"
                      value={formData.aadhaarNumber}
                      onChange={handleChange}
                      maxLength={12}
                      placeholder="12-digit Aadhaar number"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>

                  {/* Gender */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Address Details Section */}
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-extrabold text-[#0B3D91] uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#0B3D91]" />
                  <span>GVMC Address Details</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* House Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      House / Flat Number
                    </label>
                    <input
                      type="text"
                      name="houseNumber"
                      value={formData.houseNumber}
                      onChange={handleChange}
                      placeholder="e.g. Door No. 48-12-3"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>

                  {/* Street */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Street / Locality
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      placeholder="e.g. Beach Road"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>

                  {/* Area */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Area
                    </label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="e.g. MVP Colony"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>

                  {/* Ward */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      GVMC Ward
                    </label>
                    <select
                      name="ward"
                      value={formData.ward}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    >
                      <option value="Ward 1 - MVP Colony / Seethammadhara">Ward 1 - MVP Colony / Seethammadhara</option>
                      <option value="Ward 2 - Siripuram / HB Colony">Ward 2 - Siripuram / HB Colony</option>
                      <option value="Ward 3 - Dwaraka Nagar">Ward 3 - Dwaraka Nagar</option>
                      <option value="Ward 4 - Beach Road / Waltair">Ward 4 - Beach Road / Waltair</option>
                      <option value="Ward 5 - Gajuwaka Industrial Zone">Ward 5 - Gajuwaka Industrial Zone</option>
                      <option value="Ward 6 - Pendurthi Suburban">Ward 6 - Pendurthi Suburban</option>
                      <option value="Ward 7 - Madhurawada IT SEZ">Ward 7 - Madhurawada IT SEZ</option>
                      <option value="Ward 8 - Simhachalam Foothills">Ward 8 - Simhachalam Foothills</option>
                    </select>
                  </div>

                  {/* Zone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      GVMC Zone
                    </label>
                    <select
                      name="zone"
                      value={formData.zone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    >
                      <option value="Zone I (Visakhapatnam Port)">Zone I (Visakhapatnam Port)</option>
                      <option value="Zone II (Gajuwaka)">Zone II (Gajuwaka)</option>
                      <option value="Zone III (Bheemunipatnam / MVP)">Zone III (Bheemunipatnam / MVP)</option>
                      <option value="Zone IV (Pendurthi)">Zone IV (Pendurthi)</option>
                      <option value="Zone V (Anakapalle)">Zone V (Anakapalle)</option>
                      <option value="Zone VI (Atchutapuram)">Zone VI (Atchutapuram)</option>
                    </select>
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      readOnly
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-300 rounded-lg text-slate-600 font-semibold cursor-not-allowed"
                    />
                  </div>

                  {/* Pincode */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Pincode
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      maxLength={6}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Security Credentials Section */}
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-extrabold text-[#0B3D91] uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0B3D91]" />
                  <span>Account Security Password</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Password */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Password <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="At least 6 characters"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Confirm Password <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-[#0B3D91] focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="w-4 h-4 mt-0.5 text-[#0B3D91] border-slate-300 rounded focus:ring-[#0B3D91] cursor-pointer"
                    required
                  />
                  <span className="text-xs text-slate-700 font-medium leading-relaxed">
                    I agree to the <span className="font-bold text-[#0B3D91] underline">Terms & Conditions</span> and <span className="font-bold text-[#0B3D91] underline">Privacy Policy</span> of the Greater Visakhapatnam Municipal Corporation (GVMC) Citizen Charter Monitoring System.
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-600 font-medium">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="font-extrabold text-[#0B3D91] hover:underline cursor-pointer"
                  >
                    Login here
                  </button>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="flex-1 sm:flex-none py-3 px-5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 sm:flex-none py-3 px-6 bg-[#0B3D91] hover:bg-blue-900 active:bg-blue-950 text-white font-extrabold text-xs rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <span>Creating Account...</span>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 text-amber-300" />
                        <span>Create Account</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          </div>
        )}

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
