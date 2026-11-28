import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Grid3X3,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Download,
  Info,
  X,
  PlayCircle,
  Sparkles,
  Users,
  Building2
} from 'lucide-react';
import { HeatmapCell } from '../../types';

export const SkillHeatmapView: React.FC = () => {
  const { heatmapData, addToast, setActiveTab, setActiveCourseId } = useApp();

  const [selectedCell, setSelectedCell] = useState<HeatmapCell | null>(null);

  const departments = Array.from(new Set(heatmapData.map(d => d.department)));
  const skills = Array.from(new Set(heatmapData.map(d => d.competency || (d as any).skill)));

  const getCellColor = (score: number) => {
    if (score < 60) {
      return 'bg-rose-950/80 text-rose-300 border-rose-700/80 hover:border-rose-400';
    } else if (score < 75) {
      return 'bg-amber-950/80 text-amber-300 border-amber-700/80 hover:border-amber-400';
    } else if (score < 88) {
      return 'bg-blue-950/80 text-cyan-300 border-cyan-700/80 hover:border-cyan-400';
    } else {
      return 'bg-emerald-950/80 text-emerald-300 border-emerald-700/80 hover:border-emerald-400';
    }
  };

  const handleLaunchTargetedCohortTraining = (cell: HeatmapCell) => {
    addToast('success', 'Cohort Training Dispatched', `Auto-enrolled 34 affected scientists in ${cell.department} into targeted upskilling path.`);
    setSelectedCell(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-rose-950 text-rose-400 border border-rose-800/60">
                <Grid3X3 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                MoES Organizational Skill Heatmap
              </h2>
              <span className="text-xs bg-rose-950 text-rose-300 font-bold px-2 py-0.5 rounded-full border border-rose-800/60 uppercase">
                Enterprise Diagnostic
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Multi-departmental heat matrix identifying institutional skill bottlenecks, compliance risks, and technical readiness.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <button
              onClick={() => addToast('info', 'Export Triggered', 'Downloading high-res Heatmap Matrix CSV...')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2 rounded-xl border border-slate-700 transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-4 text-xs">
          <span className="text-slate-400 font-semibold">Competency Thresholds:</span>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-rose-600"></span>
            <span className="text-slate-300">&lt;60% Critical Gap</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-amber-500"></span>
            <span className="text-slate-300">60–74% Developing</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-cyan-500"></span>
            <span className="text-slate-300">75–87% Proficient</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500"></span>
            <span className="text-slate-300">≥88% Advanced/Benchmark Met</span>
          </div>
        </div>
      </div>

      {/* Heatmap Grid Matrix */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white">Cross-Division Competency Matrix</h3>
          <span className="text-xs text-slate-400">Click any cell to inspect bottleneck & dispatch training</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4 uppercase text-[10.5px] tracking-wider w-64 bg-slate-950/60">
                  MoES Division
                </th>
                {skills.map(skill => (
                  <th key={skill} className="py-3 px-3 uppercase text-[10px] tracking-wider text-center max-w-[130px]">
                    {skill}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {departments.map(dept => (
                <tr key={dept} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 font-bold text-white bg-slate-950/60 border-r border-slate-800/60">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">{dept}</span>
                    </div>
                  </td>

                  {skills.map(skill => {
                    const cell = heatmapData.find(d => d.department === dept && (d.competency === skill || (d as any).skill === skill));
                    if (!cell) return <td key={skill} className="p-2 text-center text-slate-600">-</td>;

                    const colorClass = getCellColor(cell.score);
                    const benchmarkVal = cell.required || (cell as any).benchmark || 80;

                    return (
                      <td key={skill} className="p-2 text-center">
                        <button
                          onClick={() => setSelectedCell(cell)}
                          className={`w-full py-2.5 px-2 rounded-xl border text-xs font-bold transition-all transform hover:scale-105 cursor-pointer shadow-sm ${colorClass}`}
                        >
                          <div className="text-sm">{cell.score}%</div>
                          <div className="text-[9px] opacity-75 font-normal">
                            Req: {benchmarkVal}%
                          </div>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Critical Bottlenecks Drilldown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-rose-900/60 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Top Identified Vulnerability: Ocean Data (INCOIS) SQL & GIS</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The <strong>Oceanographic Data Division</strong> is currently running at <strong>48%</strong> SQL and PostGIS competency against an institutional benchmark of <strong>80%</strong>. This delay hampers real-time marine heatwave alerts.
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300">
            <strong>Prescribed MoES Directive:</strong> Mandatory deployment of <em>SQL Fundamentals & Argo Buoy Practical Labs</em> for all 34 junior research fellows.
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-blue-900/60 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Highest Performing Unit: Atmospheric Deep Learning</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The <strong>Atmospheric Science Division (IMD)</strong> has achieved <strong>86%</strong> proficiency in <strong>Physics-Informed Neural Networks (PINNs)</strong>, surpassing regional meteorological benchmarks by +14 points.
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300">
            <strong>Institutional Benefit:</strong> Extreme weather early-warning accuracy improved from 72h to 120h lead time.
          </div>
        </div>
      </div>

      {/* Cell Detail Modal */}
      {selectedCell && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2 py-0.5 rounded">
                  {selectedCell.department}
                </span>
                <h3 className="text-base font-extrabold text-white mt-1.5">{selectedCell.competency || (selectedCell as any).skill}</h3>
              </div>
              <button
                onClick={() => setSelectedCell(null)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Current Score</span>
                <strong className="text-xl text-white">{selectedCell.score}%</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Role Benchmark</span>
                <strong className="text-xl text-cyan-400">{selectedCell.required || (selectedCell as any).benchmark || 80}%</strong>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
              <span className="font-bold text-slate-200">Competency Deficit Analysis:</span>
              <p className="text-slate-400 leading-relaxed">
                Delta of <strong>{(selectedCell.required || (selectedCell as any).benchmark || 80) - selectedCell.score}%</strong> below required capacity. Affects <strong>{selectedCell.employeesAffected || (selectedCell as any).employeeCount || 34}</strong> active scientists in this division.
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => handleLaunchTargetedCohortTraining(selectedCell)}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Auto-Dispatch Targeted Cohort Training Path</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
