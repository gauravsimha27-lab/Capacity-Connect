import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Shield,
  TrendingUp,
  Users,
  GraduationCap,
  Fingerprint,
  CheckCircle2,
  Scan,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Award,
  Sparkles,
  X
} from 'lucide-react';
import parliamentHeroBg from '../../assets/images/parliament_hero_bg_1789134514479.jpg';

interface SignInCardProps {
  initialRole?: Role | null;
  onSwitchToRegister?: () => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const SignInCard: React.FC<SignInCardProps> = ({
  initialRole = null,
  onSwitchToRegister,
  onClose,
  isModal = false
}) => {
  const { loginAs, openFaceScanner, authModalRole } = useApp();

  // Selected role determines which sign in option to open:
  // null = show 3 options (Trainee, Trainer, Admin)
  // 'trainee' = open Trainee sign in option
  // 'trainer' = open Trainer sign in option
  // 'admin' = open Admin sign in option
  const [currentRole, setCurrentRole] = useState<Role | null>(initialRole || authModalRole || null);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('Demo2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync when authModalRole or initialRole changes
  useEffect(() => {
    const target = initialRole || authModalRole || null;
    if (target) {
      setCurrentRole(target);
      updateCredentialsForRole(target);
    }
  }, [initialRole, authModalRole]);

  const updateCredentialsForRole = (role: Role) => {
    if (role === 'admin') {
      setIdentifier('priya.sen@moes.gov.in');
    } else if (role === 'trainer') {
      setIdentifier('rajesh.nair@incois.gov.in');
    } else {
      setIdentifier('ananya.sharma@imd.gov.in');
    }
    setPassword('Demo2026!');
    setErrorMsg('');
  };

  const handleSelectRole = (role: Role) => {
    sounds.playNavClick();
    setCurrentRole(role);
    updateCredentialsForRole(role);
  };

  const handleBackToRoleSelection = () => {
    sounds.playNavBack();
    setCurrentRole(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentRole) return;
    setErrorMsg('');

    if (!identifier.trim()) {
      setErrorMsg('Please enter your Email ID or Mobile Number');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      sounds.playScanPing();
      loginAs(currentRole);
      if (onClose) onClose();
    }, 400);
  };

  const handleBiometricClick = () => {
    sounds.playScanPing();
    if (!currentRole) return;
    if (onClose) onClose();
    openFaceScanner(currentRole);
  };

  return (
    <div className="w-full max-w-[620px] mx-auto bg-white rounded-[24px] shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col transition-all">
      {/* ================= TOP GOVERNMENT HEADER ================= */}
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

      {/* ================= STAGE 1: CHOOSE FROM 3 ROLE OPTIONS ================= */}
      {currentRole === null ? (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-md mx-auto">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0052cc] text-xs font-bold uppercase tracking-wider mb-2 border border-blue-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Select Access Portal</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002752] tracking-tight">
              Sign In to CapacityConnect
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Choose your role below to open your customized sign-in portal
            </p>
          </div>

          {/* The 3 Options: Trainee, Trainer, Admin */}
          <div className="grid grid-cols-1 gap-3.5 pt-1">
            {/* OPTION 1: TRAINEE */}
            <div
              onClick={() => handleSelectRole('trainee')}
              className="group p-4 rounded-2xl border-2 border-slate-200 hover:border-[#0052cc] bg-white hover:bg-[#f5f9ff] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-[#0052cc] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-bold text-[#002752] group-hover:text-[#0052cc] transition-colors">
                      Trainee
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 text-[#0052cc]">
                      Officer / Scholar
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Scientific officers, research fellows & trainee candidates
                  </p>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-1">
                    <span>• Competency Passport</span>
                    <span>• Learning Roadmaps</span>
                    <span>• Skill Assessments</span>
                  </div>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#0052cc] text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            {/* OPTION 2: TRAINER */}
            <div
              onClick={() => handleSelectRole('trainer')}
              className="group p-4 rounded-2xl border-2 border-slate-200 hover:border-[#0052cc] bg-white hover:bg-[#f5f9ff] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-[#4338ca] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-bold text-[#002752] group-hover:text-[#0052cc] transition-colors">
                      Trainer
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700">
                      Senior Faculty / Mentor
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Course creators, scientific mentors & evaluation experts
                  </p>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-1">
                    <span>• Course Delivery</span>
                    <span>• Project Grading</span>
                    <span>• Cohort Analytics</span>
                  </div>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#0052cc] text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            {/* OPTION 3: ADMIN */}
            <div
              onClick={() => handleSelectRole('admin')}
              className="group p-4 rounded-2xl border-2 border-slate-200 hover:border-[#0052cc] bg-white hover:bg-[#f5f9ff] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-[#002752] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-bold text-[#002752] group-hover:text-[#0052cc] transition-colors">
                      Admin
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800">
                      Director / Ministry Lead
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    MoES directors, institute heads & workforce intelligence admins
                  </p>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-1">
                    <span>• National Heatmap</span>
                    <span>• Critical Skill Alerts</span>
                    <span>• Governance & Approvals</span>
                  </div>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#0052cc] text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
            <span className="flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-[#0052cc]" />
              <span>Government of India Secure Authentication</span>
            </span>
            {onSwitchToRegister && (
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-[#0052cc] font-bold hover:underline cursor-pointer"
              >
                Need an account? Register here
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ================= STAGE 2: ROLE-SPECIFIC SIGN IN OPTION ================= */
        <div className="grid grid-cols-1 md:grid-cols-12 p-5 sm:p-6 gap-5 sm:gap-6 items-stretch">
          
          {/* LEFT COLUMN: HERO PANEL TAILORED TO ROLE */}
          <div className="md:col-span-5 rounded-[18px] bg-gradient-to-b from-[#eaf4fb] via-[#f1f7fd] to-[#d8ebfc] border border-blue-100 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
            <div>
              {/* Role Indicator Pill */}
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-blue-200 text-[10.5px] font-extrabold text-[#002752] uppercase tracking-wider mb-3">
                {currentRole === 'trainee' && <GraduationCap className="w-3.5 h-3.5 text-[#0052cc]" />}
                {currentRole === 'trainer' && <Users className="w-3.5 h-3.5 text-indigo-600" />}
                {currentRole === 'admin' && <Shield className="w-3.5 h-3.5 text-slate-700" />}
                <span>{currentRole} Portal</span>
              </div>

              <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#002752] leading-tight">
                {currentRole === 'trainee' && (
                  <>
                    Your Skills.<br />
                    <span className="text-[#0052cc]">Our Nation's</span><br />
                    <span className="text-[#0052cc]">Growth.</span>
                  </>
                )}
                {currentRole === 'trainer' && (
                  <>
                    Empower.<br />
                    <span className="text-indigo-700">Guide Scientists.</span><br />
                    <span className="text-indigo-700">Shape Leaders.</span>
                  </>
                )}
                {currentRole === 'admin' && (
                  <>
                    Strategic.<br />
                    <span className="text-[#002752]">Workforce Intel.</span><br />
                    <span className="text-[#0052cc]">National Impact.</span>
                  </>
                )}
              </h1>
              
              <p className="text-[11.5px] text-slate-600 mt-2 leading-relaxed">
                {currentRole === 'trainee' && 'Build verified competencies, track your learning journey, and explore nationwide MoES research projects.'}
                {currentRole === 'trainer' && 'Deliver scientific courses, mentor future geoscientists, and evaluate hands-on competency assessments.'}
                {currentRole === 'admin' && 'Monitor institutional readiness, resolve critical competency gaps, and manage nationwide training allocations.'}
              </p>
            </div>

            {/* Rashtrapati Bhavan Dome Graphic */}
            <div className="my-3 overflow-hidden rounded-xl shadow-xs border border-white/80">
              <img
                src={parliamentHeroBg}
                alt="Rashtrapati Bhavan National Landmark"
                className="w-full h-28 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Role Feature Highlights */}
            <div className="space-y-2 my-1 text-xs">
              {currentRole === 'trainee' && (
                <>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0077b6]" />
                    <span>Personal Competency Passport</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0077b6]" />
                    <span>Dynamic Learning Roadmaps</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0077b6]" />
                    <span>AI Career Matching Opportunities</span>
                  </div>
                </>
              )}
              {currentRole === 'trainer' && (
                <>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Curriculum & Module Deployment</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Trainee Assessment Grading</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Batch Performance Analytics</span>
                  </div>
                </>
              )}
              {currentRole === 'admin' && (
                <>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-700" />
                    <span>Institutional Capability Heatmap</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-700" />
                    <span>Critical Skill Vulnerability Alerts</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#002752] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-700" />
                    <span>National MoES Workforce Oversight</span>
                  </div>
                </>
              )}
            </div>

            {/* Decorative Indian Tricolor Wave at Bottom */}
            <div className="-mx-5 -mb-5 mt-2 h-10 overflow-hidden relative">
              <svg viewBox="0 0 400 70" className="w-full h-full object-cover" preserveAspectRatio="none">
                <path d="M0,45 C90,20 180,60 270,35 C330,20 370,30 400,25 L400,70 L0,70 Z" fill="#003d7a" />
                <path d="M0,35 C90,12 180,50 270,25 C330,10 370,20 400,15 L400,25 C370,30 330,20 270,35 C180,60 90,20 0,45 Z" fill="#138808" />
                <path d="M0,27 C90,5 180,42 270,18 C330,3 370,12 400,8 L400,15 C370,20 330,10 270,25 C180,50 90,12 0,35 Z" fill="#ffffff" />
                <path d="M0,20 C90,-2 180,35 270,10 C330,-5 370,5 400,0 L400,8 C370,12 330,3 270,18 C180,42 90,5 0,27 Z" fill="#ff9933" />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN: DEDICATED SIGN IN FORM FOR THIS ROLE */}
          <div className="md:col-span-7 flex flex-col justify-between px-1 sm:px-2">
            <div>
              {/* Back to 3 Role Options button */}
              <button
                type="button"
                onClick={handleBackToRoleSelection}
                className="inline-flex items-center space-x-1 text-xs font-bold text-[#0052cc] hover:text-[#002752] transition mb-3 cursor-pointer group"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>← Choose Another Role (Trainee / Trainer / Admin)</span>
              </button>

              {/* Title & subtitle */}
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-2xl font-extrabold text-[#002752]">
                    {currentRole === 'trainee' && 'Trainee Sign In'}
                    {currentRole === 'trainer' && 'Trainer Sign In'}
                    {currentRole === 'admin' && 'Administrator Sign In'}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 mb-4">
                  {currentRole === 'trainee' && 'Sign in to access your Trainee Competency Passport'}
                  {currentRole === 'trainer' && 'Sign in to access course delivery & mentorship dashboard'}
                  {currentRole === 'admin' && 'Sign in with institutional credentials for MoES governance'}
                </p>
              </div>

              {errorMsg && (
                <div className="mb-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Identifier Input */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Official Email ID / Mobile Number
                  </label>
                  <div className="border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                    <User className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g., officer@nic.in / email@moes.gov.in"
                      className="w-full text-xs sm:text-sm outline-none text-slate-800 placeholder-slate-400 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center bg-white focus-within:border-[#0052cc] focus-within:ring-1 focus-within:ring-[#0052cc] transition">
                    <Lock className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full text-xs sm:text-sm outline-none text-slate-800 placeholder-slate-400 font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600 ml-1.5 focus:outline-none cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Forgot Password Link */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playNavClick();
                      setErrorMsg('Password reset instructions dispatched to registered email.');
                    }}
                    className="text-xs font-semibold text-[#0052cc] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Primary Sign In Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 bg-[#002b66] hover:bg-[#001f4d] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {loading
                      ? 'Authenticating...'
                      : `Sign In as ${currentRole.charAt(0).toUpperCase() + currentRole.slice(1)}`}
                  </span>
                </button>
              </form>

              {/* OR Divider */}
              <div className="flex items-center my-3">
                <div className="flex-1 h-px bg-slate-200"></div>
                <span className="px-3 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                  OR
                </span>
                <div className="flex-1 h-px bg-slate-200"></div>
              </div>

              {/* Biometric Face ID Scanner Box */}
              <div
                onClick={handleBiometricClick}
                className="p-3.5 rounded-2xl border-2 border-cyan-200 hover:border-cyan-500 bg-gradient-to-r from-cyan-50/70 to-sky-50/70 dark:from-cyan-950/30 dark:to-sky-950/30 transition cursor-pointer flex items-center space-x-3.5 group shadow-xs hover:shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                  <Scan className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight flex items-center space-x-2">
                    <span>AI Biometric Face Scanner & Sign-In</span>
                    <span className="text-[10px] font-mono font-bold text-cyan-700 bg-cyan-100 dark:bg-cyan-900/60 dark:text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-300 dark:border-cyan-700">
                      HUD v3.2
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center space-x-1.5">
                    <span>468 3D landmarks • Zero-knowledge match</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom links */}
            <div>
              {/* Secure Login Footer */}
              <div className="flex items-center justify-center space-x-2 text-xs text-slate-500 mt-4">
                <Shield className="w-4 h-4 text-[#0052cc]" />
                <span className="font-semibold text-slate-700">Secure MoES Portal</span>
                <span>• 256-bit Encrypted</span>
              </div>

              {/* Switch to Register link */}
              {onSwitchToRegister && (
                <div className="text-center text-xs text-slate-500 mt-3 pt-2 border-t border-slate-100">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToRegister}
                    className="text-[#0052cc] font-bold hover:underline cursor-pointer"
                  >
                    Create Account here
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
