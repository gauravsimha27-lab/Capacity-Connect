import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Route,
  CheckCircle2,
  Lock,
  PlayCircle,
  Award,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  FileCheck2,
  FolderGit2
} from 'lucide-react';

export const PersonalizedRoadmapView: React.FC = () => {
  const {
    roadmap,
    currentUser,
    setActiveTab,
    setActiveCourseId
  } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                <Route className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Personalized AI Competency Roadmap
              </h2>
              <span className="text-xs bg-cyan-950 text-cyan-300 font-bold px-2 py-0.5 rounded-full border border-cyan-800/60 uppercase">
                Adaptive
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Custom-tailored learning sequence generated directly from your <strong>SQL and Geospatial Database Queries</strong> gap analysis.
            </p>
          </div>

          <div className="bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400">Target Role Goal: </span>
            <strong className="text-white">{currentUser.designation}</strong>
          </div>
        </div>
      </div>

      {/* Visual Roadmap Flow */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-8 relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Sequential Competency Elevation Path
          </h3>
          <span className="text-xs text-slate-400">5 Progressive Milestones</span>
        </div>

        {/* Milestone Steps Timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 md:before:left-8 before:w-0.5 before:bg-slate-800">
          {roadmap.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isCurrent = step.status === 'current';
            const isLocked = step.status === 'locked';
            const isRecommended = step.status === 'recommended';

            let stepIcon = <PlayCircle className="w-5 h-5" />;
            if (step.type === 'assessment') stepIcon = <FileCheck2 className="w-5 h-5" />;
            else if (step.type === 'project') stepIcon = <FolderGit2 className="w-5 h-5" />;
            else if (step.type === 'certificate') stepIcon = <Award className="w-5 h-5" />;

            return (
              <div
                key={step.id}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between p-5 rounded-2xl border transition-all gap-4 ${
                  isCurrent
                    ? 'bg-slate-950 border-cyan-500/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/40 ml-4 md:ml-6'
                    : isCompleted
                    ? 'bg-slate-950/80 border-emerald-800/50 ml-4 md:ml-6'
                    : 'bg-slate-950/40 border-slate-800 ml-4 md:ml-6 opacity-75 hover:opacity-100'
                }`}
              >
                {/* Node circle on timeline */}
                <div
                  className={`absolute -left-7 md:-left-9 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold z-10 ${
                    isCompleted
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                      : isCurrent
                      ? 'bg-cyan-500 border-cyan-300 text-slate-950 animate-bounce'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {isCompleted ? '✓' : idx + 1}
                </div>

                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-xl border shrink-0 ${
                      isCurrent
                        ? 'bg-blue-900/60 text-cyan-300 border-cyan-500/60'
                        : isCompleted
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {stepIcon}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-extrabold text-white">{step.title}</h4>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                          isCompleted
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-700/60'
                            : isCurrent
                            ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60 animate-pulse'
                            : isRecommended
                            ? 'bg-indigo-950 text-indigo-300 border-indigo-700/60'
                            : 'bg-slate-900 text-slate-500 border-slate-800'
                        }`}
                      >
                        {step.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1 max-w-2xl">{step.description}</p>

                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                      <span className="flex items-center space-x-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{step.duration}</span>
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="flex items-center space-x-1 text-cyan-400 font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Competency Gain: {step.competencyGained}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stage Action Button */}
                <div className="shrink-0 w-full md:w-auto">
                  <button
                    onClick={() => {
                      if (step.type === 'course') {
                        setActiveCourseId('course_sql_01');
                        setActiveTab('player');
                      } else if (step.type === 'assessment') {
                        setActiveTab('assessments');
                      } else if (step.type === 'project') {
                        setActiveTab('projects');
                      } else if (step.type === 'certificate') {
                        setActiveTab('certificates');
                      }
                    }}
                    disabled={isLocked}
                    className={`w-full md:w-auto text-xs font-bold px-5 py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                      isCurrent
                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30'
                        : isCompleted
                        ? 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700'
                        : isRecommended
                        ? 'bg-blue-600 hover:bg-blue-500 text-white'
                        : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                    }`}
                  >
                    {isLocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Stage Locked</span>
                      </>
                    ) : isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Review Work</span>
                      </>
                    ) : (
                      <>
                        <span>Launch Stage</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
