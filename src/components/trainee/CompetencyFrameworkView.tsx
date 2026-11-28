import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  FolderGit2,
  Calendar,
  UserCheck,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';

const COMPETENCY_LEVELS = [
  { level: 5, name: 'Level 5 — Expert', scoreRange: '90–100%', desc: 'Recognized domain authority; leads institutional standard development and mentors peers.' },
  { level: 4, name: 'Level 4 — Advanced', scoreRange: '80–89%', desc: 'Autonomous execution in complex scenarios; optimizes high-throughput production data pipelines.' },
  { level: 3, name: 'Level 3 — Proficient', scoreRange: '70–79%', desc: 'Standard operational capability; independently performs core analysis with regular QC checks.' },
  { level: 2, name: 'Level 2 — Developing', scoreRange: '50–69%', desc: 'Working knowledge under supervision; requires structured upskilling on advanced workflows.' },
  { level: 1, name: 'Level 1 — Beginner', scoreRange: '0–49%', desc: 'Foundational baseline awareness; requires guided onboarding and fundamental courses.' }
];

export const CompetencyFrameworkView: React.FC = () => {
  const { competencies, currentUser, setActiveTab } = useApp();

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] border border-sky-200 dark:border-sky-800 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                MoES 5-Level Competency & Evidence Framework
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Evaluating capability through multi-factor triangulation: <strong>Competency = Knowledge + Assessment + Practical Project + Verified Evidence</strong>
              </p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-850 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Total Portfolio Score: </span>
            <span className="font-bold text-[#0284c7]">{currentUser.overallCompetency}% (Level 3 Proficient)</span>
          </div>
        </div>
      </div>

      {/* 5-Level Competency Scale Hierarchy */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0284c7] flex items-center space-x-2">
          <Layers className="w-4 h-4" />
          <span>Institutional Competency Scale Standard</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {COMPETENCY_LEVELS.map(lvl => (
            <div
              key={lvl.level}
              className={`p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between ${
                lvl.level === 3
                  ? 'bg-sky-50/50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 shadow-xs ring-1 ring-sky-400/30'
                  : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{lvl.name}</span>
                  <span className="text-[10px] font-mono text-[#0284c7] font-semibold">{lvl.scoreRange}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{lvl.desc}</p>
              </div>
              {lvl.level === 3 && (
                <div className="mt-3 text-[10px] font-bold text-[#0284c7] uppercase bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800 text-center">
                  Your Current Baseline
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Competency Evidence Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Active Competencies & Triangulated Evidence Records
          </h3>
          <span className="text-xs text-slate-500">
            {competencies.length} Competencies on Record
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {competencies.map(comp => {
            const isGap = comp.currentScore < comp.requiredScore;

            return (
              <div
                key={comp.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs space-y-4 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-[#0284c7] uppercase tracking-wider bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800">
                      {comp.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">{comp.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{comp.currentLevel}</p>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{comp.currentScore}%</div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Required: <strong className="text-slate-800 dark:text-slate-200">{comp.requiredScore}%</strong>
                    </span>
                  </div>
                </div>

                {/* Progress Comparison Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Proficiency Score</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{comp.currentScore}% of 100%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isGap ? 'bg-gradient-to-r from-amber-500 to-rose-500' : 'bg-gradient-to-r from-[#0284c7] to-emerald-500'
                      }`}
                      style={{ width: `${comp.currentScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Evidence Triangulation Grid */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center justify-between">
                    <span>Multi-Source Verified Evidence</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Knowledge</span>
                      <strong className="text-[#0284c7] font-semibold">{comp.evidence?.knowledgeScore ?? comp.currentScore}%</strong>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Assessment</span>
                      <strong className="text-sky-600 dark:text-sky-400 font-semibold">{comp.evidence?.assessmentScore ?? comp.currentScore}%</strong>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Project Lab</span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">{comp.evidence?.projectScore ?? comp.currentScore}%</strong>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 gap-1 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center space-x-1">
                      <UserCheck className="w-3 h-3 text-[#0284c7]" />
                      <span>{comp.evidence?.verifiedBy || 'MoES Academic Board'}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>Evaluated: {comp.lastEvaluated}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
