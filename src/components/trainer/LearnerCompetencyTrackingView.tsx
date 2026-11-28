import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Award,
  AlertTriangle,
  TrendingUp,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const LearnerCompetencyTrackingView: React.FC = () => {
  const { trainees } = useApp();
  const traineeList = Array.isArray(trainees) ? trainees : [];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-blue-950 text-cyan-400 border border-blue-800/60">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Learner Competency & Skill Gap Tracking
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Real-time monitoring of trainee capability progression across Earth Science and oceanographic divisions.
            </p>
          </div>

          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400">Total Enrolled Trainees: </span>
            <strong className="text-cyan-400">42 Scientists</strong>
          </div>
        </div>
      </div>

      {/* Cohort Learner Roster */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white">Cohort Earth-Data-2026</h3>
          <span className="text-xs text-slate-400">Showing all monitored trainees</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-3 px-3">Trainee</th>
                <th className="py-3 px-3">Designation</th>
                <th className="py-3 px-3">Division</th>
                <th className="py-3 px-3 text-center">Verified Competency</th>
                <th className="py-3 px-3 text-center">Critical Gaps</th>
                <th className="py-3 px-3 text-center">Courses Completed</th>
                <th className="py-3 px-3 text-right">Portfolio Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {traineeList.map(t => (
                <tr key={t.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-bold text-white flex items-center space-x-2.5">
                    <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-lg object-cover ring-1 ring-cyan-500/50" />
                    <div>
                      <p className="font-bold text-white">{t.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{t.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-300 font-medium">{t.designation}</td>
                  <td className="py-3 px-3 text-slate-400">{t.department}</td>
                  <td className="py-3 px-3 text-center">
                    <div className="inline-block">
                      <div className="text-sm font-extrabold text-cyan-400">{t.overallCompetency}%</div>
                      <div className="w-20 bg-slate-950 h-1 rounded-full mt-1 overflow-hidden">
                        <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${t.overallCompetency}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {t.criticalGapsCount > 0 ? (
                      <span className="text-rose-400 font-bold bg-rose-950 text-[10px] px-2.5 py-0.5 rounded-full border border-rose-800">
                        {t.criticalGapsCount} Gaps
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-bold bg-emerald-950 text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-800">
                        Zero Gaps
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center text-slate-300 font-bold">{t.coursesCompleted}</td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-[10px] bg-blue-950 text-cyan-300 px-2.5 py-0.5 rounded-full border border-blue-800 font-semibold">
                      On Track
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
