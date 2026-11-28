import React from 'react';
import { Layers, FileText, Download, Edit3, Trash2, CheckCircle2, Sparkles, X, Plus, Clock, ExternalLink } from 'lucide-react';
import { EvidenceBackedResume } from '../../types';

interface MyResumesModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumes: EvidenceBackedResume[];
  activeResumeId: string;
  onSelectResume: (id: string) => void;
  onDeleteResume: (id: string) => void;
  onCreateNewVersion: () => void;
  onDownloadResume: (resume: EvidenceBackedResume) => void;
  hasNewLearningDetected?: boolean;
  onSyncNewLearning?: () => void;
}

export const MyResumesModal: React.FC<MyResumesModalProps> = ({
  isOpen,
  onClose,
  resumes,
  activeResumeId,
  onSelectResume,
  onDeleteResume,
  onCreateNewVersion,
  onDownloadResume,
  hasNewLearningDetected = true,
  onSyncNewLearning
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                My Resumes ({resumes.length})
              </h3>
              <p className="text-xs text-slate-400">
                Manage your saved versions and role-tailored resumes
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

        {/* New Learning Achievements Detected Alert */}
        {hasNewLearningDetected && (
          <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-emerald-300">
                  New learning achievements detected!
                </span>
                <p className="text-slate-300 mt-0.5 text-[11px]">
                  Recent course completions and assessment records are available to elevate your resume evidence score.
                </p>
              </div>
            </div>

            {onSyncNewLearning && (
              <button
                onClick={onSyncNewLearning}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shrink-0 flex items-center gap-1 transition-colors shadow-sm"
              >
                Update Resume
              </button>
            )}
          </div>
        )}

        {/* Resumes List */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {resumes.map((res) => {
            const isActive = res.id === activeResumeId;
            return (
              <div
                key={res.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-purple-950/30 border-purple-500/60 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">
                        {res.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {res.version}
                      </span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span>Target: <strong className="text-slate-300">{res.targetRole}</strong></span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        Modified: {res.lastModified}
                      </span>
                      <span>•</span>
                      <span className="text-emerald-400 font-medium">
                        Strength: {res.qualityScore?.overall || 86}%
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        onSelectResume(res.id);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                      title="Open and edit in Studio"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Open
                    </button>
                    <button
                      onClick={() => onDownloadResume(res)}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                      title="Download PDF or Word"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                    {resumes.length > 1 && (
                      <button
                        onClick={() => onDeleteResume(res.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Delete this version"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-4">
          <button
            onClick={() => {
              onCreateNewVersion();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg shadow-purple-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            Create New Version
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
