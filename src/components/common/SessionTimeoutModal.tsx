import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  AlertTriangle,
  Save,
  RefreshCw,
  LogOut,
  CheckCircle2,
  ShieldAlert,
  Database,
  Lock,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const SessionTimeoutModal: React.FC = () => {
  const {
    role,
    currentUser,
    sessionRemainingSeconds,
    isSessionWarningOpen,
    isSessionExpiredModalOpen,
    lastProgressSavedAt,
    saveProgress,
    extendSession,
    closeSessionExpiredModal,
    loginAs
  } = useApp();

  const [isSaving, setIsSaving] = useState(false);
  const [saveConfirmation, setSaveConfirmation] = useState(false);

  // Format seconds to mm:ss
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(Math.max(0, totalSeconds) / 60);
    const secs = Math.max(0, totalSeconds) % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Percentage of the 2-minute (120-second) warning window remaining
  const warningWindowTotal = 120;
  const progressPercent = Math.min(100, Math.max(0, (sessionRemainingSeconds / warningWindowTotal) * 100));

  const isUrgent = sessionRemainingSeconds <= 45;

  const handleManualSave = () => {
    setIsSaving(true);
    saveProgress();
    setTimeout(() => {
      setIsSaving(false);
      setSaveConfirmation(true);
      setTimeout(() => setSaveConfirmation(false), 2500);
    }, 400);
  };

  const handleExtend = () => {
    extendSession();
  };

  const handleSaveAndLogout = () => {
    saveProgress();
    window.location.reload();
  };

  // 1. Render Session Warning Modal (Appears 2 minutes before expiration)
  if (isSessionWarningOpen && role !== 'public') {
    return (
      <div
        id="session-timeout-warning-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-timeout-title"
      >
        <div
          id="session-timeout-warning-card"
          className="bg-slate-900 border border-amber-500/50 rounded-3xl shadow-2xl shadow-amber-950/50 max-w-lg w-full overflow-hidden text-slate-100 flex flex-col relative"
        >
          {/* Top glowing security urgency bar */}
          <div className="h-1.5 w-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${
                isUrgent ? 'bg-rose-500 animate-pulse' : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="p-6 sm:p-7 space-y-6">
            {/* Header with Ministry Security Emblem */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-lg ${
                    isUrgent
                      ? 'bg-rose-950/70 border-rose-500/60 text-rose-400 shadow-rose-950/50 animate-bounce'
                      : 'bg-amber-950/70 border-amber-500/60 text-amber-400 shadow-amber-950/50'
                  }`}
                >
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10.5px] uppercase tracking-wider font-bold text-amber-400 bg-amber-950/50 px-2 py-0.5 rounded-md border border-amber-800/60">
                      Security Timeout Warning
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">MoES Sec 4.2</span>
                  </div>
                  <h2 id="session-timeout-title" className="text-xl font-extrabold text-white mt-1">
                    Your Session Is Expiring Soon
                  </h2>
                </div>
              </div>

              {/* Status Pill */}
              <div className="hidden xs:flex flex-col items-end">
                <span className="text-[11px] text-slate-400">Portal</span>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wide">
                  {role}
                </span>
              </div>
            </div>

            {/* Countdown Display Card */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-2 left-3 flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Auto-Logout In:</span>
              </div>

              <div className="my-2 flex items-baseline space-x-2">
                <span
                  className={`font-mono text-5xl sm:text-6xl font-black tracking-tight ${
                    isUrgent ? 'text-rose-400 animate-pulse' : 'text-amber-400'
                  }`}
                >
                  {formatTime(sessionRemainingSeconds)}
                </span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Remaining
                </span>
              </div>

              <p className="text-xs text-slate-300 text-center max-w-sm mt-1">
                To protect sensitive earth-science data and user credentials, inactive sessions expire automatically.
              </p>
            </div>

            {/* Progress Safeguard Verification Box */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-emerald-400" />
                  <span>Zero Data Loss Protection</span>
                </div>
                <span className="text-[11px] text-emerald-300 font-mono bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-600/40">
                  Auto-Saved: {lastProgressSavedAt || 'Just now'}
                </span>
              </div>

              <ul className="text-xs text-slate-300 space-y-1.5 pt-1">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Completed lessons, syllabus modules, and course progress</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Assessment answers, quiz draft scores, and project submissions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Competency Passport XP, level progressions, and badges</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-1">
              <button
                id="btn-extend-session"
                onClick={handleExtend}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <RefreshCw className="w-4 h-4 text-white animate-spin-slow" />
                <span>Save Progress & Extend Session (+15 Mins)</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="btn-save-progress-now"
                  onClick={handleManualSave}
                  disabled={isSaving}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{saveConfirmation ? 'Progress Saved!' : isSaving ? 'Saving...' : 'Save Progress Now'}</span>
                </button>

                <button
                  id="btn-save-and-logout"
                  onClick={handleSaveAndLogout}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 hover:text-rose-200 border border-rose-800/50 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span>Save & Sign Out</span>
                </button>
              </div>
            </div>

            {/* Micro Helper Note */}
            <div className="text-[11px] text-slate-400 text-center flex items-center justify-center space-x-1.5">
              <Lock className="w-3 h-3 text-slate-500" />
              <span>Session inactivity policy is mandated for Government of India scientific portals.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Render Session Expired Modal (When timer reaches 00:00)
  if (isSessionExpiredModalOpen) {
    return (
      <div
        id="session-expired-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-expired-title"
      >
        <div
          id="session-expired-card"
          className="bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-7 space-y-5 text-slate-100 relative"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-md mx-auto">
            <Clock className="w-6 h-6" />
          </div>

          <div className="text-center space-y-1.5">
            <h2 id="session-expired-title" className="text-xl font-bold text-white">
              Session Expired
            </h2>
            <p className="text-xs text-slate-400">
              Your session ended after 15 minutes of inactivity in accordance with MoES security guidelines.
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-4 space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-emerald-300 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>All Progress Safely Saved</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Every course module, quiz response, and competency rating was encrypted and securely saved to your account.
              You will pick up exactly where you left off.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <button
              id="btn-re-signin"
              onClick={() => {
                closeSessionExpiredModal();
                loginAs('trainee');
              }}
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <span>Sign In Again as Trainee</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={closeSessionExpiredModal}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Return to Public Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
