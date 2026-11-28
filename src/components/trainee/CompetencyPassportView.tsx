import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PASSPORT_SAMPLE_DATA } from '../../data/intelligenceMockData';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  QrCode,
  Download,
  Share2,
  ExternalLink,
  BookOpen,
  Calendar,
  GraduationCap,
  Building2,
  FileCheck,
  ArrowRight,
  TrendingUp,
  User,
  Zap,
  Flame,
  Printer
} from 'lucide-react';

export const CompetencyPassportView: React.FC = () => {
  const { currentUser, role, certificates, badges, setActiveTab, addToast } = useApp();
  const [activeTab, setActivePassportTab] = useState<'all' | 'verified' | 'progress' | 'gaps'>('all');
  const [showQrModal, setShowQrModal] = useState(false);

  const getLevelBadgeClass = (level: string) => {
    switch ((level || '').toLowerCase()) {
      case 'expert':
        return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-800';
      case 'advanced':
        return 'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-900/40 dark:text-sky-300 dark:border-sky-800';
      case 'intermediate':
      case 'proficient':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(PASSPORT_SAMPLE_DATA.qrVerificationUrl);
    addToast('success', 'Passport Link Copied', 'Encrypted verification link copied to clipboard.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Official Government Credential Passport Container */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        {/* Institutional Top Band */}
        <div className="bg-slate-50 dark:bg-slate-950 px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Ministry of Earth Sciences • Government of India
            </span>
          </div>
          <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>OFFICIAL DIGITAL IDENTITY CREDENTIAL</span>
            <span>•</span>
            <span className="text-[#0284c7] font-semibold">{PASSPORT_SAMPLE_DATA.wmoLicenseNo}</span>
          </div>
        </div>

        {/* Passport Credential Body */}
        <div className="p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center space-x-4">
              <div className="relative">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shadow-xs"
                />
                <span className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center shadow-xs">
                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                  Verified
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {currentUser.name}
                  </h1>
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs px-2.5 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                    ID: {PASSPORT_SAMPLE_DATA.employeeId}
                  </span>
                  <span className="bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] font-mono text-xs px-2.5 py-0.5 rounded-md border border-sky-200 dark:border-sky-800">
                    WMO: {PASSPORT_SAMPLE_DATA.wmoLicenseNo}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#0284c7]">{currentUser.designation}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{currentUser.organization}</span>
                  </span>
                  <span>•</span>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{currentUser.department}</span>
                  <span>•</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">Clearance: {PASSPORT_SAMPLE_DATA.securityClearance}</span>
                </div>
              </div>
            </div>

            {/* Credential Actions */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <button
                onClick={() => setShowQrModal(true)}
                className="flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <QrCode className="w-4 h-4 text-[#0284c7]" />
                <span>Digital QR Pass</span>
              </button>

              <button
                onClick={handleShare}
                className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Share2 className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">Share Verification</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Export Passport PDF</span>
              </button>
            </div>
          </div>

          {/* Competency Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Verified Overall Score</span>
              <div className="flex items-baseline space-x-1.5 mt-1">
                <strong className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.overallCompetency}%</strong>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">+6.2% Q1</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">Tier: Proficient Scientist</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Verified Skills</span>
              <div className="flex items-baseline space-x-1.5 mt-1">
                <strong className="text-2xl font-bold text-slate-900 dark:text-white">{PASSPORT_SAMPLE_DATA.verifiedSkills.length}</strong>
                <span className="text-xs text-slate-500 font-medium">Domain Skills</span>
              </div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-0.5 block">100% Peer Validated</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Skills In Progress</span>
              <div className="flex items-baseline space-x-1.5 mt-1">
                <strong className="text-2xl font-bold text-slate-900 dark:text-white">{PASSPORT_SAMPLE_DATA.inProgressSkills.length}</strong>
                <span className="text-xs text-slate-500 font-medium">Learning Paths</span>
              </div>
              <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-0.5 block">Target Completion: April</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Identified Skill Gaps</span>
              <div className="flex items-baseline space-x-1.5 mt-1">
                <strong className="text-2xl font-bold text-rose-600 dark:text-rose-400">{PASSPORT_SAMPLE_DATA.skillGaps.length}</strong>
                <span className="text-xs text-rose-500 font-medium">Priority</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block">Mission Dependency: 1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Qualifications & Career Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center text-[#0284c7]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Academic & Service Profile</h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Institutional record & verification</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            {PASSPORT_SAMPLE_DATA.qualifications.map((q, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-semibold text-slate-900 dark:text-white block">{q.degree}</span>
                <span className="text-slate-500 dark:text-slate-400 text-[11px] block">{q.institution} ({q.year})</span>
                <span className="text-[#0284c7] font-mono text-[10px] font-semibold">{q.distinction}</span>
              </div>
            ))}

            <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 text-[11px] block font-semibold uppercase tracking-wider">Experience</span>
              <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">{PASSPORT_SAMPLE_DATA.experience}</p>
            </div>
          </div>

          {/* Areas of Strength & Areas Needing Improvement */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Core Strengths</span>
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {PASSPORT_SAMPLE_DATA.areasOfStrength.map((s, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Areas for Development</span>
              </span>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {PASSPORT_SAMPLE_DATA.areasRequiringImprovement.map((imp, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Main Competency Breakdown */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center text-[#0284c7]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Organizational Competency Ledger</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Verifiable skill evaluations & operational proficiency</p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
              <button
                onClick={() => setActivePassportTab('all')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'all' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActivePassportTab('verified')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'verified' ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Verified ({PASSPORT_SAMPLE_DATA.verifiedSkills.length})
              </button>
              <button
                onClick={() => setActivePassportTab('progress')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'progress' ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                In Progress ({PASSPORT_SAMPLE_DATA.inProgressSkills.length})
              </button>
              <button
                onClick={() => setActivePassportTab('gaps')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'gaps' ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-400 shadow-xs font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Gaps ({PASSPORT_SAMPLE_DATA.skillGaps.length})
              </button>
            </div>
          </div>

          {/* Section: Verified Skills */}
          {(activeTab === 'all' || activeTab === 'verified') && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Competencies (Government Standard)</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Digitally Signed by MoES Boards</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PASSPORT_SAMPLE_DATA.verifiedSkills.map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors space-y-2.5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{s.category}</span>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{s.skillName}</h4>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getLevelBadgeClass(s.level)}`}>
                        {s.level}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400">Proficiency Score</span>
                        <strong className="text-emerald-600 dark:text-emerald-400 font-mono">{s.score}%</strong>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${s.score}%` }}></div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span>Verified: {s.verifiedDate}</span>
                      <span className="text-slate-600 dark:text-slate-400 truncate max-w-[140px]">{s.verifiedBy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: In-Progress Skills */}
          {(activeTab === 'all' || activeTab === 'progress') && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Skills In Active Progression</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Live Learning Roadmap</span>
              </div>

              <div className="space-y-3">
                {PASSPORT_SAMPLE_DATA.inProgressSkills.map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{s.skillName}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getLevelBadgeClass(s.level)}`}>
                          {s.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">🎯 {s.recommendation}</p>
                    </div>

                    <div className="w-full sm:w-44 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-500 dark:text-slate-400">Current: {s.score}%</span>
                        <span className="text-[#0284c7]">Target: {s.targetScore}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: `${s.score}%` }}></div>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab('roadmap')}
                      className="px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-semibold transition-colors flex items-center space-x-1 cursor-pointer shrink-0"
                    >
                      <span>Continue Path</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: Skill Gaps */}
          {(activeTab === 'all' || activeTab === 'gaps') && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Target Competency Gaps (Priority Action Required)</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Mission Dependency Alerts</span>
              </div>

              <div className="space-y-3">
                {PASSPORT_SAMPLE_DATA.skillGaps.map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{s.skillName}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800">
                          Critical Gap ({s.score}% vs {s.targetScore}%)
                        </span>
                      </div>
                      <p className="text-[11px] text-rose-700 dark:text-rose-300 font-medium">⚠️ {s.recommendation}</p>
                    </div>

                    <button
                      onClick={() => setActiveTab('courses')}
                      className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors flex items-center space-x-1 cursor-pointer shrink-0 shadow-xs"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Bridge Gap</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Earned Government Certificates & Accreditations */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <FileCheck className="w-4 h-4 text-[#0284c7]" />
                <span>Issued Government Certifications & Badges ({certificates.length})</span>
              </span>
              <button
                onClick={() => setActiveTab('certificates')}
                className="text-[#0284c7] hover:text-sky-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <span>View All Certificates</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certificates.slice(0, 2).map(cert => (
                <div key={cert.id} className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-[#0284c7]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate">{cert.title}</h5>
                    <p className="text-[10px] text-slate-500 font-mono">Cert #{cert.certificateId}</p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">Score: {cert.score}% • Valid until {cert.validUntil}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Verification Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center mx-auto">
              <QrCode className="w-6 h-6 text-[#0284c7]" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Digital Competency Pass</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">MoES Cryptographic Employee Identity Verification</p>
            </div>

            {/* Generated SVG QR Code Representation */}
            <div className="bg-white p-4 rounded-xl inline-block mx-auto border border-slate-200 shadow-xs">
              <svg viewBox="0 0 160 160" className="w-36 h-36">
                <rect width="160" height="160" fill="#ffffff" />
                {/* Corner Positioning Marks */}
                <rect x="10" y="10" width="40" height="40" fill="#0f172a" />
                <rect x="16" y="16" width="28" height="28" fill="#ffffff" />
                <rect x="22" y="22" width="16" height="16" fill="#0f172a" />

                <rect x="110" y="10" width="40" height="40" fill="#0f172a" />
                <rect x="116" y="16" width="28" height="28" fill="#ffffff" />
                <rect x="122" y="22" width="16" height="16" fill="#0f172a" />

                <rect x="10" y="110" width="40" height="40" fill="#0f172a" />
                <rect x="16" y="116" width="28" height="28" fill="#ffffff" />
                <rect x="22" y="122" width="16" height="16" fill="#0f172a" />

                {/* Stylized Data Modules */}
                <rect x="60" y="15" width="10" height="10" fill="#0f172a" />
                <rect x="80" y="25" width="10" height="10" fill="#0f172a" />
                <rect x="60" y="45" width="10" height="10" fill="#0f172a" />
                <rect x="75" y="60" width="10" height="10" fill="#0f172a" />
                <rect x="90" y="70" width="10" height="10" fill="#0f172a" />
                <rect x="110" y="60" width="10" height="10" fill="#0f172a" />
                <rect x="130" y="80" width="10" height="10" fill="#0f172a" />
                <rect x="60" y="90" width="10" height="10" fill="#0f172a" />
                <rect x="80" y="100" width="10" height="10" fill="#0f172a" />
                <rect x="100" y="110" width="10" height="10" fill="#0f172a" />
                <rect x="120" y="130" width="10" height="10" fill="#0f172a" />
                <rect x="60" y="130" width="10" height="10" fill="#0f172a" />
                <rect x="80" y="140" width="10" height="10" fill="#0f172a" />
              </svg>
            </div>

            <div className="text-[11px] font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
              SHA256: 9b18c...0489_moes_gov_in
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close Verification
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
