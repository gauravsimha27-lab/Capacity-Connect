import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  BookOpen,
  Send,
  Sparkles,
  ShieldCheck,
  Building2,
  MapPin,
  Clock,
  IndianRupee,
  FileSpreadsheet,
  Award,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const ExplainableMatchModal: React.FC = () => {
  const {
    selectedOpportunityForDetail,
    setSelectedOpportunityForDetail,
    matchOpportunity,
    applyToOpportunity,
    applications,
    setActiveTab,
    setActiveResumeTargetOpp,
    courses
  } = useApp();

  const [isApplying, setIsApplying] = useState(false);

  if (!selectedOpportunityForDetail) return null;

  const opp = selectedOpportunityForDetail;
  const match = matchOpportunity(opp);
  const isAlreadyApplied = applications.some(a => a.opportunityId === opp.id);

  const handleApply = async () => {
    setIsApplying(true);
    await applyToOpportunity(opp.id);
    setIsApplying(false);
  };

  const handleTailorResume = () => {
    setActiveResumeTargetOpp(opp);
    setSelectedOpportunityForDetail(null);
    setActiveTab('resume');
  };

  const handleJumpToCourse = (courseId: string) => {
    setSelectedOpportunityForDetail(null);
    setActiveTab('courses');
  };

  const getScoreColor = (score: number) => {
    if (score >= 88) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 70) return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl my-8 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border-b border-slate-800 p-6 flex items-start justify-between">
          <div className="space-y-1.5 pr-8">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {opp.instituteBadge || opp.organization}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {opp.type}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                {opp.domain}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {opp.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap pt-1">
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                {opp.department}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {opp.location} ({opp.workMode})
              </span>
              <span className="flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-medium">{opp.stipendAmount}</span>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Deadline: {opp.applicationDeadline}
              </span>
            </div>
          </div>
          <button
            onClick={() => setSelectedOpportunityForDetail(null)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Match Scorecard Hero */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            {/* Overall Score */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/80 border border-slate-700/80 text-center">
              <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                AI Match Score
              </span>
              <div className="relative my-2">
                <div className={`text-4xl font-extrabold tracking-tight px-4 py-2 rounded-2xl border ${getScoreColor(match.overallMatchScore)}`}>
                  {match.overallMatchScore}%
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                {match.eligibilityStatus}
              </span>
              <span className="text-[11px] text-slate-400 mt-1">
                Multi-factor explainable calculation
              </span>
            </div>

            {/* Factor Bars */}
            <div className="md:col-span-8 flex flex-col justify-center space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300">Technical Skill & Competency Match (50% wt.)</span>
                  <span className="text-cyan-400 font-semibold">{match.skillMatchScore}%</span>
                </div>
                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500" 
                    style={{ width: `${match.skillMatchScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300">Educational Qualification Fit (20% wt.)</span>
                  <span className="text-emerald-400 font-semibold">{match.educationMatchScore}%</span>
                </div>
                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500" 
                    style={{ width: `${match.educationMatchScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300">Evidence Portfolio & Project Match (20% wt.)</span>
                  <span className="text-indigo-400 font-semibold">{match.experienceMatchScore}%</span>
                </div>
                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-500" 
                    style={{ width: `${match.experienceMatchScore}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300">Research Domain Alignment (10% wt.)</span>
                  <span className="text-purple-400 font-semibold">{match.interestMatchScore}%</span>
                </div>
                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 transition-all duration-500" 
                    style={{ width: `${match.interestMatchScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Explainability Narrative */}
          <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-sm">
            <div className="flex items-center gap-2 text-indigo-300 font-semibold mb-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Explainable Evaluation Narrative
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {match.whyMatchedExplanation}
            </p>
          </div>

          {/* Matched & Verified Skills */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Verified & Matched Capabilities ({match.matchedSkills.length})
              </h3>
              <span className="text-xs text-slate-400">Proven via MoES Assessments & Projects</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {match.matchedSkills.map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {skill}
                </div>
              ))}
              {match.developingSkills.map((skill, i) => (
                <div
                  key={'dev_' + i}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                  {skill} (Intermediate)
                </div>
              ))}
              {match.matchedSkills.length === 0 && match.developingSkills.length === 0 && (
                <span className="text-xs text-slate-400 italic">No skills currently verified for this opportunity.</span>
              )}
            </div>
          </div>

          {/* Skill Gap & Actionable Resolution */}
          {match.missingSkills.length > 0 && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm mb-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Identified Skill Gap & Recommended Course Bridge
              </div>
              <p className="text-xs text-slate-300 mb-3">
                Mastering these skills will elevate your match score to 96%+ and unlock high-priority consideration:
              </p>
              <div className="space-y-2">
                {match.recommendedCoursesToCloseGap.map((rec, i) => (
                  <div 
                    key={i}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-cyan-400" />
                      <div>
                        <span className="font-semibold text-slate-200">{rec.title}</span>
                        <div className="text-slate-400 text-[11px]">Targets skill: {rec.skillTarget}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleJumpToCourse(rec.courseId)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-1 transition-colors"
                    >
                      Start Learning
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Institutional DPDP & Governance Note */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-xs text-slate-400">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-semibold text-slate-300">DPDP Act 2023 & Academic Integrity Notice:</span>{' '}
              Matching scores are computed deterministically against explicit institutional rubrics. No candidate is eliminated by automated profiling. Trainee credentials remain protected under MoES institutional data governance.
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <button
            onClick={handleTailorResume}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-purple-400" />
            Tailor Resume for this Role
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedOpportunityForDetail(null)}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleApply}
              disabled={isAlreadyApplied || isApplying}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg transition-all ${
                isAlreadyApplied
                  ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/20'
              }`}
            >
              {isAlreadyApplied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Application Submitted
                </>
              ) : isApplying ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Application ({match.overallMatchScore}% Match)
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
