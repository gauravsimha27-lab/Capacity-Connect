import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { CapacityConnectLogo } from '../common/CapacityConnectLogo';
import {
  Sparkles,
  Shield,
  GraduationCap,
  Briefcase,
  Layers,
  Bell,
  CheckCircle2,
  Flame,
  Zap,
  RotateCcw,
  LogOut,
  User as UserIcon,
  Users,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Scan,
  Camera,
  Clock,
  Save,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const {
    role,
    setRole,
    currentUser,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
    logout,
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    canGoBack,
    goBack,
    openAuthModal,
    registeredFaces,
    sessionRemainingSeconds,
    triggerSessionWarning,
    extendSession,
    saveProgress,
    lastProgressSavedAt
  } = useApp();

  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSessionMenu, setShowSessionMenu] = useState(false);
  const [showSignInDropdown, setShowSignInDropdown] = useState(false);
  const [showPortalMenu, setShowPortalMenu] = useState(false);

  const formatSessionTime = (seconds: number) => {
    const mins = Math.floor(Math.max(0, seconds) / 60);
    const secs = Math.max(0, seconds) % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handlePortalClick = (targetRole: Role) => {
    sounds.playNavClick();
    setShowUserMenu(false);
    setShowPortalMenu(false);
    if (targetRole === 'public') {
      setRole('public');
      setActiveTab('landing');
      return;
    }
    setRole('public');
    setActiveTab('login');
    openAuthModal('signin', targetRole);
  };

  const handleBackClick = () => {
    sounds.playNavBack();
    goBack();
  };

  const getPortalDetails = () => {
    switch (role) {
      case 'trainee':
        return { label: 'Trainee Workspace', icon: GraduationCap, color: 'text-[#0284c7]', badge: 'Officer' };
      case 'trainer':
        return { label: 'Trainer Command', icon: Briefcase, color: 'text-indigo-600', badge: 'Faculty' };
      case 'admin':
        return { label: 'Admin Directorate', icon: Shield, color: 'text-purple-600', badge: 'Ministry' };
      default:
        return { label: 'Public Gateway', icon: ExternalLink, color: 'text-slate-600', badge: 'Visitor' };
    }
  };

  const currentPortal = getPortalDetails();
  const CurrentPortalIcon = currentPortal.icon;

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors duration-150">
      {/* Top Apex Government & Security Ticker */}
      <div className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-1.5 text-[11px] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
        {/* Left: Indian Apex Sovereignty Branding */}
        <div className="flex items-center space-x-2.5 sm:space-x-3 overflow-hidden">
          {/* Subtle Indian Tricolor Flag Indicator */}
          <div className="flex flex-col h-3 w-4 rounded-xs overflow-hidden shrink-0 shadow-xs ring-1 ring-slate-400/30 dark:ring-white/20">
            <div className="h-1 bg-[#FF9933] w-full" />
            <div className="h-1 bg-white w-full flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-[#000080]" />
            </div>
            <div className="h-1 bg-[#138808] w-full" />
          </div>

          <span className="font-semibold text-slate-900 dark:text-white tracking-wide text-[11px] truncate">
            {role === 'public' ? 'भारत सरकार • GOVERNMENT OF INDIA' : 'Government of India • Ministry of Earth Sciences (MoES)'}
          </span>
          <span className="hidden lg:inline text-slate-400 dark:text-slate-600">|</span>
          <span className="hidden lg:inline text-slate-500 dark:text-slate-400 font-medium truncate">
            National Scientific Competency & Capacity Building Mission (SIH26-26075)
          </span>
        </div>

        {/* Right: Security Gateway & Presentation Utility */}
        <div className="flex items-center space-x-3 text-[11px] shrink-0 font-medium">
          <div className="hidden sm:flex items-center space-x-1.5 text-slate-500 dark:text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            <span className="text-[10.5px]">NIC Tier-4 Cloud Gateway</span>
          </div>

          {role !== 'public' && (
            <div className="hidden md:flex items-center space-x-2 pl-2 border-l border-slate-300 dark:border-slate-800">
              <span className="text-[10px] bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full border border-slate-300 dark:border-slate-700 font-mono shadow-2xs">
                Session: #MOES-2026
              </span>
            </div>
          )}

          <button
            onClick={resetDemoData}
            title="Reset presentation state to factory baseline"
            className="flex items-center space-x-1 px-2 py-0.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-slate-500 dark:text-slate-400" />
            <span className="text-[10.5px]">Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Main Executive Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          {/* ========================================================= */}
          {/* ZONE 1: BRAND IDENTITY & NAVIGATION CONTROLS */}
          {/* ========================================================= */}
          <div className="flex items-center space-x-3 sm:space-x-4 shrink-0">
            {/* Global Back Navigation Button */}
            {role !== 'public' && (
              <button
                onClick={handleBackClick}
                title="Go back to previous screen"
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all cursor-pointer shadow-xs group"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:-translate-x-0.5 transition-transform" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}

            {/* Mobile Sidebar Toggle Button */}
            {role !== 'public' && (
              <button
                onClick={onToggleSidebar}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden focus:outline-none cursor-pointer"
                aria-label="Toggle navigation drawer"
              >
                {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}

            {/* Impressive Executive Emblem & Brand Headline */}
            <div
              onClick={() => {
                if (role === 'public') {
                  setActiveTab('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setActiveTab('dashboard');
                }
              }}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <CapacityConnectLogo size="md" variant="full" showSubtext={true} />
              <span className="bg-purple-100 dark:bg-purple-950/70 text-[10px] font-bold px-2 py-0.5 rounded-full text-[#7c3aed] dark:text-purple-300 border border-purple-200 dark:border-purple-800 tracking-wider uppercase shadow-2xs self-start mt-0.5">
                AI
              </span>
            </div>
          </div>

          {/* Public Navigation Links */}
          {role === 'public' ? (
            <>
              <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
                <button
                  onClick={() => {
                    setActiveTab('landing');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('departments');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('how-it-works');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  How it works
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('platform-capabilities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Capabilities
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('contact-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </nav>

              <div className="flex items-center space-x-3 sm:space-x-4">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  title={theme === 'dark' ? 'Switch to Eye-Safe Light Mode' : 'Switch to Dark Mode'}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                  aria-label="Toggle dark/light theme"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
                  ) : (
                    <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
                  )}
                </button>

                {/* Sign In Option with 3 Role Choices (Trainee, Trainer, Admin) */}
                <div
                  className="relative"
                  onMouseEnter={() => setShowSignInDropdown(true)}
                  onMouseLeave={() => setShowSignInDropdown(false)}
                >
                  <button
                    onClick={() => {
                      sounds.playNavClick();
                      setShowSignInDropdown(false);
                      openAuthModal('signin', 'trainee');
                    }}
                    className="flex items-center space-x-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white px-3.5 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    <span>Sign In</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform" />
                  </button>

                  {/* 3 Role Options Dropdown Menu */}
                  {showSignInDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-68 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Choose Portal Sign In
                      </div>

                      {/* 1. Trainee Option */}
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playNavClick();
                          setShowSignInDropdown(false);
                          openAuthModal('signin', 'trainee');
                        }}
                        className="w-full p-2.5 rounded-xl flex items-center space-x-3 hover:bg-blue-50 dark:hover:bg-slate-800 text-left transition cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-[#0052cc] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-[#0052cc]">
                            Trainee
                          </div>
                          <div className="text-[10px] text-slate-500">
                            Officer & Scholar Sign In
                          </div>
                        </div>
                      </button>

                      {/* 2. Trainer Option */}
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playNavClick();
                          setShowSignInDropdown(false);
                          openAuthModal('signin', 'trainer');
                        }}
                        className="w-full p-2.5 rounded-xl flex items-center space-x-3 hover:bg-indigo-50 dark:hover:bg-slate-800 text-left transition cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Users className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-indigo-600">
                            Trainer
                          </div>
                          <div className="text-[10px] text-slate-500">
                            Faculty & Mentor Sign In
                          </div>
                        </div>
                      </button>

                      {/* 3. Admin Option */}
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playNavClick();
                          setShowSignInDropdown(false);
                          openAuthModal('signin', 'admin');
                        }}
                        className="w-full p-2.5 rounded-xl flex items-center space-x-3 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Shield className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-slate-950">
                            Admin
                          </div>
                          <div className="text-[10px] text-slate-500">
                            Ministry & Directorate Sign In
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {/* Register Here Option (Replaced Sign in) */}
                <button
                  onClick={() => {
                    sounds.playScanPing();
                    openAuthModal('register');
                  }}
                  className="bg-[#51a11a] hover:bg-[#438715] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 flex items-center space-x-1.5 cursor-pointer group"
                >
                  <span>Register Here</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* ========================================================= */}
              {/* ZONE 2: EXECUTIVE MISSION COMMAND & CONTEXT (CENTER) */}
              {/* ========================================================= */}
              <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
                {/* Executive Portal Switcher Pill (Clean segmented selector with subtle active state) */}
                <div className="flex items-center bg-slate-100/90 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                  <div className="flex items-center space-x-1 pl-2.5 pr-2 py-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <Scan className="w-3.5 h-3.5 text-[#0284c7]" />
                    <span className="hidden xl:inline">Portal</span>
                  </div>

                  {/* Public Portal Pill */}
                  <button
                    onClick={() => handlePortalClick('public')}
                    title="Switch to Public Information Portal"
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                      role === 'public'
                        ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Public</span>
                  </button>

                  {/* Trainee Portal Pill */}
                  <button
                    onClick={() => handlePortalClick('trainee')}
                    title="Switch to Trainee / Officer Portal (Biometric Verified)"
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                      role === 'trainee'
                        ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs ring-1 ring-sky-500/20'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Trainee</span>
                    {registeredFaces['trainee'] && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-xs" title="Face Registered" />
                    )}
                  </button>

                  {/* Trainer Portal Pill */}
                  <button
                    onClick={() => handlePortalClick('trainer')}
                    title="Switch to Trainer / Faculty Command Portal"
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                      role === 'trainer'
                        ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs ring-1 ring-sky-500/20'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Trainer</span>
                    {registeredFaces['trainer'] && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-xs" title="Face Registered" />
                    )}
                  </button>

                  {/* Admin Portal Pill */}
                  <button
                    onClick={() => handlePortalClick('admin')}
                    title="Switch to Ministry Admin Directorate"
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                      role === 'admin'
                        ? 'bg-white dark:bg-slate-900 text-[#0284c7] shadow-xs ring-1 ring-sky-500/20'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                    {registeredFaces['admin'] && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-xs" title="Face Registered" />
                    )}
                  </button>
                </div>

                {/* Telemetry & AI Status Capsule (Cleanly grouped to avoid clutter) */}
                <div className="hidden 2xl:flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-slate-800">
                  {/* AI Status Badge */}
                  <div className="flex items-center space-x-1.5 bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-full text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>AI LIVE</span>
                  </div>

                  {/* Quick Gemini Studio Button */}
                  <button
                    onClick={() => {
                      setActiveTab('ai-multimodal-studio');
                      if (role === 'public') setRole('trainee');
                    }}
                    className="flex items-center space-x-1.5 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/80 text-[#7c3aed] dark:text-purple-300 px-2.5 py-1 rounded-full text-[11px] font-semibold hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#7c3aed]" />
                    <span>Gemini AI</span>
                  </button>

                  {/* Trainee Gamification Capsule (Combined to save space & look executive) */}
                  {role === 'trainee' && (
                    <div className="flex items-center space-x-2 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 px-2.5 py-1 rounded-full text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                      <div className="flex items-center space-x-1">
                        <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span>{currentUser.xp.toLocaleString()} XP</span>
                      </div>
                      <span className="text-amber-300 dark:text-amber-700">•</span>
                      <div className="flex items-center space-x-1">
                        <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />
                        <span>{currentUser.streakDays}d</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ========================================================= */}
              {/* ZONE 3: EXECUTIVE OFFICER SUITE & UTILITY CONTROLS (RIGHT) */}
              {/* ========================================================= */}
              <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
                {/* Utilities Group (Session Timer, Notifs, Theme) */}
                <div className="flex items-center space-x-1 sm:space-x-1.5 bg-slate-50 dark:bg-slate-800/60 p-1 rounded-xl border border-slate-200/70 dark:border-slate-700/60">
                  {/* Inactivity Session Timer */}
                  <div className="relative">
                    <button
                      id="navbar-session-timer-btn"
                      onClick={() => setShowSessionMenu(!showSessionMenu)}
                      title="Session Security Timer — Click to inspect timeout policy"
                      className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        sessionRemainingSeconds <= 120
                          ? 'bg-rose-50 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-500/70 text-rose-700 dark:text-rose-300 animate-pulse ring-1 ring-rose-400'
                          : 'hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:shadow-2xs'
                      }`}
                    >
                      {sessionRemainingSeconds <= 120 ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-[#0284c7]" />
                      )}
                      <span className="font-mono text-[11px] hidden sm:inline">
                        {formatSessionTime(sessionRemainingSeconds)}
                      </span>
                    </button>

                    {/* Session Dropdown Menu */}
                    {showSessionMenu && (
                      <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden text-slate-800 dark:text-slate-200 divide-y divide-slate-100 dark:divide-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="p-3 bg-slate-50 dark:bg-slate-950">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1.5">
                              <Clock className="w-4 h-4 text-[#0284c7]" />
                              <span className="text-xs font-bold text-slate-900 dark:text-white">Session Security</span>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.5 rounded font-semibold">
                              15m Policy
                            </span>
                          </div>
                          <div className="mt-2 flex items-baseline justify-between text-xs">
                            <span className="text-slate-500 dark:text-slate-400">Time Remaining:</span>
                            <span className={`font-mono font-bold ${sessionRemainingSeconds <= 120 ? 'text-rose-600 dark:text-rose-400 font-extrabold' : 'text-[#0284c7]'}`}>
                              {formatSessionTime(sessionRemainingSeconds)}
                            </span>
                          </div>
                          <div className="mt-1 flex items-baseline justify-between text-[11px] text-slate-500 dark:text-slate-400">
                            <span>Last Auto-Saved:</span>
                            <span className="text-slate-700 dark:text-slate-300 font-mono">{lastProgressSavedAt || 'Just now'}</span>
                          </div>
                        </div>

                        <div className="p-2 space-y-1 text-xs">
                          <button
                            onClick={() => {
                              triggerSessionWarning();
                              setShowSessionMenu(false);
                            }}
                            className="w-full text-left px-2.5 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/40 flex items-center justify-between cursor-pointer font-medium"
                          >
                            <div className="flex items-center space-x-2">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                              <span>Test 2-Min Warning Modal</span>
                            </div>
                            <span className="text-[10px] bg-amber-200 dark:bg-amber-900/60 px-1.5 py-0.5 rounded font-mono">Demo</span>
                          </button>

                          <button
                            onClick={() => {
                              extendSession();
                              setShowSessionMenu(false);
                            }}
                            className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white flex items-center space-x-2 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-[#0284c7]" />
                            <span>Extend Session (+15 Mins)</span>
                          </button>

                          <button
                            onClick={() => {
                              saveProgress();
                              setShowSessionMenu(false);
                            }}
                            className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white flex items-center space-x-2 cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Save All Progress Now</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Notification Hub */}
                  <div className="relative">
                    <button
                      onClick={() => setShowNotifs(!showNotifs)}
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 relative transition-colors focus:outline-none cursor-pointer"
                      aria-label="Notifications"
                    >
                      <Bell className="w-4 h-4" />
                      {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                          {unreadCount}
                        </span>
                      )}
                    </button>

                    {showNotifs && (
                      <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden text-slate-800 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-sm text-slate-900 dark:text-white">Notifications</span>
                            <span className="text-xs bg-sky-50 dark:bg-sky-950 text-[#0284c7] px-2 py-0.5 rounded-full font-semibold border border-sky-200 dark:border-sky-800">
                              {unreadCount} new
                            </span>
                          </div>
                          <button
                            onClick={markAllNotificationsRead}
                            className="text-xs text-[#0284c7] hover:underline transition-colors cursor-pointer font-medium"
                          >
                            Mark all read
                          </button>
                        </div>
                        <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                          {notifications.map(notif => (
                            <div
                              key={notif.id}
                              onClick={() => {
                                markNotificationRead(notif.id);
                                if (notif.actionRoute) setActiveTab(notif.actionRoute);
                                setShowNotifs(false);
                              }}
                              className={`p-3 text-xs hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer transition-colors ${
                                !notif.read ? 'bg-sky-50/50 dark:bg-sky-950/20 font-medium' : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <h4 className="text-slate-900 dark:text-slate-100 font-semibold">{notif.title}</h4>
                                <span className="text-[10px] text-slate-400">{notif.time}</span>
                              </div>
                              <p className="mt-1 text-slate-600 dark:text-slate-300 line-clamp-2">{notif.message}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Dark / Light Mode Switcher */}
                  <button
                    onClick={toggleTheme}
                    title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Toggle dark/light theme"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
                    ) : (
                      <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
                    )}
                  </button>
                </div>

                {/* Executive Officer Profile Badge & Command Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2.5 p-1.5 pl-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 transition-all focus:outline-none cursor-pointer shadow-2xs hover:shadow-xs"
                  >
                    <div className="relative">
                      <img
                        src={currentUser.facePhoto || currentUser.avatar}
                        alt={currentUser.name}
                        className="w-8 h-8 rounded-lg object-cover ring-2 ring-[#0284c7]/40"
                      />
                      {currentUser.faceRegistered && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" title="Biometric Verified" />
                      )}
                    </div>
                    <div className="hidden lg:block text-left pr-1">
                      <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {currentUser.name}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 capitalize font-medium flex items-center space-x-1 mt-0.5">
                        <span className="text-[#0284c7] font-semibold">{currentUser.role}</span>
                        <span>•</span>
                        <span className="truncate max-w-[90px]">{currentUser.department}</span>
                      </div>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                  </button>

                  {/* Executive Officer Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-68 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden text-slate-800 dark:text-slate-200 divide-y divide-slate-100 dark:divide-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="p-3.5 bg-slate-50 dark:bg-slate-950">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                          {currentUser.faceRegistered ? (
                            <span className="text-[9px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 font-semibold">
                              Face Verified
                            </span>
                          ) : (
                            <span className="text-[9px] bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 px-2 py-0.5 rounded-full font-semibold">
                              Standard Auth
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{currentUser.email}</p>
                        <div className="mt-2 flex items-center space-x-1.5">
                          <span className="inline-block text-[10px] font-bold uppercase bg-sky-50 text-[#0284c7] dark:bg-blue-950/60 dark:text-blue-300 px-2 py-0.5 rounded-md border border-sky-200 dark:border-blue-800">
                            {currentUser.department}
                          </span>
                          <span className="inline-block text-[10px] font-bold uppercase bg-purple-50 text-[#7c3aed] dark:bg-purple-950/60 dark:text-purple-300 px-2 py-0.5 rounded-md border border-purple-200 dark:border-purple-800">
                            {currentUser.role}
                          </span>
                        </div>
                      </div>

                      <div className="p-2 space-y-1">
                        <button
                          onClick={() => {
                            setActiveTab('profile');
                            setShowUserMenu(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium transition-colors"
                        >
                          <UserIcon className="w-4 h-4 text-[#0284c7]" />
                          <span>My Profile & Competencies</span>
                        </button>

                        <button
                          onClick={() => {
                            triggerSessionWarning();
                            setShowUserMenu(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/40 flex items-center space-x-2.5 text-amber-700 dark:text-amber-400 cursor-pointer font-medium transition-colors"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          <span>Simulate 2-Min Timeout Alert</span>
                        </button>

                        <div className="pt-2 pb-1 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Switch Officer Persona
                        </div>
                        <button
                          onClick={() => handlePortalClick('trainee')}
                          className={`w-full text-left px-3 py-1.5 text-xs rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                            role === 'trainee' ? 'bg-sky-50 text-[#0284c7] dark:bg-blue-950/60 dark:text-blue-300 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span>Ananya Sharma (Trainee)</span>
                          {role === 'trainee' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7]" />}
                        </button>
                        <button
                          onClick={() => handlePortalClick('trainer')}
                          className={`w-full text-left px-3 py-1.5 text-xs rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                            role === 'trainer' ? 'bg-sky-50 text-[#0284c7] dark:bg-blue-950/60 dark:text-blue-300 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span>Dr. Rajesh V. (Faculty)</span>
                          {role === 'trainer' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7]" />}
                        </button>
                        <button
                          onClick={() => handlePortalClick('admin')}
                          className={`w-full text-left px-3 py-1.5 text-xs rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                            role === 'admin' ? 'bg-sky-50 text-[#0284c7] dark:bg-blue-950/60 dark:text-blue-300 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span>Dr. Priya Nair (Directorate)</span>
                          {role === 'admin' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7]" />}
                        </button>
                      </div>

                      <div className="p-2">
                        <button
                          onClick={logout}
                          className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center space-x-2.5 cursor-pointer font-semibold transition-colors"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Sign Out / Return to Public</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

