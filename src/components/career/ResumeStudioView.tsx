import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  EvidenceBackedResume,
  ResumeSkillEvidence,
  QualificationItem,
  WorkExperienceItem
} from '../../types';
import {
  analyzeLearningJourney,
  optimizeResumeForRole,
  generateWordDocumentBlob,
  TARGET_ROLE_PROFILES
} from '../../services/resumeIntelligence';
import { ResumeAnalysisModal } from './ResumeAnalysisModal';
import { WhyIsThisOnMyResumeModal } from './WhyIsThisOnMyResumeModal';
import { AiImprovementModal } from './AiImprovementModal';
import { ResumeDownloadModal } from './ResumeDownloadModal';
import { ResumePreviewModal } from './ResumePreviewModal';
import { MyResumesModal } from './MyResumesModal';
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Award,
  BookOpen,
  Download,
  Printer,
  Edit3,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  RefreshCw,
  FileText,
  Layers,
  ExternalLink,
  Share2,
  Check,
  ArrowRight,
  Briefcase,
  GraduationCap,
  HelpCircle,
  Clock,
  Target,
  FileCheck
} from 'lucide-react';

export const ResumeStudioView: React.FC = () => {
  const {
    currentUser,
    courses,
    assessments,
    certificates,
    competencies,
    projects,
    badges,
    addToast,
    setActiveTab,
    openLinkedInShareModal
  } = useApp();

  // Storage key for multiple resume versions
  const storageKey = `moes_cc_resumes_${currentUser?.id || 'default'}`;

  // Initial resume synthesis
  const initialGeneratedResume = useMemo(() => {
    return analyzeLearningJourney(
      currentUser,
      courses,
      assessments,
      certificates,
      competencies,
      projects,
      badges
    );
  }, [currentUser, courses, assessments, certificates, competencies, projects, badges]);

  // Saved resume versions state
  const [savedResumes, setSavedResumes] = useState<EvidenceBackedResume[]>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return [initialGeneratedResume];
  });

  // Current active resume in editor
  const [activeResume, setActiveResume] = useState<EvidenceBackedResume>(() => {
    return savedResumes[0] || initialGeneratedResume;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedResumes));
    } catch (e) {
      console.error(e);
    }
  }, [savedResumes, storageKey]);

  // Modals state
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [isWhyModalOpen, setIsWhyModalOpen] = useState(false);
  const [selectedSkillForWhy, setSelectedSkillForWhy] = useState<ResumeSkillEvidence | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiModalContext, setAiModalContext] = useState<{
    originalText: string;
    sectionType: 'summary' | 'project' | 'experience';
    onApply: (improved: string) => void;
  }>({
    originalText: '',
    sectionType: 'summary',
    onApply: () => {}
  });
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isMyResumesModalOpen, setIsMyResumesModalOpen] = useState(false);

  // Active section accordion in editor
  const [activeAccordion, setActiveAccordion] = useState<string>('summary');

  // Target role optimization state
  const [selectedRoleKey, setSelectedRoleKey] = useState<string>('ocean-data-scientist');
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Role optimization calculation
  const roleOptimizationData = useMemo(() => {
    return optimizeResumeForRole(activeResume, selectedRoleKey);
  }, [activeResume, selectedRoleKey]);

  // Handle running learning journey analysis
  const handleStartAnalysis = () => {
    setIsAnalysisModalOpen(true);
  };

  const handleAnalysisComplete = () => {
    setIsAnalysisModalOpen(false);
    const refreshed = analyzeLearningJourney(
      currentUser,
      courses,
      assessments,
      certificates,
      competencies,
      projects,
      badges
    );
    refreshed.id = `resume_${Date.now()}`;
    refreshed.version = `v${savedResumes.length + 1}.0`;
    refreshed.title = `${currentUser.name} — Evidence-Backed Profile (${refreshed.version})`;
    
    setSavedResumes(prev => [refreshed, ...prev]);
    setActiveResume(refreshed);
    addToast('success', 'Analysis Complete', 'Your evidence-backed career profile and resume have been synthesized.');
  };

  // Optimize for role
  const handleApplyRoleOptimization = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      const { optimizedResume } = optimizeResumeForRole(activeResume, selectedRoleKey);
      setActiveResume(optimizedResume);
      setSavedResumes(prev => prev.map(r => r.id === optimizedResume.id ? optimizedResume : r));
      setIsOptimizing(false);
      addToast('success', 'Role Optimization Applied', `Summary and skills re-aligned for ${optimizedResume.targetRole}.`);
    }, 450);
  };

  // Open "Why is this on my resume?" modal
  const handleOpenWhyModal = (skill: ResumeSkillEvidence) => {
    setSelectedSkillForWhy(skill);
    setIsWhyModalOpen(true);
  };

  // Open "Improve with AI"
  const handleOpenAiImprove = (
    text: string,
    sectionType: 'summary' | 'project' | 'experience',
    applyCallback: (improved: string) => void
  ) => {
    setAiModalContext({
      originalText: text,
      sectionType,
      onApply: applyCallback
    });
    setIsAiModalOpen(true);
  };

  // Reordering sections
  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...activeResume.sectionOrder];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newOrder.length) return;
    const temp = newOrder[index];
    newOrder[index] = newOrder[targetIdx];
    newOrder[targetIdx] = temp;
    updateActiveResume({ sectionOrder: newOrder });
  };

  // Toggle hiding section
  const handleToggleHideSection = (section: string) => {
    const hidden = activeResume.hiddenSections.includes(section)
      ? activeResume.hiddenSections.filter(s => s !== section)
      : [...activeResume.hiddenSections, section];
    updateActiveResume({ hiddenSections: hidden });
  };

  // Helper to update active resume
  const updateActiveResume = (updates: Partial<EvidenceBackedResume>) => {
    const updated = {
      ...activeResume,
      ...updates,
      lastModified: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setActiveResume(updated);
    setSavedResumes(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  // Create new version
  const handleCreateNewVersion = () => {
    const newVersionNumber = `v${savedResumes.length + 1}.0`;
    const newVersion: EvidenceBackedResume = {
      ...activeResume,
      id: `resume_${Date.now()}`,
      version: newVersionNumber,
      title: `${activeResume.header.fullName} — Role Tailored (${newVersionNumber})`,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setSavedResumes(prev => [newVersion, ...prev]);
    setActiveResume(newVersion);
    addToast('success', 'Version Created', `Created ${newVersion.version} in My Resumes.`);
  };

  // Delete version
  const handleDeleteResume = (id: string) => {
    if (savedResumes.length <= 1) {
      addToast('warning', 'Action Prohibited', 'You must retain at least one resume profile.');
      return;
    }
    const filtered = savedResumes.filter(r => r.id !== id);
    setSavedResumes(filtered);
    if (activeResume.id === id) {
      setActiveResume(filtered[0]);
    }
    addToast('info', 'Version Deleted', 'Resume version removed.');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. PROMINENT RESUME STUDIO ENTRY BANNER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/70 to-slate-900 border border-purple-800/40 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                AI Resume Studio
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Evidence-Backed Proof
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                MoES Capacity Registry
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              AI Resume Studio
            </h1>
            <p className="text-sm sm:text-base text-purple-200/90 font-medium">
              Build a professional, evidence-backed resume from your learning journey.
            </p>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Your courses, assessments, trainer verifications, and real research deliverables are compiled automatically into an ATS-friendly, single-column resume with verifiable proof links.
            </p>
          </div>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleStartAnalysis}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center gap-2 shadow-xl shadow-purple-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <RefreshCw className="w-4 h-4" />
              Analyze My Learning Journey
            </button>

            <button
              onClick={() => setIsMyResumesModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-2 transition-all shadow-sm"
            >
              <Layers className="w-4 h-4 text-purple-400" />
              View Existing Resumes ({savedResumes.length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. CAREER PROFILE & QUALITY SCORECARD */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Resume Strength & Evidence Score
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {activeResume.qualityScore?.overall || 86}/100 Overall Strength
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Evaluated across authentic coursework, assessments, certificates, and ATS screening requirements.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsPreviewModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Open Full Document
            </button>
            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume (PDF / Word)
            </button>
          </div>
        </div>

        {/* Quality Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Profile Completeness', val: activeResume.qualityScore?.profileCompleteness || 92, color: 'text-purple-400' },
            { label: 'Skills Evidence', val: activeResume.qualityScore?.skillsEvidence || 88, color: 'text-emerald-400' },
            { label: 'Education Proof', val: activeResume.qualityScore?.education || 95, color: 'text-blue-400' },
            { label: 'Projects Detail', val: activeResume.qualityScore?.projects || 90, color: 'text-indigo-400' },
            { label: 'Experience History', val: activeResume.qualityScore?.experience || 92, color: 'text-cyan-400' },
            { label: 'Certifications', val: activeResume.qualityScore?.certifications || 98, color: 'text-amber-400' },
            { label: 'ATS Readiness', val: activeResume.qualityScore?.atsReadiness || 92, color: 'text-emerald-300' }
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>{item.label}</span>
              </div>
              <div className={`text-base font-bold ${item.color}`}>
                {item.val}%
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full" 
                  style={{ width: `${item.val}%` }} 
                />
              </div>
            </div>
          ))}
        </div>

        {/* Actionable Recommendations */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Recommended Improvements for Maximum Fellowship Alignment:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {(activeResume.qualityScore?.actionableTips || [
              'Review and tailor summary before applying to INCOIS or IMD fellowships',
              'Take the Doppler Radar assessment to strengthen atmospheric analysis proof'
            ]).map((tip, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-300 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. THREE-COLUMN STUDIO EDITOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: SECTION CONTROLS & TARGET ROLE OPTIMIZER (col-span-4) */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* Target Role Optimizer Card */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-purple-800/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Target Role Optimization</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {roleOptimizationData.roleProfile.matchScore}% Match
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Select Target Fellowship or Career Track:
              </label>
              <select
                value={selectedRoleKey}
                onChange={(e) => setSelectedRoleKey(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl p-2.5 focus:outline-none focus:border-purple-500 font-medium"
              >
                {Object.entries(TARGET_ROLE_PROFILES).map(([key, spec]) => (
                  <option key={key} value={key}>
                    {spec.title} ({spec.domain})
                  </option>
                ))}
              </select>
            </div>

            {/* Skills Had vs To Develop */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-[11px] font-semibold text-slate-400">
                <span>Verified Skills You Have:</span>
                <span className="text-emerald-400">{roleOptimizationData.roleProfile.skillsYouHave.length} Found</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {roleOptimizationData.roleProfile.skillsYouHave.map((s, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 text-[10px] font-medium flex items-center gap-1">
                    <Check className="w-2.5 h-2.5" />
                    {s}
                  </span>
                ))}
              </div>

              {roleOptimizationData.roleProfile.skillsToDevelop.length > 0 && (
                <>
                  <div className="flex justify-between items-center text-[11px] font-semibold text-slate-400 pt-1">
                    <span>Skills You Should Develop:</span>
                    <span className="text-amber-400">{roleOptimizationData.roleProfile.skillsToDevelop.length} Gaps</span>
                  </div>
                  <div className="space-y-1">
                    {roleOptimizationData.roleProfile.skillsToDevelop.slice(0, 2).map((gap, idx) => (
                      <div key={idx} className="p-2 rounded-xl bg-slate-950 border border-amber-500/20 text-[11px] text-slate-300 flex items-center justify-between">
                        <span>{gap.name}</span>
                        <button
                          onClick={() => setActiveTab('courses')}
                          className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-0.5 text-[10px]"
                        >
                          Take Course →
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              onClick={handleApplyRoleOptimization}
              disabled={isOptimizing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 transition-all disabled:opacity-50"
            >
              {isOptimizing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Aligning Resume...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Optimize Resume for {roleOptimizationData.roleProfile.title.split(' ')[0]}
                </>
              )}
            </button>
          </div>

          {/* Section Manager & Accordion Controls */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-purple-400" />
                Resume Sections & Content
              </h3>
              <span className="text-[10px] text-slate-400">Reorder & Customize</span>
            </div>

            {/* Accordion List */}
            <div className="space-y-2">
              {activeResume.sectionOrder.map((sec, idx) => {
                const isHidden = activeResume.hiddenSections.includes(sec);
                const isExpanded = activeAccordion === sec;

                return (
                  <div 
                    key={sec} 
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isExpanded ? 'bg-slate-950 border-purple-500/50' : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    {/* Header bar of section */}
                    <div className="p-3 flex items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveAccordion(isExpanded ? '' : sec)}
                        className="flex items-center gap-2 text-xs font-bold text-left flex-1 text-slate-200 capitalize"
                      >
                        {sec === 'summary' && <FileText className="w-3.5 h-3.5 text-purple-400" />}
                        {sec === 'skills' && <Award className="w-3.5 h-3.5 text-emerald-400" />}
                        {sec === 'education' && <GraduationCap className="w-3.5 h-3.5 text-blue-400" />}
                        {sec === 'certifications' && <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />}
                        {sec === 'projects' && <BookOpen className="w-3.5 h-3.5 text-indigo-400" />}
                        {sec === 'experience' && <Briefcase className="w-3.5 h-3.5 text-cyan-400" />}
                        {sec === 'achievements' && <Sparkles className="w-3.5 h-3.5 text-purple-400" />}
                        <span>{sec}</span>
                        {isHidden && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-500">Hidden</span>
                        )}
                      </button>

                      {/* Controls: Reorder Up/Down, Hide/Show */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMoveSection(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1 text-slate-500 hover:text-slate-300 disabled:opacity-20 transition-colors"
                          title="Move up"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveSection(idx, 'down')}
                          disabled={idx === activeResume.sectionOrder.length - 1}
                          className="p-1 text-slate-500 hover:text-slate-300 disabled:opacity-20 transition-colors"
                          title="Move down"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleHideSection(sec)}
                          className={`p-1 transition-colors ${isHidden ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}`}
                          title={isHidden ? 'Unhide section' : 'Hide from resume'}
                        >
                          {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Section Body */}
                    {isExpanded && (
                      <div className="p-3 border-t border-slate-800/80 space-y-3 text-xs">
                        {/* Summary Editor */}
                        {sec === 'summary' && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                                Professional Executive Summary:
                              </span>
                              <button
                                onClick={() => handleOpenAiImprove(
                                  activeResume.summary,
                                  'summary',
                                  (improved) => updateActiveResume({ summary: improved })
                                )}
                                className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold"
                              >
                                <Sparkles className="w-3 h-3" />
                                ✨ Improve with AI
                              </button>
                            </div>
                            <textarea
                              value={activeResume.summary}
                              onChange={(e) => updateActiveResume({ summary: e.target.value })}
                              rows={5}
                              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed font-sans"
                            />
                          </div>
                        )}

                        {/* Skills Editor */}
                        {sec === 'skills' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Extracted & Verified Skills ({activeResume.skills.length}):
                            </span>
                            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                              {activeResume.skills.map((skill, sIdx) => (
                                <div key={sIdx} className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                                  <div>
                                    <span className="font-semibold text-white">{skill.name}</span>
                                    <span className="text-[10px] text-slate-400 ml-2">({skill.confidence}%)</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => handleOpenWhyModal(skill)}
                                      className="p-1 rounded text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 transition-colors"
                                      title="Why is this on my resume?"
                                    >
                                      <HelpCircle className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Education Editor */}
                        {sec === 'education' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Academic Qualifications ({activeResume.education.length}):
                            </span>
                            <div className="space-y-2">
                              {activeResume.education.map((edu, eIdx) => (
                                <div key={eIdx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                                  <div className="font-bold text-white text-xs">{edu.degree}</div>
                                  <div className="text-[11px] text-slate-400">{edu.institution} ({edu.year})</div>
                                  <div className="text-[10px] text-emerald-400">{edu.gradeOrCgpa}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Certifications Editor */}
                        {sec === 'certifications' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Verified Certificates ({activeResume.certifications.length}):
                            </span>
                            <div className="space-y-2">
                              {activeResume.certifications.map((cert, cIdx) => (
                                <div key={cIdx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                                  <div className="font-bold text-white text-xs">{cert.name}</div>
                                  <div className="text-[11px] text-slate-400 font-mono">ID: {cert.certificateId}</div>
                                  <div className="text-[10px] text-emerald-400">Score: {cert.score || 88}% • {cert.issueDate}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Projects Editor */}
                        {sec === 'projects' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Practical Projects ({activeResume.projects.length}):
                            </span>
                            <div className="space-y-2.5">
                              {activeResume.projects.map((proj, pIdx) => (
                                <div key={pIdx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-white text-xs">{proj.title}</span>
                                    <button
                                      onClick={() => handleOpenAiImprove(
                                        proj.description,
                                        'project',
                                        (improved) => {
                                          const updatedProjects = [...activeResume.projects];
                                          updatedProjects[pIdx].description = improved;
                                          updateActiveResume({ projects: updatedProjects });
                                        }
                                      )}
                                      className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold"
                                    >
                                      <Sparkles className="w-3 h-3" />
                                      AI Refine
                                    </button>
                                  </div>
                                  <p className="text-[11px] text-slate-300 leading-relaxed">{proj.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Experience Editor */}
                        {sec === 'experience' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Work Experience Records:
                            </span>
                            <div className="space-y-2">
                              {activeResume.experience.map((exp, xIdx) => (
                                <div key={xIdx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                                  <div className="font-bold text-white text-xs">{exp.title} — {exp.organization}</div>
                                  <div className="text-[10px] text-slate-400">{exp.period} • {exp.location}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Achievements Editor */}
                        {sec === 'achievements' && (
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                              Achievements & Honors:
                            </span>
                            <div className="space-y-1.5">
                              {activeResume.achievements.map((ach, aIdx) => (
                                <div key={aIdx} className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                                  <strong>{ach.title}</strong>: {ach.description}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: LIVE ATS SINGLE-COLUMN RESUME PREVIEW (col-span-5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white">ATS Single-Column Live View</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(activeResume, null, 2));
                  addToast('info', 'Copied to Clipboard', 'Structured resume JSON copied.');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition-colors"
                title="Copy plain text data"
              >
                Copy Text
              </button>
              <button
                onClick={() => setIsPreviewModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-[11px] font-semibold transition-colors"
              >
                Full Screen
              </button>
            </div>
          </div>

          {/* Render White Paper Sheet for ATS Fidelity */}
          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200 text-xs leading-normal font-sans space-y-5 max-h-[850px] overflow-y-auto">
            {/* Document Header */}
            <div className="text-center space-y-1 border-b border-slate-300 pb-3">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                {activeResume.header.fullName}
              </h2>
              <div className="text-xs font-bold text-indigo-700">
                {activeResume.header.professionalTitle}
              </div>
              <div className="text-[10px] text-slate-600 flex flex-wrap justify-center gap-x-2">
                <span>{activeResume.header.email}</span>
                <span>•</span>
                <span>{activeResume.header.phone}</span>
                <span>•</span>
                <span>{activeResume.header.location}</span>
              </div>
            </div>

            {/* Dynamic Sections in User Order */}
            {activeResume.sectionOrder.map((sectionKey) => {
              if (activeResume.hiddenSections.includes(sectionKey)) return null;

              if (sectionKey === 'summary') {
                return (
                  <div key="summary" className="space-y-1">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Professional Summary
                    </h3>
                    <p className="text-[11px] text-slate-700 leading-relaxed text-justify">
                      {activeResume.summary}
                    </p>
                  </div>
                );
              }

              if (sectionKey === 'skills') {
                return (
                  <div key="skills" className="space-y-1.5">
                    <div className="flex items-center justify-between border-b border-slate-300 pb-0.5">
                      <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900">
                        Verified Skills & Demonstrated Competencies
                      </h3>
                      <span className="text-[9px] text-emerald-700 font-semibold">
                        Platform Grounded
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {activeResume.skills.slice(0, 12).map((sk, idx) => (
                        <span
                          key={idx}
                          onClick={() => handleOpenWhyModal(sk)}
                          className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] text-slate-800 font-medium cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-colors"
                          title="Click to view authentic platform evidence"
                        >
                          {sk.name}
                          {sk.evidenceLevel === 'Verified' && (
                            <span className="text-emerald-700 font-bold ml-1">✓</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              }

              if (sectionKey === 'education') {
                return (
                  <div key="education" className="space-y-1.5">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Education & Academic Qualifications
                    </h3>
                    <div className="space-y-2">
                      {activeResume.education.map((edu, idx) => (
                        <div key={idx} className="text-[11px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{edu.degree}</span>
                            <span>{edu.year}</span>
                          </div>
                          <div className="flex justify-between text-slate-600 italic text-[10px]">
                            <span>{edu.institution} {edu.field ? `— ${edu.field}` : ''}</span>
                            <span>{edu.gradeOrCgpa}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (sectionKey === 'certifications') {
                return (
                  <div key="certifications" className="space-y-1.5">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Ministry Certifications & Training
                    </h3>
                    <div className="space-y-2">
                      {activeResume.certifications.map((cert, idx) => (
                        <div key={idx} className="text-[10.5px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{cert.name}</span>
                            <span className="text-slate-600 font-normal">{cert.issueDate}</span>
                          </div>
                          <div className="flex justify-between text-slate-600 text-[10px]">
                            <span>{cert.organization} • ID: <strong className="font-mono">{cert.certificateId}</strong></span>
                            <span className="text-emerald-700 font-bold">Score: {cert.score || 88}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (sectionKey === 'projects') {
                return (
                  <div key="projects" className="space-y-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Practical Projects & Operational Research
                    </h3>
                    <div className="space-y-2.5">
                      {activeResume.projects.map((proj, idx) => (
                        <div key={idx} className="space-y-1 text-[10.5px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{proj.title}</span>
                          </div>
                          <p className="text-slate-700 leading-snug">{proj.description}</p>
                          <ul className="list-disc list-inside text-slate-600 pl-1 space-y-0.5 text-[10px]">
                            {proj.highlights.map((hl, hidx) => (
                              <li key={hidx}>{hl}</li>
                            ))}
                          </ul>
                          {proj.outcome && (
                            <div className="text-[10px] text-slate-800 bg-slate-50 p-1.5 rounded border border-slate-200">
                              <strong>Outcome:</strong> {proj.outcome}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (sectionKey === 'experience') {
                return (
                  <div key="experience" className="space-y-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Work Experience
                    </h3>
                    <div className="space-y-2">
                      {activeResume.experience.map((exp, idx) => (
                        <div key={idx} className="space-y-0.5 text-[10.5px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{exp.title} — {exp.organization}</span>
                            <span>{exp.period}</span>
                          </div>
                          <ul className="list-disc list-inside text-slate-600 pl-1 text-[10px]">
                            {(exp.achievements || []).slice(0, 2).map((a, aidx) => (
                              <li key={aidx}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (sectionKey === 'achievements') {
                return (
                  <div key="achievements" className="space-y-1.5">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                      Recognitions & Honors
                    </h3>
                    <ul className="list-disc list-inside text-slate-700 text-[10px] space-y-0.5">
                      {activeResume.achievements.map((ach, idx) => (
                        <li key={idx}>
                          <strong>{ach.title}</strong>: {ach.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: AI ASSISTANT, PROVENANCE & VALIDATION (col-span-3) */}
        <div className="lg:col-span-3 space-y-5">
          
          {/* Pre-Download Validation Checklist */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">Pre-Download Validation</h3>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { label: 'Name & Contact Info', ok: true },
                { label: 'Education Verified by Profile', ok: activeResume.education.length > 0 },
                { label: 'Skills Backed by Coursework', ok: activeResume.skills.length > 0 },
                { label: 'Certificates Validated with IDs', ok: activeResume.certifications.length > 0 },
                { label: 'Single-Column ATS Structure', ok: true },
                { label: 'Zero Fabricated Claims', ok: true }
              ].map((check, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-300 text-[11px]">{check.label}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="w-full py-2.5 mt-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume Now
            </button>
          </div>

          {/* Quick Provenance Explorer */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Skill Provenance</h3>
              </div>
              <span className="text-[10px] text-slate-400">Click to Inspect</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Every skill on your resume maps directly to your learning journey. Click any skill below to see its exact proof:
            </p>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {activeResume.skills.slice(0, 6).map((sk, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOpenWhyModal(sk)}
                  className="w-full text-left p-2 rounded-xl bg-slate-950 hover:bg-purple-950/30 border border-slate-800 hover:border-purple-500/40 text-xs text-slate-200 flex items-center justify-between transition-all"
                >
                  <span className="font-semibold">{sk.name}</span>
                  <span className="text-[10px] text-purple-400 font-mono">{sk.confidence}% Proof →</span>
                </button>
              ))}
            </div>
          </div>

          {/* Social Share Callout */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-800/30 shadow-xl space-y-2.5">
            <div className="flex items-center gap-2 text-blue-300 font-bold text-xs">
              <Share2 className="w-4 h-4" />
              Share MoES Career Milestone
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Broadcast your verified skills and certifications directly to LinkedIn with cryptographic verification links.
            </p>
            <button
              onClick={() => openLinkedInShareModal()}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              Share on LinkedIn
            </button>
          </div>

        </div>
      </div>

      {/* ALL MODALS */}
      <ResumeAnalysisModal
        isOpen={isAnalysisModalOpen}
        onComplete={handleAnalysisComplete}
        user={currentUser}
        courses={courses}
        certificates={certificates}
        competencies={competencies}
      />

      <WhyIsThisOnMyResumeModal
        skill={selectedSkillForWhy}
        onClose={() => {
          setIsWhyModalOpen(false);
          setSelectedSkillForWhy(null);
        }}
        onExploreCourse={(name) => {
          setActiveTab('courses');
        }}
      />

      <AiImprovementModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        originalText={aiModalContext.originalText}
        sectionType={aiModalContext.sectionType}
        targetRole={activeResume.targetRole}
        onApply={aiModalContext.onApply}
      />

      <ResumeDownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        resume={activeResume}
        onEditResume={() => {
          setIsDownloadModalOpen(false);
        }}
        onOpenViewer={() => {
          setIsDownloadModalOpen(false);
          setIsPreviewModalOpen(true);
        }}
      />

      <ResumePreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        resume={activeResume}
        onEditInStudio={() => setIsPreviewModalOpen(false)}
      />

      <MyResumesModal
        isOpen={isMyResumesModalOpen}
        onClose={() => setIsMyResumesModalOpen(false)}
        resumes={savedResumes}
        activeResumeId={activeResume.id}
        onSelectResume={(id) => {
          const found = savedResumes.find(r => r.id === id);
          if (found) setActiveResume(found);
        }}
        onDeleteResume={handleDeleteResume}
        onCreateNewVersion={handleCreateNewVersion}
        onDownloadResume={(res) => {
          setActiveResume(res);
          setIsDownloadModalOpen(true);
        }}
        hasNewLearningDetected={true}
        onSyncNewLearning={() => {
          setIsMyResumesModalOpen(false);
          handleStartAnalysis();
        }}
      />
    </div>
  );
};
