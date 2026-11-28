import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import {
  Sparkles,
  User,
  Lock,
  Mail,
  Building2,
  Briefcase,
  Camera,
  Scan,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  GraduationCap,
  AlertCircle,
  X,
  ChevronDown,
  Check
} from 'lucide-react';

import parliamentHeroBg from '../../assets/images/parliament_hero_bg_1789134514479.jpg';
import indiaMapNetwork from '../../assets/images/india_map_network_1789139173069.jpg';

interface AuthPortalCardProps {
  initialMode?: 'signin' | 'register';
  isModal?: boolean;
  onClose?: () => void;
}

export const AuthPortalCard: React.FC<AuthPortalCardProps> = ({
  initialMode = 'signin',
  isModal = false,
  onClose
}) => {
  const { loginAs, openFaceScanner, registerNewUser, addNotification } = useApp();

  const [mode, setMode] = useState<'signin' | 'register'>(initialMode);

  // Sync mode when initialMode prop changes
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // Sign in state
  const [signInIdentifier, setSignInIdentifier] = useState('trainee@capacityconnect.demo');
  const [signInPassword, setSignInPassword] = useState('Demo2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [signInError, setSignInError] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRole, setRegRole] = useState<Role>('trainee');
  const [regOrganization, setRegOrganization] = useState('India Meteorological Department (IMD)');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regFaceScanOptIn, setRegFaceScanOptIn] = useState(true);
  const [regError, setRegError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  // Quick Demo sign in
  const handleQuickSignIn = (targetRole: Role) => {
    sounds.playScanPing();
    loginAs(targetRole);
    if (onClose) onClose();
  };

  // Biometric Face ID login
  const handleBiometricClick = () => {
    sounds.playScanPing();
    if (onClose) onClose();
    openFaceScanner('trainee');
  };

  // Handle manual sign in
  const handleManualSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignInError('');

    if (!signInIdentifier.trim()) {
      setSignInError('Please enter your Email ID or Mobile Number.');
      return;
    }

    setIsSigningIn(true);
    setTimeout(() => {
      setIsSigningIn(false);
      const lower = signInIdentifier.trim().toLowerCase();

      if (lower.includes('admin')) {
        sounds.playScanPing();
        loginAs('admin');
        if (onClose) onClose();
      } else if (lower.includes('trainer')) {
        sounds.playScanPing();
        loginAs('trainer');
        if (onClose) onClose();
      } else {
        sounds.playScanPing();
        loginAs('trainee');
        if (onClose) onClose();
      }
    }, 450);
  };

  // Handle register submit
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim()) {
      setRegError('Please provide your full legal name.');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setRegError('Please enter an official government email address.');
      return;
    }
    if (regPassword && regPassword !== regConfirmPassword) {
      setRegError('Passwords do not match. Please verify your passwords.');
      return;
    }

    setIsRegistering(true);
    sounds.playAuthSuccess();

    registerNewUser({
      name: regName.trim(),
      email: regEmail.trim(),
      role: regRole,
      organization: regOrganization,
      department: 'Competency Intelligence Unit',
      designation: regRole === 'trainer' ? 'Senior Faculty Trainer' : regRole === 'admin' ? 'Department Administrator' : 'Scientific Research Fellow',
      wmoLicenseNumber: `WMO-${Math.floor(1000 + Math.random() * 9000)}`
    });

    addNotification({
      title: 'Registration Successful',
      message: `Welcome ${regName.trim()}! Your official profile has been provisioned under ${regOrganization}.`,
      type: 'achievement'
    });

    setTimeout(() => {
      setIsRegistering(false);
      if (regFaceScanOptIn) {
        if (onClose) onClose();
        openFaceScanner(regRole);
      } else {
        loginAs(regRole);
        if (onClose) onClose();
      }
    }, 1000);
  };

  return (
    <div className="w-full bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col transition-all">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER BAR */}
      {/* ========================================================================= */}
      <div className="px-6 sm:px-8 py-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-white">
        {/* Left Brand Identity */}
        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#03234b] text-white flex items-center justify-center shadow-sm shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-black tracking-tight text-lg sm:text-xl text-[#03234b] font-mono">
                CAPACITY<span className="font-sans">CONNECT</span>
              </span>
              <span className="bg-[#03234b] text-white text-[11px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                AI
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Government of India • Competency Intelligence Portal
            </p>
          </div>
        </div>

        {/* Right Motto & Tricolor Bar */}
        <div className="flex items-center space-x-4 ml-auto">
          <div className="hidden md:flex flex-col items-end">
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
              <span>Better Skills</span>
              <span className="text-slate-300">|</span>
              <span>Stronger Workforce</span>
              <span className="text-slate-300">|</span>
              <span>A Smarter India</span>
            </div>
            <div className="w-12 h-1.5 rounded-full flex overflow-hidden mt-1.5 shadow-2xs">
              <div className="w-1/3 bg-[#ff9933]"></div>
              <div className="w-1/3 bg-white border-y border-slate-200"></div>
              <div className="w-1/3 bg-[#138808]"></div>
            </div>
          </div>

          {/* Close button if inside modal */}
          {isModal && onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close portal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN 2-COLUMN PORTAL CONTAINER */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch bg-white">
        
        {/* ======================================================================= */}
        {/* LEFT COLUMN: HERO & VALUE PROPOSITION */}
        {/* ======================================================================= */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#eaf4fd] via-[#f2f8fd] to-[#d8eefc] border border-blue-100/70 p-6 flex flex-col justify-between relative overflow-hidden shadow-xs">
          
          {mode === 'signin' ? (
            /* Sign In Left Story */
            <div className="flex flex-col h-full justify-between space-y-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-[1.12] tracking-tight">
                  Your Skills.<br />
                  <span className="text-[#0057d9]">Our Nation's</span><br />
                  <span className="text-[#0057d9]">Growth.</span>
                </h1>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  CapacityConnect AI helps you build your skills, find the right opportunities, and contribute to a developed India.
                </p>
              </div>

              {/* Rashtrapati Bhavan / Parliament Landmark Graphic */}
              <div className="my-2 relative rounded-2xl overflow-hidden shadow-md border-2 border-white/90 group">
                <img
                  src={parliamentHeroBg}
                  alt="Government of India - National Governance Landmark"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10.5px] font-bold text-slate-800 flex items-center space-x-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Rashtrapati Bhavan • New Delhi</span>
                </div>
              </div>

              {/* 3 Feature Rows */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Discover</div>
                    <div className="text-[11px] text-slate-500">Your Competency Profile</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Access</div>
                    <div className="text-[11px] text-slate-500">Training & Opportunities</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Grow</div>
                    <div className="text-[11px] text-slate-500">Your Career & Nation</div>
                  </div>
                </div>
              </div>

              {/* Bottom Tricolor Decorative Ribbon */}
              <div className="mt-3 -mx-6 -mb-6 h-6 bg-gradient-to-r from-[#ff9933] via-white to-[#138808] opacity-85 rounded-b-2xl border-t border-white/60"></div>
            </div>
          ) : (
            /* Register Left Story */
            <div className="flex flex-col h-full justify-between space-y-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-[1.12] tracking-tight">
                  Join<br />
                  <span className="text-[#0057d9]">CapacityConnect AI</span>
                </h1>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  Build your profile, unlock opportunities and be a part of India's progress.
                </p>
              </div>

              {/* 3 Feature Rows */}
              <div className="space-y-3 my-2">
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Access</div>
                    <div className="text-[11px] text-slate-500">Skill Development Programs</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Explore</div>
                    <div className="text-[11px] text-slate-500">Job & Career Opportunities</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">Be Part of</div>
                    <div className="text-[11px] text-slate-500">a Skilled India</div>
                  </div>
                </div>
              </div>

              {/* India Network Map Graphic */}
              <div className="my-2 relative rounded-2xl overflow-hidden shadow-md border-2 border-white/90 group">
                <img
                  src={indiaMapNetwork}
                  alt="National Digital Skill Network of India"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10.5px] font-bold text-slate-800 flex items-center space-x-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0057d9] animate-pulse"></span>
                  <span>Pan-India Research & Talent Grid</span>
                </div>
              </div>

              {/* Bottom Oceanic Ribbon */}
              <div className="mt-3 -mx-6 -mb-6 h-6 bg-gradient-to-r from-[#0284c7] via-[#38bdf8] to-[#0ea5e9] opacity-85 rounded-b-2xl border-t border-white/60"></div>
            </div>
          )}

        </div>

        {/* ======================================================================= */}
        {/* RIGHT COLUMN: FORMS (SIGN IN OR REGISTER) */}
        {/* ======================================================================= */}
        <div className="lg:col-span-7 flex flex-col justify-center px-1 sm:px-4">
          
          {mode === 'signin' ? (
            /* SIGN IN FORM */
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#03234b]">
                  Welcome Back!
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Sign in to your CapacityConnect AI account
                </p>
              </div>

              {signInError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{signInError}</span>
                </div>
              )}

              <form onSubmit={handleManualSignIn} className="space-y-3.5 pt-1">
                {/* Email / Mobile Field */}
                <div>
                  <div className="border border-slate-200 focus-within:border-[#0057d9] focus-within:ring-2 focus-within:ring-[#0057d9]/10 rounded-xl flex items-center px-3.5 py-3 bg-white transition-all">
                    <User className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                      type="text"
                      value={signInIdentifier}
                      onChange={(e) => setSignInIdentifier(e.target.value)}
                      placeholder="Email ID / Mobile Number"
                      className="w-full text-xs sm:text-sm outline-none text-slate-900 placeholder-slate-400 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="border border-slate-200 focus-within:border-[#0057d9] focus-within:ring-2 focus-within:ring-[#0057d9]/10 rounded-xl flex items-center px-3.5 py-3 bg-white transition-all">
                    <Lock className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full text-xs sm:text-sm outline-none text-slate-900 placeholder-slate-400 font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600 ml-2 focus:outline-none cursor-pointer"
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
                      setSignInError('Password reset link sent to your registered government mailbox.');
                    }}
                    className="text-xs font-semibold text-[#0057d9] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Primary Sign In Button */}
                <button
                  type="submit"
                  disabled={isSigningIn}
                  className="w-full py-3.5 px-4 bg-[#03234b] hover:bg-[#021834] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-75"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{isSigningIn ? 'Signing In...' : 'Sign In'}</span>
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

              {/* Biometric Face ID Scanner Card */}
              <div
                onClick={handleBiometricClick}
                className="p-3.5 rounded-2xl border-2 border-cyan-200 hover:border-cyan-500 bg-gradient-to-r from-cyan-50/70 to-sky-50/70 dark:from-cyan-950/30 dark:to-sky-950/30 transition-all cursor-pointer flex items-center space-x-3.5 shadow-xs hover:shadow-md group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                  <Scan className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 leading-tight flex items-center space-x-1.5">
                    <span>AI Biometric Face Scanner</span>
                    <span className="text-[10px] font-mono font-bold text-cyan-700 bg-cyan-100 px-1.5 py-0.2 rounded-md">
                      HUD v3.2
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Encrypted neural landmarks & zero-knowledge login
                  </div>
                </div>
                <div className="text-xs font-bold text-white bg-teal-600 px-3 py-1.5 rounded-xl shadow-xs group-hover:bg-teal-700 transition-colors">
                  Face Sign-In
                </div>
              </div>

              {/* Quick Persona Demo Switchers */}
              <div className="pt-2">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  1-Click Demonstration Personas
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('trainee')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-slate-800 hover:bg-slate-50 transition text-center cursor-pointer"
                  >
                    <div className="text-xs font-bold text-slate-900">Trainee</div>
                    <div className="text-[10px] text-slate-500">Ananya Sharma</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('trainer')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-slate-800 hover:bg-slate-50 transition text-center cursor-pointer"
                  >
                    <div className="text-xs font-bold text-slate-900">Trainer</div>
                    <div className="text-[10px] text-slate-500">Dr. Rajesh Nair</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('admin')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-slate-800 hover:bg-slate-50 transition text-center cursor-pointer"
                  >
                    <div className="text-xs font-bold text-slate-900">Admin</div>
                    <div className="text-[10px] text-slate-500">Dr. Priya Sen</div>
                  </button>
                </div>
              </div>

              {/* Secure Login Note */}
              <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-400 pt-1">
                <Shield className="w-4 h-4 text-[#0057d9]" />
                <span className="font-semibold text-slate-700">Secure Login</span>
                <span>• Your data is safe with us</span>
              </div>

              {/* Switch to Register link */}
              <div className="text-center text-xs text-slate-600 pt-2 border-t border-slate-100">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    sounds.playNavClick();
                    setMode('register');
                    setSignInError('');
                  }}
                  className="text-[#0057d9] font-bold hover:underline cursor-pointer"
                >
                  Register here
                </button>
              </div>
            </div>
          ) : (
            /* REGISTER FORM (CREATE YOUR ACCOUNT) */
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#03234b]">
                  Create Your Account
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill in the details to get started
                </p>
              </div>

              {regError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              <form onSubmit={handleRegisterSubmit} className="space-y-3 pt-1">
                {/* Full Legal Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Legal Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="border border-slate-200 focus-within:border-[#0057d9] focus-within:ring-2 focus-within:ring-[#0057d9]/10 rounded-xl flex items-center px-3.5 py-2.5 bg-white transition-all">
                    <User className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g., Dr. Vikram Sarabhai"
                      className="w-full text-xs sm:text-sm outline-none text-slate-900 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Official Government Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Official Government Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="border border-slate-200 focus-within:border-[#0057d9] focus-within:ring-2 focus-within:ring-[#0057d9]/10 rounded-xl flex items-center px-3.5 py-2.5 bg-white transition-all">
                    <Mail className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="officer@moes.gov.in / @nic.in"
                      className="w-full text-xs sm:text-sm outline-none text-slate-900 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* 2-Column: Organization & Designation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Organization / Institute
                    </label>
                    <div className="border border-slate-200 focus-within:border-[#0057d9] rounded-xl flex items-center px-3.5 py-2.5 bg-white transition-all">
                      <Building2 className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <input
                        type="text"
                        value={regOrganization}
                        onChange={(e) => setRegOrganization(e.target.value)}
                        placeholder="e.g., IMD (Weather & Climate)"
                        className="w-full text-xs outline-none text-slate-900 placeholder-slate-400 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Designation / Role
                    </label>
                    <div className="border border-slate-200 focus-within:border-[#0057d9] rounded-xl flex items-center px-3 py-2 bg-white transition-all relative">
                      <Briefcase className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <select
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value as Role)}
                        className="w-full text-xs bg-transparent outline-none text-slate-900 font-medium cursor-pointer pr-4"
                      >
                        <option value="trainee">Trainee / Scientific Officer</option>
                        <option value="trainer">Trainer / Senior Faculty</option>
                        <option value="admin">Admin / Department Head</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* 2-Column: Password & Confirm Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="border border-slate-200 focus-within:border-[#0057d9] rounded-xl flex items-center px-3.5 py-2.5 bg-white transition-all">
                      <Lock className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Create a strong password"
                        className="w-full text-xs outline-none text-slate-900 placeholder-slate-400 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Confirm Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="border border-slate-200 focus-within:border-[#0057d9] rounded-xl flex items-center px-3.5 py-2.5 bg-white transition-all">
                      <Lock className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <input
                        type="password"
                        required
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full text-xs outline-none text-slate-900 placeholder-slate-400 font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Biometric Face ID Enrollment Checkbox Card */}
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0057d9] flex items-center justify-center shrink-0">
                      <Camera className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Biometric Face ID Enrollment
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Scan face immediately after submitting to enable 1-click biometric login
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={regFaceScanOptIn}
                    onChange={(e) => setRegFaceScanOptIn(e.target.checked)}
                    className="w-4 h-4 text-[#0057d9] accent-[#03234b] rounded cursor-pointer"
                  />
                </div>

                {/* Complete Registration Button */}
                <button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full py-3.5 px-4 bg-[#03234b] hover:bg-[#021834] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-75"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{isRegistering ? 'Processing Registration...' : 'Complete Registration'}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </form>

              {/* Already registered link */}
              <div className="text-center text-xs text-slate-600 pt-2 border-t border-slate-100">
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => {
                    sounds.playNavClick();
                    setMode('signin');
                    setRegError('');
                  }}
                  className="text-[#0057d9] font-bold hover:underline cursor-pointer"
                >
                  Sign in here
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
