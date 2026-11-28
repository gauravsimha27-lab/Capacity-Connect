import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import {
  User,
  Mail,
  Lock,
  Building2,
  Briefcase,
  Camera,
  GraduationCap,
  Network,
  UserPlus,
  ArrowRight,
  Check,
  ChevronDown,
  X
} from 'lucide-react';
import indiaMapNetwork from '../../assets/images/india_map_network_1789139173069.jpg';

interface RegisterCardProps {
  onSwitchToSignIn?: () => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const RegisterCard: React.FC<RegisterCardProps> = ({
  onSwitchToSignIn,
  onClose,
  isModal = false
}) => {
  const { registerNewUser, openFaceScanner, loginAs, addNotification } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [role, setRole] = useState<Role>('trainee');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [faceScanEnrolled, setFaceScanEnrolled] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please provide your full legal name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter an official government email.');
      return;
    }
    if (password && password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    sounds.playAuthSuccess();

    registerNewUser({
      name: name.trim(),
      email: email.trim(),
      role: role,
      organization: organization.trim() || 'Ministry of Earth Sciences (MoES)',
      department: 'Competency Intelligence Division',
      designation: role === 'trainer' ? 'Senior Faculty Trainer' : role === 'admin' ? 'Administrative Director' : 'Scientific Research Fellow'
    });

    addNotification({
      title: 'Registration Completed',
      message: `Account created successfully for ${name.trim()}. Welcome to CapacityConnect AI!`,
      type: 'achievement'
    });

    setTimeout(() => {
      setLoading(false);
      if (faceScanEnrolled) {
        if (onClose) onClose();
        openFaceScanner(role);
      } else {
        loginAs(role);
        if (onClose) onClose();
      }
    }, 800);
  };

  return (
    <div className="w-full max-w-[560px] mx-auto bg-white rounded-[24px] shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col transition-all">
      {/* ================= HEADER ================= */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        {/* Left: Brand Identity */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#002752] text-white flex items-center justify-center shrink-0 shadow-xs">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="2.5" fill="currentColor" />
              <circle cx="18" cy="6" r="2.5" fill="currentColor" />
              <circle cx="18" cy="18" r="2.5" fill="currentColor" />
              <circle cx="6" cy="18" r="2.5" fill="currentColor" />
              <line x1="8.5" y1="6" x2="15.5" y2="6" stroke="white" strokeWidth="1.5" />
              <line x1="6" y1="8.5" x2="6" y2="15.5" stroke="white" strokeWidth="1.5" />
              <line x1="18" y1="8.5" x2="18" y2="15.5" stroke="white" strokeWidth="1.5" />
              <line x1="8.5" y1="18" x2="15.5" y2="18" stroke="white" strokeWidth="1.5" />
              <line x1="8" y1="8" x2="16" y2="16" stroke="white" strokeWidth="1.5" />
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold tracking-tight text-base sm:text-lg text-[#002752] font-sans">
                CAPACITYCONNECT
              </span>
              <span className="bg-[#0b5cff] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Government of India • Competency Intelligence Portal
            </p>
          </div>
        </div>

        {/* Right: National Motto & Mini Tricolor Bar */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:block text-right">
            <div className="text-[11px] font-semibold text-slate-500">
              <span>Better Skills</span>
              <span className="text-slate-300 mx-1.5">|</span>
              <span>Stronger Workforce</span>
              <br />
              <span className="text-slate-500">A Smarter India</span>
            </div>
            <div className="w-9 h-1 rounded-full flex overflow-hidden ml-auto mt-1">
              <div className="w-1/3 bg-[#ff9933]"></div>
              <div className="w-1/3 bg-white border-y border-slate-200"></div>
              <div className="w-1/3 bg-[#138808]"></div>
            </div>
          </div>

          {isModal && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* ================= 2-COLUMN BODY ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 p-5 sm:p-6 gap-5 sm:gap-6 items-stretch">
        
        {/* LEFT COLUMN: HERO PANEL */}
        <div className="md:col-span-5 rounded-[18px] bg-gradient-to-b from-[#eaf4fb] via-[#f1f7fd] to-[#d8ebfc] border border-blue-100 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
          <div>
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#002752] leading-tight">
              Join<br />
              CapacityConnect AI
            </h1>
            <p className="text-[11.5px] text-slate-600 mt-2 leading-relaxed">
              Build your profile, unlock opportunities and be a part of India's progress.
            </p>
          </div>

          {/* 3 Feature Rows */}
          <div className="space-y-2.5 my-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0077b6] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#002752]">Access</div>
                <div className="text-[10px] text-slate-500">Skill Development Programs</div>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0077b6] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Briefcase className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#002752]">Explore</div>
                <div className="text-[10px] text-slate-500">Job & Career Opportunities</div>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0077b6] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Network className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#002752]">Be Part of</div>
                <div className="text-[10px] text-slate-500">a Skilled India</div>
              </div>
            </div>
          </div>

          {/* India Digital Constellation Network Graphic */}
          <div className="my-2 overflow-hidden rounded-xl shadow-xs border border-white/80">
            <img
              src={indiaMapNetwork}
              alt="National Skill Map of India"
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Bottom Oceanic Blue Curve */}
          <div className="-mx-5 -mb-5 mt-2 h-10 overflow-hidden relative">
            <svg viewBox="0 0 400 70" className="w-full h-full object-cover" preserveAspectRatio="none">
              <path d="M0,45 C90,20 180,60 270,35 C330,20 370,30 400,25 L400,70 L0,70 Z" fill="#003d7a" />
              <path d="M0,32 C90,12 180,48 270,26 C330,12 370,22 400,18 L400,28 C370,30 330,22 270,36 C180,58 90,22 0,42 Z" fill="#0099ff" opacity="0.85" />
              <path d="M0,22 C90,3 180,38 270,16 C330,2 370,12 400,8 L400,18 C370,22 330,12 270,26 C180,48 90,12 0,32 Z" fill="#38bdf8" opacity="0.9" />
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN: REGISTRATION FORM */}
        <div className="md:col-span-7 flex flex-col justify-center px-1 sm:px-2">
          <div>
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#002752]">
              Create Your Account
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-3">
              Fill in the details to get started
            </p>
          </div>

          {errorMsg && (
            <div className="mb-2 p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-2.5">
            {/* Full Legal Name */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                Full Legal Name <span className="text-rose-500">*</span>
              </label>
              <div className="border border-slate-200 rounded-xl px-3 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                <User className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Dr. Vikram Sarabhai"
                  className="w-full text-xs outline-none text-slate-800 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            {/* Official Government Email */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                Official Government Email <span className="text-rose-500">*</span>
              </label>
              <div className="border border-slate-200 rounded-xl px-3 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                <Mail className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="officer@moes.gov.in / @nic.in"
                  className="w-full text-xs outline-none text-slate-800 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            {/* 2 Columns: Organization & Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                  Organization / Institute
                </label>
                <div className="border border-slate-200 rounded-xl px-3 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., IMD (Weather & Climate)"
                    className="w-full text-xs outline-none text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                  Designation / Role
                </label>
                <div className="border border-slate-200 rounded-xl px-2.5 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition relative">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Role)}
                    className="w-full text-xs bg-transparent outline-none text-slate-800 font-medium cursor-pointer pr-4 appearance-none"
                  >
                    <option value="trainee">Trainee / Scientific Officer</option>
                    <option value="trainer">Trainer / Senior Faculty</option>
                    <option value="admin">Admin / Department Head</option>
                  </select>
                  <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* 2 Columns: Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="border border-slate-200 rounded-xl px-3 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                  <Lock className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full text-xs outline-none text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                  Confirm Password <span className="text-rose-500">*</span>
                </label>
                <div className="border border-slate-200 rounded-xl px-3 py-2 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                  <Lock className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full text-xs outline-none text-slate-800 placeholder-slate-400 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Biometric Face ID Enrollment Card */}
            <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0052cc] flex items-center justify-center shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#002752] leading-tight">
                    Biometric Face ID Enrollment
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Scan face immediately after submitting to enable 1-click biometric login
                  </div>
                </div>
              </div>
              <div
                onClick={() => setFaceScanEnrolled(!faceScanEnrolled)}
                className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer transition ${
                  faceScanEnrolled ? 'bg-[#0052cc] text-white' : 'border border-slate-300 bg-white'
                }`}
              >
                {faceScanEnrolled && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            {/* Complete Registration Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#002b66] hover:bg-[#001f4d] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{loading ? 'Registering Account...' : 'Complete Registration'}</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </form>

          {/* Switch to Sign In link */}
          {onSwitchToSignIn && (
            <div className="text-center text-xs text-slate-500 mt-3 pt-2 border-t border-slate-100">
              Already registered?{' '}
              <button
                type="button"
                onClick={onSwitchToSignIn}
                className="text-[#0052cc] font-bold hover:underline cursor-pointer"
              >
                Sign in here
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
