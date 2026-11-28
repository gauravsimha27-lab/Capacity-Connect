import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  TrendingUp,
  Award,
  Download,
  Users,
  Building2,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Filter,
  FileSpreadsheet
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend
} from 'recharts';

export const TrainingImpactAnalyticsView: React.FC = () => {
  const { impactMetrics, exportCsvReport, addToast, orgMetrics } = useApp();
  const [selectedDept, setSelectedDept] = useState('All');

  const departments = ['All', ...Array.from(new Set(impactMetrics.map(m => m.department)))];

  const filteredMetrics = selectedDept === 'All'
    ? impactMetrics
    : impactMetrics.filter(m => m.department === selectedDept);

  const totalLearners = impactMetrics.reduce((acc, m) => acc + m.enrolledCount, 0);
  const avgUplift = Math.round(impactMetrics.reduce((acc, m) => acc + m.deltaScore, 0) / impactMetrics.length);
  const totalHoursSaved = impactMetrics.reduce((acc, m) => acc + m.roiEstimatedHoursSaved, 0);
  const avgApplicationRate = Math.round(impactMetrics.reduce((acc, m) => acc + m.practicalApplicationRate, 0) / impactMetrics.length);

  const chartData = filteredMetrics.map(m => ({
    name: m.courseName.length > 22 ? m.courseName.substring(0, 20) + '...' : m.courseName,
    fullName: m.courseName,
    pre: m.preTrainingScore,
    post: m.postTrainingScore,
    delta: m.deltaScore,
    dept: m.department
  }));

  const trendData = [
    { month: 'Oct 2025', avgScore: 54, target: 80, certified: 120 },
    { month: 'Nov 2025', avgScore: 61, target: 80, certified: 210 },
    { month: 'Dec 2025', avgScore: 68, target: 80, certified: 380 },
    { month: 'Jan 2026', avgScore: 74, target: 80, certified: 590 },
    { month: 'Feb 2026', avgScore: 82, target: 80, certified: 864 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Training Impact & ROI Telemetry
              </h2>
              <span className="text-xs bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-800/60 uppercase">
                Ministerial Accountability
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Rigorous pre-to-post competency measurement proving real capability development across MoES scientific divisions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => exportCsvReport('Training_Impact_ROI')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Impact CSV Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Competency Uplift</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">+{avgUplift} pts</div>
          <p className="text-[11px] text-emerald-300 font-medium">Pre vs post validated delta</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Trained Personnel</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{totalLearners}</div>
          <p className="text-[11px] text-cyan-300 font-medium">Scientists & engineers</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Practical Application</span>
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{avgApplicationRate}%</div>
          <p className="text-[11px] text-blue-300 font-medium">Applied in active missions</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Estimated ROI Hours</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-400">{totalHoursSaved.toLocaleString()}h</div>
          <p className="text-[11px] text-amber-300 font-medium">Saved via automated workflows</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pre vs Post Competency Uplift Bar Chart */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>Pre vs Post Training Competency Scores</span>
              </h3>
              <p className="text-xs text-slate-400">Diagnostic baseline vs verified evaluation</p>
            </div>

            {/* Department Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                className="bg-slate-950 text-slate-200 border border-slate-700 rounded-lg text-xs px-2.5 py-1 focus:outline-none focus:border-cyan-500"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  formatter={(val: any, name: any) => [`${val}%`, name === 'pre' ? 'Pre-Training Diagnostic' : 'Post-Training Verified']}
                  labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                />
                <Bar dataKey="pre" fill="#475569" radius={[4, 4, 0, 0]} name="Pre-Training" />
                <Bar dataKey="post" fill="#10b981" radius={[4, 4, 0, 0]} name="Post-Training" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Competency Uplift Trend Over Time */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>MoES Longitudinal Capacity Growth (5-Month Trend)</span>
            </h3>
            <p className="text-xs text-slate-400">Average competency score vs target benchmark (80%)</p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 10 }} />
                <YAxis domain={[40, 100]} stroke="#64748b" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="avgScore" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4, fill: '#38bdf8' }} name="Avg Score (%)" />
                <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target (80%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Program-by-Program Impact Table */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white">Course Impact & Practical Application Roster</h3>
            <p className="text-xs text-slate-400">Detailed metric breakdown by capacity initiative</p>
          </div>
          <span className="text-xs text-cyan-400 font-mono font-semibold">{filteredMetrics.length} Programs Tracked</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-3 px-3">Program / Course Name</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3 text-center">Trainees</th>
                <th className="py-3 px-3 text-center">Pre Score</th>
                <th className="py-3 px-3 text-center">Post Score</th>
                <th className="py-3 px-3 text-center">Delta Uplift</th>
                <th className="py-3 px-3 text-center">Application Rate</th>
                <th className="py-3 px-3 text-right">Hours Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredMetrics.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-semibold text-white">
                    {m.courseName}
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[11px]">
                      {m.department}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-slate-200">{m.enrolledCount}</td>
                  <td className="py-3 px-3 text-center text-slate-400">{m.preTrainingScore}%</td>
                  <td className="py-3 px-3 text-center font-bold text-emerald-400">{m.postTrainingScore}%</td>
                  <td className="py-3 px-3 text-center">
                    <span className="bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-bold px-2 py-0.5 rounded text-[11px]">
                      +{m.deltaScore} pts
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center text-cyan-400 font-semibold">{m.practicalApplicationRate}%</td>
                  <td className="py-3 px-3 text-right font-mono text-amber-400 font-bold">{m.roiEstimatedHoursSaved} hrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
