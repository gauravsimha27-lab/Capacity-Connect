import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import confetti from 'canvas-confetti';
import { CapacityConnectLogo } from '../common/CapacityConnectLogo';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Award,
  Target,
  GraduationCap,
  Briefcase,
  Shield,
  CheckCircle2,
  Presentation,
  ShieldCheck,
  BookMarked,
  MessageSquare,
  BarChart,
  Star,
  Users,
  BarChart3,
  FileText,
  Sliders,
  Cpu,
  ArrowLeft,
  Check,
  Sparkles,
  ExternalLink,
  Sun,
  Moon
} from 'lucide-react';

interface PortalSignPagesProps {
  initialRole?: Role | null;
  onClose?: () => void;
  isModal?: boolean;
}

export const PortalSignPages: React.FC<PortalSignPagesProps> = ({
  initialRole = 'trainee',
  onClose,
  isModal = false
}) => {
  const { loginAs, setRole, setActiveTab, addToast, goBack, theme, toggleTheme } = useApp();

  // Active role can be 'trainee' | 'trainer' | 'admin'
  const [activePortal, setActivePortal] = useState<'trainee' | 'trainer' | 'admin'>(() => {
    if (initialRole === 'trainer' || initialRole === 'admin') {
      return initialRole;
    }
    return 'trainee';
  });

  // Sync activePortal if initialRole changes
  useEffect(() => {
    if (initialRole === 'trainer' || initialRole === 'admin' || initialRole === 'trainee') {
      setActivePortal(initialRole);
    }
  }, [initialRole]);

  // Form State
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationMode, setRegistrationMode] = useState(false);

  // Pre-fill default credentials based on active portal
  useEffect(() => {
    if (activePortal === 'trainee') {
      setEmailOrPhone('ananya.sharma@moes.gov.in');
      setPassword('Trainee@MoES2026');
    } else if (activePortal === 'trainer') {
      setEmailOrPhone('rajesh.ramanathan@moes.gov.in');
      setPassword('Trainer@MoES2026');
    } else {
      setEmailOrPhone('priya.sundaram@moes.gov.in');
      setPassword('Admin@MoES2026');
    }
    setRegistrationMode(false);
  }, [activePortal]);

  // Handle switching portals
  const handleSwitchPortal = (newPortal: 'trainee' | 'trainer' | 'admin') => {
    sounds.playNavClick();
    setActivePortal(newPortal);
  };

  // Handle Sign In submission
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    sounds.playNavClick();

    setTimeout(() => {
      setIsSubmitting(false);
      sounds.playAuthSuccess();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });

      const portalNames = {
        trainee: 'Trainee Workspace (Ananya Sharma)',
        trainer: 'Trainer Command Center (Dr. Rajesh Ramanathan)',
        admin: 'Apex Directorate (Dr. Priya Sundaram)'
      };

      addToast(
        'success',
        `Authenticated Successfully`,
        `Welcome to ${portalNames[activePortal]}.`
      );

      loginAs(activePortal);
      if (onClose) onClose();
    }, 450);
  };

  // Handle Register click
  const handleRegisterClick = () => {
    sounds.playNavClick();
    setRegistrationMode(true);
    addToast(
      'info',
      `${activePortal.toUpperCase()} Registration`,
      `Please review credentials or proceed with official MoES Gov ID creation.`
    );
  };

  // Quick autofill helper
  const handleDemoFill = () => {
    sounds.playNavClick();
    if (activePortal === 'trainee') {
      setEmailOrPhone('ananya.sharma@moes.gov.in');
      setPassword('Trainee@MoES2026');
    } else if (activePortal === 'trainer') {
      setEmailOrPhone('rajesh.ramanathan@moes.gov.in');
      setPassword('Trainer@MoES2026');
    } else {
      setEmailOrPhone('priya.sundaram@moes.gov.in');
      setPassword('Admin@MoES2026');
    }
  };

  // --------------------------------------------------------------------------
  // THEME CONFIGURATION ACCORDING TO USER'S 3 IMAGES
  // --------------------------------------------------------------------------
  const isTrainee = activePortal === 'trainee';
  const isTrainer = activePortal === 'trainer';
  const isAdmin = activePortal === 'admin';

  // Primary Action Button Colors
  const getButtonBg = () => {
    if (isTrainee) return 'bg-[#0052cc] hover:bg-[#0047b3] text-white shadow-blue-500/20';
    if (isTrainer) return 'bg-[#00594C] hover:bg-[#00473d] text-white shadow-emerald-500/20';
    return 'bg-[#6b46c1] hover:bg-[#5b37b0] text-white shadow-purple-500/20';
  };

  const getSecondaryButton = () => {
    if (isTrainee) return 'border-[#0052cc] text-[#0052cc] hover:bg-blue-50';
    if (isTrainer) return 'border-[#00594C] text-[#00594C] hover:bg-emerald-50';
    return 'border-[#6b46c1] text-[#6b46c1] hover:bg-purple-50';
  };

  const getForgotLinkColor = () => {
    if (isTrainee) return 'text-[#0052cc] hover:underline';
    if (isTrainer) return 'text-[#00594C] hover:underline';
    return 'text-[#6b46c1] hover:underline';
  };

  return (
    <div
      className="w-full min-h-screen transition-colors duration-200 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col"
    >
      {/* --------------------------------------------------------------------- */}
      {/* 1. TOP PORTAL SWITCHER & RETURN BAR                                   */}
      {/* --------------------------------------------------------------------- */}
      <div
        className="w-full px-4 sm:px-8 py-2.5 border-b flex flex-wrap items-center justify-between gap-3 bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
      >
        <div className="flex items-center space-x-2.5">
          <button
            type="button"
            onClick={() => {
              sounds.playNavBack();
              if (onClose) {
                onClose();
              } else {
                setRole('public');
                setActiveTab('landing');
              }
            }}
            className="flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition cursor-pointer bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-white shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Main Portal</span>
          </button>

          <span className="hidden md:inline text-xs font-medium text-slate-400">
            • Select Portal Sign In View:
          </span>
        </div>

        {/* 3 Portal Tabs Switcher (Trainee, Trainer, Admin) */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => handleSwitchPortal('trainee')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              isTrainee
                ? 'bg-[#0052cc] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Trainee Portal (Pic 1)</span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchPortal('trainer')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              isTrainer
                ? 'bg-[#00594C] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Trainer Portal (Pic 2)</span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchPortal('admin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              isAdmin
                ? 'bg-[#6b46c1] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Portal (Pic 3)</span>
          </button>
        </div>
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* 2. HEADER BRANDING (CapacityConnect AI + Government of India)         */}
      {/* --------------------------------------------------------------------- */}
      <header
        className="w-full px-4 sm:px-8 lg:px-12 py-4 border-b flex items-center justify-between bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
      >
        <div className="flex items-center space-x-3">
          <CapacityConnectLogo size="md" variant="full" />
        </div>

        {/* Center/Right Nav Links */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          <nav className="hidden sm:flex items-center space-x-5 text-xs font-semibold">
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('landing');
              }}
              className="hover:underline cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              Home
            </button>
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('landing');
              }}
              className="hover:underline cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              About
            </button>
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('knowledge');
              }}
              className="hover:underline cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              Help
            </button>
          </nav>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Active Portal Header Action Button */}
          <button
            type="button"
            onClick={handleSignIn}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer ${getButtonBg()}`}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* --------------------------------------------------------------------- */}
      {/* 3. HERO SECTION (SPLIT: HEADLINE + GRAPHIC ON LEFT, LOGIN ON RIGHT)   */}
      {/* --------------------------------------------------------------------- */}
      <section className="w-full flex-1 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ===================== LEFT COLUMN ===================== */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tag Badge */}
            <div>
              <span
                className={`text-xs sm:text-sm font-extrabold tracking-widest uppercase ${
                  isTrainee
                    ? 'text-[#0052cc]'
                    : isTrainer
                    ? 'text-[#00594C]'
                    : 'text-[#a855f7]'
                }`}
              >
                {isTrainee
                  ? 'TRAINEE PORTAL'
                  : isTrainer
                  ? 'TRAINER PORTAL'
                  : 'ADMIN PORTAL'}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white"
            >
              {isTrainee && (
                <>
                  Learn Today,
                  <br />
                  <span className="text-[#0052cc] dark:text-sky-400">Build Tomorrow</span>
                </>
              )}
              {isTrainer && (
                <>
                  Empower Learners.
                  <br />
                  <span className="text-[#00594C] dark:text-emerald-400">Build a Skilled India.</span>
                </>
              )}
              {isAdmin && (
                <>
                  Monitor. Manage.
                  <br />
                  <span className="text-purple-600 dark:text-purple-400">Drive Change.</span>
                </>
              )}
            </h1>

            {/* Subtitle description */}
            <p
              className="text-sm sm:text-base leading-relaxed max-w-xl text-slate-600 dark:text-slate-300"
            >
              {isTrainee &&
                'Access personalized learning paths, track your progress and build the skills for a better tomorrow.'}
              {isTrainer &&
                'Create learning programs, track trainee progress and make a real impact in skill development.'}
              {isAdmin &&
                'Oversee operations, manage users, create programs and ensure a seamless learning ecosystem.'}
            </p>

            {/* Hero Graphic Card (Reproducing visual from Pic 1, 2, 3) */}
            <div className="pt-2">
              <div
                className={`relative rounded-2xl sm:rounded-3xl overflow-hidden border shadow-lg h-56 sm:h-72 w-full flex items-center justify-center ${
                  isAdmin
                    ? 'bg-purple-50/40 dark:bg-slate-900 border-purple-100 dark:border-slate-800'
                    : isTrainee
                    ? 'bg-sky-50/50 dark:bg-slate-900 border-sky-100 dark:border-slate-800'
                    : 'bg-emerald-50/50 dark:bg-slate-900 border-emerald-100 dark:border-slate-800'
                }`}
              >
                {/* Background Image matching each portal style */}
                <img
                  src={
                    isTrainee
                      ? 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop'
                      : isTrainer
                      ? 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop'
                      : 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop'
                  }
                  alt="Portal Hero Visual"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />

                {/* Ambient gradient overlay */}
                <div
                  className={`absolute inset-0 ${
                    isAdmin
                      ? 'bg-gradient-to-t from-purple-950/80 via-transparent to-transparent'
                      : isTrainee
                      ? 'bg-gradient-to-t from-[#002752]/80 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-[#064e3b]/80 via-transparent to-transparent'
                  }`}
                />

                {/* Overlaid UI Highlights matching Pic 1, 2, 3 */}
                {isTrainee && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 text-white">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-wider uppercase text-sky-200">
                        OFFICER SCHOLAR TRACK
                      </span>
                      <div className="text-sm sm:text-base font-bold flex items-center space-x-2">
                        <span>Build Your Future</span>
                      </div>
                    </div>
                    {/* Stacked Notebook tabs from Image 1: LEARN, PRACTICE, GROW */}
                    <div className="flex items-center space-x-1.5">
                      <span className="bg-white/90 text-[#002752] text-[10px] font-bold px-2 py-1 rounded shadow-xs">
                        LEARN
                      </span>
                      <span className="bg-sky-500/90 text-white text-[10px] font-bold px-2 py-1 rounded shadow-xs">
                        PRACTICE
                      </span>
                      <span className="bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-1 rounded shadow-xs">
                        GROW
                      </span>
                    </div>
                  </div>
                )}

                {isTrainer && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 text-white">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase text-emerald-200">
                        FACULTY MENTORSHIP
                      </span>
                      <div className="text-sm sm:text-base font-bold">
                        Empower Learners & Build Modules
                      </div>
                    </div>
                    <div className="bg-emerald-800/90 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-emerald-600/50 text-[11px] font-bold">
                      Interactive Curriculum Active
                    </div>
                  </div>
                )}

                {isAdmin && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 text-white">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase text-purple-300">
                        APEX OPERATIONS
                      </span>
                      <div className="text-sm sm:text-base font-bold">
                        Autonomous Competency Oversight
                      </div>
                    </div>
                    <div className="bg-purple-950/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-purple-700/50 text-[11px] font-mono font-bold text-purple-200">
                      AES-256 ENCRYPTED
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* ===================== RIGHT COLUMN: LOGIN CARD ===================== */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-800 relative text-slate-900 dark:text-slate-100">
              
              {/* Card Header */}
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {isTrainee && 'Trainee Login'}
                  {isTrainer && 'Trainer Login'}
                  {isAdmin && 'Admin Login'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isTrainee && 'Welcome back! Sign in to continue your learning journey.'}
                  {isTrainer && 'Welcome back! Sign in to manage your training programs.'}
                  {isAdmin && 'Welcome back! Sign in to access your administrative dashboard.'}
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSignIn} className="space-y-4">
                
                {/* 1. Email ID / Mobile Number */}
                <div className="space-y-1.5">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      placeholder="Email ID / Mobile Number"
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-slate-50/70 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0052cc] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* 2. Password */}
                <div className="space-y-1.5">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full pl-10 pr-10 py-2.5 sm:py-3 bg-slate-50/70 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0052cc] focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <label className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded text-blue-600 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-blue-500 cursor-pointer"
                    />
                    <span>Remember Me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      sounds.playNavClick();
                      addToast(
                        'info',
                        'Password Recovery',
                        `A password reset token has been dispatched to your official MoES registered email.`
                      );
                    }}
                    className={`font-semibold cursor-pointer ${getForgotLinkColor()}`}
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Primary Sign In Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition cursor-pointer shadow-md active:scale-[0.99] ${getButtonBg()}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>{isSubmitting ? 'Verifying Credentials...' : 'Sign In'}</span>
                  </button>
                </div>

                {/* Quick Auto-Fill Demo Credentials Pill */}
                <div className="text-center pt-0.5">
                  <button
                    type="button"
                    onClick={handleDemoFill}
                    className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline transition cursor-pointer"
                  >
                    Auto-fill verified demo credentials ({activePortal.toUpperCase()})
                  </button>
                </div>

                {/* OR Divider */}
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                  <span className="shrink-0 mx-4 text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase">
                    OR
                  </span>
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                </div>

                {/* Secondary Register Button */}
                <button
                  type="button"
                  onClick={handleRegisterClick}
                  className={`w-full py-2.5 sm:py-3 px-4 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition cursor-pointer bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-white ${getSecondaryButton()}`}
                >
                  <User className="w-4 h-4" />
                  <span>
                    {isTrainee && 'Register as Trainee →'}
                    {isTrainer && 'Register as Trainer →'}
                    {isAdmin && 'Register as Admin →'}
                  </span>
                </button>
              </form>

              {/* Registration notice modal/state */}
              {registrationMode && (
                <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">MoES Official Registration:</span>
                    <button
                      onClick={() => setRegistrationMode(false)}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-2">
                    Government officer accounts are synced via Capacity Building Commission (CBC) & National Portal.
                  </p>
                  <button
                    type="button"
                    onClick={handleSignIn}
                    className="w-full py-1.5 bg-slate-800 dark:bg-blue-600 hover:bg-slate-900 dark:hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition cursor-pointer"
                  >
                    Quick-Provision & Enter As {activePortal.toUpperCase()}
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 4. FEATURE GRID SECTION (Matching Pic 1, 2, 3)                        */}
      {/* --------------------------------------------------------------------- */}
      {/* === PIC 1: TRAINEE PORTAL ("Why Trainee Portal? Your Growth. Our Priority.") === */}
      {isTrainee && (
        <section className="w-full py-12 px-4 sm:px-8 lg:px-12 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Why Trainee Portal?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Your Growth. Our Priority.
              </p>
            </div>

            {/* 4 Cards in Pic 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition shadow-xs hover:shadow-md group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#0052cc] dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Personalized Learning Paths
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Get custom learning recommendations based on your goals.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition shadow-xs hover:shadow-md group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#0052cc] dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <TrendingUp className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Track Your Progress
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Monitor your skills growth and achievements.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition shadow-xs hover:shadow-md group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#0052cc] dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Award className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Get Certified
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Earn certificates and showcase your skills.
                </p>
              </div>

              {/* Card 4 */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 transition shadow-xs hover:shadow-md group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#0052cc] dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Target className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Achieve Your Goals
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Build a stronger career with relevant skills.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* === PIC 2: TRAINER PORTAL ("What You Can Do. Tools to help you train, guide and grow.") === */}
      {isTrainer && (
        <section className="w-full py-12 px-4 sm:px-8 lg:px-12 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                What You Can Do
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Tools to help you train, guide and grow.
              </p>
            </div>

            {/* 6 Cards (2 rows of 3) matching Pic 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 1 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <Presentation className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Create & Manage Training Programs
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Design and schedule programs for your trainees.
                </p>
              </div>

              {/* 2 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Track Trainee Performance
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Monitor progress and assessments in real time.
                </p>
              </div>

              {/* 3 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <BookMarked className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Access Learning Resources
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Share and manage study materials.
                </p>
              </div>

              {/* 4 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Provide Feedback
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Help trainees improve with detailed feedback.
                </p>
              </div>

              {/* 5 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <BarChart className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  View Reports
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Get insights with performance analytics.
                </p>
              </div>

              {/* 6 */}
              <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/50 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-emerald-900/80 text-[#00594C] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center mb-4 shadow-2xs">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Build Your Reputation
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Showcase your expertise and achievements.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* === PIC 3: ADMIN PORTAL ("Key Features. Complete control. Greater impact.") === */}
      {isAdmin && (
        <section className="w-full py-12 px-4 sm:px-8 lg:px-12 bg-purple-50/30 dark:bg-[#0b0f19] border-t border-purple-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Key Features
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Complete control. Greater impact.
              </p>
            </div>

            {/* 6 Cards in Pic 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 1 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Manage Users & Roles
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Add, edit and manage trainees, trainers and staff.
                </p>
              </div>

              {/* 2 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Monitor Performance
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Track overall progress and outcomes.
                </p>
              </div>

              {/* 3 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Generate Reports
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Create detailed reports and analytics.
                </p>
              </div>

              {/* 4 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Control Operations
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Manage programs, workflows and settings.
                </p>
              </div>

              {/* 5 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  Ensure Compliance
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Maintain data security and government standards.
                </p>
              </div>

              {/* 6 */}
              <div className="p-6 rounded-2xl border border-purple-100 dark:border-slate-800 bg-white dark:bg-[#131826] hover:bg-purple-50/60 dark:hover:bg-slate-850 transition shadow-xs group">
                <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  System Configuration
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Customize platform settings and integrations.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* 5. BOTTOM QUOTE BANNER SECTION (Matching Pic 1, 2, 3)                 */}
      {/* --------------------------------------------------------------------- */}
      {/* Pic 1: Mountain twilight banner with stats */}
      {isTrainee && (
        <section className="relative w-full py-12 px-4 sm:px-8 lg:px-12 overflow-hidden text-white">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop"
            alt="Twilight Mountains"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#001733]/75 backdrop-blur-[1px]"></div>

          <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 z-10">
            <div>
              <p className="text-lg sm:text-xl font-bold tracking-tight italic">
                &ldquo;Small steps every day lead to big results.&rdquo;
              </p>
              <p className="text-xs text-sky-200 mt-1 font-mono">
                — CapacityConnect AI
              </p>
            </div>

            {/* Stats from Pic 1 */}
            <div className="flex items-center space-x-6 sm:space-x-10 text-center">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">100+</div>
                <div className="text-[11px] text-sky-200 font-medium">Learning Modules</div>
              </div>
              <div className="w-px h-8 bg-sky-400/30"></div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">50+</div>
                <div className="text-[11px] text-sky-200 font-medium">Partner Institutions</div>
              </div>
              <div className="w-px h-8 bg-sky-400/30"></div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">10K+</div>
                <div className="text-[11px] text-sky-200 font-medium">Active Trainees</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pic 2: Green nature soil sprout banner */}
      {isTrainer && (
        <section className="relative w-full py-12 px-4 sm:px-8 lg:px-12 overflow-hidden text-white bg-[#0e2a1e]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold">
                  Better Trainers
                  <br />
                  <span className="text-emerald-400">Build a Stronger India.</span>
                </h3>
                <p className="text-xs text-emerald-200/80 mt-1 font-mono">
                  — CapacityConnect AI
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-xs font-semibold text-emerald-200">
                MoES Certified Faculty Directorate
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Pic 3: Midnight Indian Emblem & Parliament Banner */}
      {isAdmin && (
        <section className="relative w-full py-12 px-4 sm:px-8 lg:px-12 overflow-hidden text-white bg-[#060a12] border-t border-slate-900">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              {/* Government of India Ashoka Lion Seal Icon */}
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0 shadow-sm">
                <Shield className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Empowering Citizens.
                  <br />
                  <span className="text-purple-400">Strengthening India.</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ministry of Earth Sciences (MoES) • Apex Central Directorate
                </p>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-xs font-mono text-purple-300/80 block">
                NATIONAL SECURITY PROTOCOL v2.8
              </span>
              <span className="text-[11px] text-slate-400">
                CERT-In Certified High-Assurance Architecture
              </span>
            </div>
          </div>
        </section>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* 6. GOVERNMENT OF INDIA FOOTER (Matching Pic 1, 2, 3)                  */}
      {/* --------------------------------------------------------------------- */}
      <footer
        className="w-full px-4 sm:px-8 lg:px-12 py-6 border-t bg-white dark:bg-[#060810] border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-400"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          {/* Left Brand */}
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900 dark:text-white">
              CapacityConnect AI
            </span>
            <span>•</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Government of India • Competency Intelligence Portal
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center space-x-5 text-[11px] font-medium">
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('landing');
              }}
              className="hover:underline cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('landing');
              }}
              className="hover:underline cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('landing');
              }}
              className="hover:underline cursor-pointer"
            >
              Contact
            </button>
            <button
              onClick={() => {
                setRole('public');
                setActiveTab('knowledge');
              }}
              className="hover:underline cursor-pointer"
            >
              Help
            </button>
          </div>

          {/* Copyright & Emblem */}
          <div className="flex items-center space-x-2 text-[11px]">
            <span>© 2025 CapacityConnect AI. All rights reserved.</span>
            <span>•</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Powered by Government of India
            </span>
          </div>

        </div>
      </footer>
    </div>
  );
};
