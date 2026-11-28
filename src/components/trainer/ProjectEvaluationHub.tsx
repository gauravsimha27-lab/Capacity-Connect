import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FolderGit2,
  CheckCircle2,
  Sparkles,
  Award,
  ExternalLink,
  Code2,
  FileText,
  UserCheck,
  MessageSquare,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const ProjectEvaluationHub: React.FC = () => {
  const { projects, approveProject, addToast } = useApp();
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || 'proj_argo_01');
  const activeProj = projects.find(p => p.id === selectedProjectId) || projects[0];

  const [feedback, setFeedback] = useState(
    'Outstanding spatial query formulation. Spatial GiST indexing successfully accelerated proximity lookups on Bay of Bengal Argo buoys. Code conforms to INCOIS NetCDF standards.'
  );

  const handleApprove = () => {
    approveProject(activeProj.id, feedback);
  };

  const isApproved = activeProj.status === 'approved';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-amber-950 text-amber-400 border border-amber-800/60">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Project Evaluation & Evidence Validation Hub
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Verify trainee scientific deliverables against AI Rubrics and approve competency credentials.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            {projects.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedProjectId === p.id
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {p.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Review Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Submission Artifacts & AI Rubric Scoring */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2 py-0.5 rounded border border-blue-800/60">
                  {activeProj.category}
                </span>
                <h3 className="text-lg font-extrabold text-white mt-1.5">{activeProj.title}</h3>
                <p className="text-xs text-slate-400">
                  Submitted by: <strong className="text-white">Ananya Sharma</strong> (Junior Oceanographic Data Analyst)
                </p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-extrabold text-emerald-400">
                  {activeProj.evaluationScore || 94}%
                </span>
                <p className="text-[10px] text-slate-400 uppercase font-bold">AI Rubric Score</p>
              </div>
            </div>

            {/* Submission Links & Artifacts */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Submitted Artifacts & Evidence
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <a
                  href={activeProj.submissionRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{activeProj.submissionRepoUrl || 'https://github.com/ananya-sharma/argo-buoy-moes'}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={activeProj.submissionLiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 flex items-center justify-between text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate">{activeProj.submissionLiveUrl || 'https://ananya-argo-visualizer.moes.gov.in'}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>

              {/* Trainee Executive Notes */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                <span className="font-bold text-slate-200">Trainee Executive Summary:</span>
                <p className="text-slate-400 leading-relaxed">
                  {activeProj.submissionNotes ||
                    'Indexed 14,800 Bay of Bengal float cycles. Clustered marine heatwave signatures exceeding 28.5°C using PostGIS geometry queries.'}
                </p>
              </div>
            </div>

            {/* AI Rubric Multi-Factor Breakdown */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Automated Rubric Diagnostics</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">SQL Optimization</span>
                  <strong className="text-cyan-400 text-sm">24/25 Pts</strong>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Data Cleanliness</span>
                  <strong className="text-cyan-400 text-sm">23/25 Pts</strong>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Thermal Logic</span>
                  <strong className="text-cyan-400 text-sm">25/25 Pts</strong>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">MoES Standards</span>
                  <strong className="text-cyan-400 text-sm">22/25 Pts</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Trainer Review & Sign-off Form */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span>Trainer Verification Sign-off</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Instructor approval permanently validates competency elevation.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Trainer Evaluation Comments & Feedback
              </label>
              <textarea
                rows={5}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
                placeholder="Provide feedback for the learner..."
              />
            </div>

            {isApproved ? (
              <div className="p-4 bg-emerald-950/70 border border-emerald-600/50 rounded-xl text-xs text-emerald-300 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approved & Certified</span>
                </div>
                <p className="text-[11px] text-emerald-400">
                  Competency elevated to <strong>Level 4 Advanced (88%)</strong>. National Certificate generated.
                </p>
              </div>
            ) : (
              <button
                onClick={handleApprove}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Approve Project & Grant Level 4 Credential</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
