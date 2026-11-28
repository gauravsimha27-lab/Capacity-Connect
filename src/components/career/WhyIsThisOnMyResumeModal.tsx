import React from 'react';
import { ShieldCheck, CheckCircle2, Award, BookOpen, AlertCircle, X, ExternalLink, Sparkles } from 'lucide-react';
import { ResumeSkillEvidence } from '../../types';

interface WhyIsThisOnMyResumeModalProps {
  skill: ResumeSkillEvidence | null;
  onClose: () => void;
  onExploreCourse?: (skillName: string) => void;
}

export const WhyIsThisOnMyResumeModal: React.FC<WhyIsThisOnMyResumeModalProps> = ({
  skill,
  onClose,
  onExploreCourse
}) => {
  if (!skill) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              skill.evidenceLevel === 'Verified'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : skill.evidenceLevel === 'Demonstrated'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{skill.name}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  skill.evidenceLevel === 'Verified'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : skill.evidenceLevel === 'Demonstrated'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {skill.evidenceLevel} Proof
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Category: <span className="text-purple-300">{skill.category}</span> • Confidence: <strong className="text-emerald-400">{skill.confidence}%</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Provenance Rationale */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Why is this on your resume?
          </div>
          <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs text-purple-200 leading-relaxed">
            {skill.provenanceSummary}
          </div>
        </div>

        {/* Evidence Trail List */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Platform Learning Provenance:</span>
            <span className="text-[11px] text-slate-500">{skill.evidence.length} Record(s) Found</span>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {skill.evidence.map((item, idx) => (
              <div 
                key={idx}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strength Advice */}
        <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Want to raise evidence to 99% Verified?</span>
          </div>
          {onExploreCourse && (
            <button
              onClick={() => {
                onExploreCourse(skill.name);
                onClose();
              }}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shrink-0 flex items-center gap-1 transition-colors"
            >
              Take Assessment
              <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Close */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            Close Provenance
          </button>
        </div>
      </div>
    </div>
  );
};
