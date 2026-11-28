import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Grid3X3,
  Network,
  TrendingUp,
  BarChart3,
  Shield,
  Users,
  Award,
  AlertTriangle,
  ArrowRight,
  Download,
  Building2,
  Clock,
  Sparkles,
  UserCheck,
  CheckCircle,
  XCircle,
  Filter,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const {
    orgMetrics = {
      overallOrgScore: 74,
      totalEmployees: 1240,
      activeLearners: 864,
      criticalGapsCount: 18,
      competencyUpliftAverage: 14.8
    },
    setActiveTab,
    currentUser,
    pendingApprovals = [],
    approveUser,
    rejectUser
  } = useApp();

  const [approvalStatusFilter, setApprovalStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const pendingCount = (pendingApprovals || []).filter(a => a.status === 'pending').length;
  const filteredApprovals = (pendingApprovals || []).filter(a =>
    approvalStatusFilter === 'all' ? true : a.status === approvalStatusFilter
  );

  const safeOrgMetrics = orgMetrics || {
    overallOrgScore: 74,
    totalEmployees: 1240,
    activeLearners: 864,
    criticalGapsCount: 18,
    competencyUpliftAverage: 14.8
  };

  const impactData = [
    { name: 'SQL & PostGIS', Pre: 43, Post: 88, Uplift: 45 },
    { name: 'InSAR Processing', Pre: 52, Post: 78, Uplift: 26 },
    { name: 'ML Weather PINNs', Pre: 61, Post: 84, Uplift: 23 },
    { name: 'Ocean Sonar', Pre: 55, Post: 82, Uplift: 27 },
    { name: 'NetCDF / Xarray', Pre: 68, Post: 92, Uplift: 24 }
  ];

  const deptDistribution = [
    { name: 'Ocean Data (INCOIS)', value: 340, color: '#38bdf8' },
    { name: 'Atmospheric Sciences (IMD)', value: 410, color: '#818cf8' },
    { name: 'Deep Sea Mission (NIOT)', value: 290, color: '#34d399' },
    { name: 'Polar & Coastal Research (NCPOR)', value: 200, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 rounded-2xl border border-blue-700/40 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold text-white">MoES Executive Intelligence Center</span>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-700/60 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase">
                HQ Governance
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              National Earth & Ocean Research Institute • Digital Competency Twin & Strategic Readiness
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('admin-heatmap')}
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Grid3X3 className="w-4 h-4" />
              <span>Skill Heatmap</span>
            </button>
            <button
              onClick={() => setActiveTab('admin-digital-twin')}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>Org Digital Twin</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Primary Executive KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Org Capacity Score */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Capacity Score</span>
            <Building2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{safeOrgMetrics.overallOrgScore}%</div>
          <p className="text-[11px] text-emerald-400 font-semibold">+12.4% over previous quarter</p>
        </div>

        {/* Total Scientists */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Scientists</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{safeOrgMetrics.totalEmployees}</div>
          <p className="text-[11px] text-cyan-400 font-semibold">Across 4 MoES Autonomous Labs</p>
        </div>

        {/* Critical Gaps */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-rose-900/60 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Critical Gaps</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl font-extrabold text-rose-400">{safeOrgMetrics.criticalGapsCount}</div>
          <p className="text-[11px] text-rose-300 font-semibold">Priority: SQL & Sentinel-1 InSAR</p>
        </div>

        {/* Training Impact ROI */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Training Delta ROI</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">+{safeOrgMetrics.competencyUpliftAverage} pts</div>
          <p className="text-[11px] text-emerald-300 font-semibold">Pre vs Post validation gain</p>
        </div>
      </div>

      {/* Interactive Charts: Training Impact Uplift + Department Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Pre vs Post Training Competency Uplift Bar Chart */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>Pre vs Post Training Competency Delta by Domain</span>
              </h3>
              <p className="text-xs text-slate-400">
                Rigorous measurement proving learning interventions convert directly into elevated operational capacity.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('admin-impact')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-bold"
            >
              Full Impact Report →
            </button>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impactData}>
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Bar dataKey="Pre" fill="#64748b" radius={[4, 4, 0, 0]} name="Pre-Training Baseline (%)" />
                <Bar dataKey="Post" fill="#38bdf8" radius={[4, 4, 0, 0]} name="Post-Training Verified (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Scientists By Institute Division Pie Chart */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Scientists by MoES Division</h3>
              <p className="text-xs text-slate-400">1,240 Total Monitored Personnel</p>
            </div>

            <div className="h-48 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptDistribution}
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {deptDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {deptDistribution.map(d => (
              <div key={d.name} className="flex items-center justify-between text-slate-300">
                <div className="flex items-center space-x-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                  <span className="truncate">{d.name}</span>
                </div>
                <span className="font-bold text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Candidate Onboarding & Identity Governance Queue */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/60">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-bold text-white">Candidate Onboarding & Identity Governance Queue</h3>
                {pendingCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold animate-pulse">
                    {pendingCount} Pending Action
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Review official credentials, WMO licenses, and institute affiliations before granting portal access.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={approvalStatusFilter}
              onChange={e => setApprovalStatusFilter(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Applications ({pendingApprovals.length})</option>
              <option value="pending">Pending Only ({pendingCount})</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Approvals Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-3 px-3">Applicant Name</th>
                <th className="py-3 px-3">Role Requested</th>
                <th className="py-3 px-3">Institutional Affiliation</th>
                <th className="py-3 px-3">WMO License ID</th>
                <th className="py-3 px-3">Submission Date</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-right">Administrative Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredApprovals.map(app => (
                <tr key={app.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3">
                    <div className="font-bold text-white">{app.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{app.email}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="capitalize px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950 text-cyan-300 border border-slate-800">
                      {app.role}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="text-slate-300 font-semibold">{app.designation}</div>
                    <div className="text-[11px] text-slate-400">{app.department} • {app.organization}</div>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-300">
                    {app.wmoLicenseNumber || '—'}
                  </td>
                  <td className="py-3 px-3 text-slate-400 text-[11px]">
                    {app.submittedAt}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      app.status === 'approved' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                      app.status === 'rejected' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                      'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}>
                      {app.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {app.status === 'pending' ? (
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => approveUser(app.id)}
                          className="px-2.5 py-1 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => rejectUser(app.id)}
                          className="px-2.5 py-1 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-500 font-medium">
                        Processed by Admin
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredApprovals.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No candidate onboarding requests match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Strategic Fast Navigation Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setActiveTab('admin-heatmap')}
          className="bg-slate-900 hover:bg-slate-800/90 p-5 rounded-2xl border border-slate-800 hover:border-rose-500/50 transition-all text-left group cursor-pointer"
        >
          <Grid3X3 className="w-6 h-6 text-rose-400 mb-3 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-white">Organizational Skill Heatmap</h4>
          <p className="text-xs text-slate-400 mt-1">
            Visual matrix color-coding capability across all 4 departments and 6 core competencies.
          </p>
          <div className="text-xs text-rose-400 font-bold mt-3 flex items-center space-x-1">
            <span>Explore Heatmap</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          onClick={() => setActiveTab('admin-digital-twin')}
          className="bg-slate-900 hover:bg-slate-800/90 p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all text-left group cursor-pointer"
        >
          <Network className="w-6 h-6 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-white">Competency Digital Twin</h4>
          <p className="text-xs text-slate-400 mt-1">
            Interactive structural simulation modeling live workforce capability and what-if scenarios.
          </p>
          <div className="text-xs text-cyan-400 font-bold mt-3 flex items-center space-x-1">
            <span>Launch Digital Twin</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          onClick={() => setActiveTab('admin-future-skills')}
          className="bg-slate-900 hover:bg-slate-800/90 p-5 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all text-left group cursor-pointer"
        >
          <TrendingUp className="w-6 h-6 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-white">Future Skills Forecast 2026-30</h4>
          <p className="text-xs text-slate-400 mt-1">
            Predictive modeling to avert talent bottlenecks in InSAR, Benthic AI, and Quantum Earth Simulation.
          </p>
          <div className="text-xs text-purple-400 font-bold mt-3 flex items-center space-x-1">
            <span>View Technology Forecast</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </div>
    </div>
  );
};
