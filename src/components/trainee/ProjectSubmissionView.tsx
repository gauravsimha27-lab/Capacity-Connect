import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FolderGit2,
  FileCode2,
  UploadCloud,
  CheckCircle2,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  Code2,
  FileText,
  Clock,
  UserCheck
} from 'lucide-react';

export const ProjectSubmissionView: React.FC = () => {
  const {
    projects,
    submitProject,
    setActiveTab
  } = useApp();

  const [selectedProjectId, setSelectedProjectId] = useState('proj_argo_01');
  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const [repoUrl, setRepoUrl] = useState('https://github.com/ananya-sharma/moes-argo-buoy-analysis');
  const [liveUrl, setLiveUrl] = useState('https://ananya-argo-visualizer.moes.gov.in');
  const [notes, setNotes] = useState(
    'Implemented PostGIS ST_DWithin geospatial spatial indexing across 14,800 Argo Float CTD salinity and temperature profiles. Identified 3 severe localized Marine Heatwaves in the South Bay of Bengal.'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      submitProject(activeProject.id, {
        repoUrl,
        liveUrl,
        notes
      });
      setIsSubmitting(false);
    }, 900);
  };

  const isApproved = activeProject.status === 'approved';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-indigo-950 text-cyan-400 border border-indigo-800/60">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Project-Based Learning & Practical Evidence Lab
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Validating real-world capability with authentic Ministry of Earth Sciences scientific datasets and peer review.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            {projects.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedProjectId === p.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {p.title.split(' ')[0]} Project
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Status Banner if Approved */}
      {isApproved && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-blue-950/60 to-slate-950 border border-emerald-500/50 p-5 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-in fade-in duration-300">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0 mt-0.5">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-extrabold text-white">
                  Practical Evidence Verified & Approved by Trainer!
                </h3>
                <span className="bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                  Level 4 Advanced
                </span>
              </div>
              <p className="text-xs text-emerald-300 mt-1">
                Evaluation Score: <strong>{activeProject.evaluationScore || 94}%</strong> (AI Rubric + Dr. Rajesh Verified). 
                SQL competency upgraded to <strong>88%</strong> (Level 4 Advanced).
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('certificates')}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0"
          >
            <Award className="w-4 h-4" />
            <span>View Verified Certificate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Project Details & Problem Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Project Description & Rubric */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2 py-0.5 rounded border border-blue-800/60">
                  {activeProject.category}
                </span>
                <h3 className="text-lg font-extrabold text-white mt-2">{activeProject.title}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Target Competency: <strong className="text-cyan-300">{activeProject.targetCompetency}</strong>
                </p>
              </div>

              <div className="text-right text-xs">
                <span className="text-slate-400">Duration: </span>
                <strong className="text-slate-200">{activeProject.estimatedDuration}</strong>
              </div>
            </div>

            {/* Scientific Problem Scenario */}
            <div className="space-y-2 text-xs text-slate-300">
              <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-cyan-400">
                Institutional Mission Brief
              </h4>
              <p className="leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800 text-slate-300">
                {activeProject.description}
              </p>
            </div>

            {/* AI Evaluation Rubric Breakdown */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-white text-xs flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Automated AI Multi-Factor Evaluation Rubric</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 block">1. SQL Query Optimization</span>
                    <span className="text-[10.5px] text-slate-400">Indexed coordinate spatial joins</span>
                  </div>
                  <span className="text-cyan-400 font-bold">25 Pts</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 block">2. Oceanographic Data Cleanliness</span>
                    <span className="text-[10.5px] text-slate-400">Handled null salinity profiles</span>
                  </div>
                  <span className="text-cyan-400 font-bold">25 Pts</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 block">3. Marine Heatwave Detection</span>
                    <span className="text-[10.5px] text-slate-400">Thermal threshold logic</span>
                  </div>
                  <span className="text-cyan-400 font-bold">25 Pts</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 block">4. MoES Standard Compliance</span>
                    <span className="text-[10.5px] text-slate-400">INCOIS NetCDF metadata spec</span>
                  </div>
                  <span className="text-cyan-400 font-bold">25 Pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Submission Form */}
        <div className="space-y-6">
          <form
            onSubmit={handleSubmitProject}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4"
          >
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <UploadCloud className="w-4 h-4 text-cyan-400" />
                <span>Submit Evidence & Artifacts</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Provide code repo and executive findings for automated AI + trainer grading.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                GitHub / GitLab Repository URL
              </label>
              <div className="relative">
                <Code2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="url"
                  required
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  placeholder="https://github.com/org/repo"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Live Interactive Dashboard / Streamlit Link
              </label>
              <div className="relative">
                <ExternalLink className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  placeholder="https://visualizer.moes.gov.in"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Executive Methodology & Scientific Summary
              </label>
              <textarea
                rows={4}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
                placeholder="Explain indexing strategy, spatial query optimization, and key oceanographic conclusions..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSubmitting ? 'Evaluating with AI Rubric...' : isApproved ? 'Re-Submit Evidence' : 'Submit & Trigger AI Evaluation'}</span>
            </button>
          </form>

          {/* Peer Reviewer Card */}
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider">Assigned Evaluator</span>
            <div className="flex items-center space-x-3 pt-1">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                alt="Dr. Rajesh"
                className="w-9 h-9 rounded-full object-cover ring-1 ring-cyan-500"
              />
              <div>
                <p className="font-bold text-white">Dr. Rajesh Varma</p>
                <p className="text-[11px] text-slate-400">Chief Oceanographic Data Scientist, INCOIS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
