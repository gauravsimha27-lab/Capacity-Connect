import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  FolderGit2,
  FileCheck2,
  BookOpen,
  Award,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const TrainerDashboard: React.FC = () => {
  const {
    currentUser,
    projects,
    courses,
    assessments,
    setActiveTab,
    trainees
  } = useApp();

  const traineeList = Array.isArray(trainees) ? trainees : [];
  const pendingProjects = projects.filter(p => p.status === 'submitted');

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 p-6 rounded-2xl border border-blue-700/40 shadow-xl space-y-2">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold text-white">Trainer Evaluation Hub 👋</span>
              <span className="bg-blue-800 text-cyan-300 text-xs px-2.5 py-0.5 rounded-full font-bold border border-blue-600/60 uppercase">
                Trainer Portal
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Welcome, {currentUser.name} • Chief Oceanographic Data Scientist & Lead Instructor
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('trainer-projects')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>Review Project Submissions</span>
            </button>
            <button
              onClick={() => setActiveTab('trainer-assessments')}
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-cyan-400" />
              <span>Assessment Builder</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Active Trainees</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">42 Scientists</div>
          <div className="text-[10.5px] text-cyan-400 mt-1">Cohort Ocean-2026-A</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Pending Evaluations</span>
            <FolderGit2 className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">{pendingProjects.length > 0 ? `${pendingProjects.length} Pending` : 'All Reviewed'}</div>
          <div className="text-[10.5px] text-slate-400 mt-1">Argo Buoy Evidence</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Avg. Competency Uplift</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">+31.4 pts</div>
          <div className="text-[10.5px] text-emerald-300 mt-1">Post-training validation</div>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold">Pass Rate</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">96.8%</div>
          <div className="text-[10.5px] text-slate-400 mt-1">First-attempt benchmarks</div>
        </div>
      </div>

      {/* Pending Evaluations Priority Card */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <FolderGit2 className="w-4 h-4 text-amber-400" />
              <span>Project Submissions Requiring Trainer Sign-off</span>
            </h3>
            <p className="text-xs text-slate-400">
              Validate AI-rubric scored code submissions from MoES research fellows
            </p>
          </div>
          <button
            onClick={() => setActiveTab('trainer-projects')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-bold"
          >
            Open Evaluation Hub →
          </button>
        </div>

        <div className="space-y-3">
          {projects.map(proj => (
            <div
              key={proj.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-xs font-bold text-white">{proj.title}</h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      proj.status === 'approved'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60'
                        : 'bg-amber-950 text-amber-300 border border-amber-700/60'
                    }`}
                  >
                    {proj.status === 'approved' ? 'Approved & Certified' : 'Ready for Sign-off'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Submitted by: <strong className="text-slate-200">Ananya Sharma</strong> (Junior Analyst) • Score: <strong className="text-cyan-400">{proj.evaluationScore || 94}%</strong>
                </p>
              </div>

              <button
                onClick={() => setActiveTab('trainer-projects')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                Inspect & Sign-off
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cohort Learner Competency Overview */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>Assigned Learner Cohort Tracking</span>
          </h3>
          <button
            onClick={() => setActiveTab('trainer-learners')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-bold"
          >
            View All Cohorts →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                <th className="py-2.5 px-3">Trainee Name</th>
                <th className="py-2.5 px-3">Designation</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3 text-center">Competency Score</th>
                <th className="py-2.5 px-3 text-center">Critical Gaps</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {traineeList.map(t => (
                <tr key={t.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-bold text-white flex items-center space-x-2">
                    <img src={t.avatar} alt={t.name} className="w-6 h-6 rounded-full object-cover" />
                    <span>{t.name}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{t.designation}</td>
                  <td className="py-3 px-3 text-slate-400">{t.department}</td>
                  <td className="py-3 px-3 text-center font-bold text-cyan-400">{t.overallCompetency}%</td>
                  <td className="py-3 px-3 text-center">
                    {t.criticalGapsCount > 0 ? (
                      <span className="text-rose-400 font-bold bg-rose-950/80 px-2 py-0.5 rounded border border-rose-800">
                        {t.criticalGapsCount} Gaps
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-bold">0 Gaps</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-[10px] bg-blue-950 text-cyan-300 px-2 py-0.5 rounded border border-blue-800">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
