import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import {
  Target,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  PlayCircle,
  BrainCircuit,
  Filter,
  RefreshCw,
  Zap,
  Info
} from 'lucide-react';

const ROLES_LIST = [
  'Junior Oceanographic Data Analyst',
  'Atmospheric Research Scientist',
  'AI & Earth Data Engineer',
  'Deep Ocean Sonar Specialist',
  'Satellite Remote Sensing Analyst',
  'Scientific Project Manager'
];

export const SkillGapAnalyzer: React.FC = () => {
  const {
    skillGaps,
    competencies,
    currentUser,
    setActiveTab,
    setActiveCourseId,
    runSkillAnalysis,
    addToast
  } = useApp();

  const [selectedRole, setSelectedRole] = useState(ROLES_LIST[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [chartType, setChartType] = useState<'radar' | 'bar'>('radar');

  const handleRoleChange = (newRole: string) => {
    setSelectedRole(newRole);
    runSkillAnalysis(newRole);
  };

  const triggerScan = () => {
    setIsScanning(true);
    addToast('info', 'AI Diagnostic Matrix Active', 'Querying 5 MoES competency vectors...');
    setTimeout(() => {
      runSkillAnalysis(selectedRole);
      setIsScanning(false);
    }, 800);
  };

  // Prepare chart data combining current vs required
  const chartData = skillGaps.map(gap => ({
    subject: gap.skill.length > 18 ? gap.skill.substring(0, 16) + '...' : gap.skill,
    fullName: gap.skill,
    Current: gap.current,
    Required: gap.required,
    Gap: gap.gap
  }));

  const criticalGaps = skillGaps.filter(s => s.priority === 'Critical');
  const highPriorityGaps = skillGaps.filter(s => s.priority === 'High Priority');
  const developingGaps = skillGaps.filter(s => s.priority === 'Developing');
  const strongSkills = skillGaps.filter(s => s.priority === 'Strong');

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* Header & Role Selector */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] flex items-center justify-center border border-sky-200 dark:border-sky-850">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">AI Skill Gap Diagnostics Engine</h2>
                  <span className="text-[10px] bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] font-semibold px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800 uppercase">
                    Core Engine
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Evaluates current verified competency scores against ministry role benchmarks to compute precision training recommendations.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Role Select Dropdown */}
            <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 pl-2">Target Role:</span>
              <select
                value={selectedRole}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold rounded-md px-3 py-1.5 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0284c7]"
              >
                {ROLES_LIST.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <button
              onClick={triggerScan}
              disabled={isScanning}
              className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Diagnosing...' : 'Re-Run AI Scan'}</span>
            </button>
          </div>
        </div>

        {/* Priority KPI Indicators Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Critical Gaps (≥25%)</span>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{criticalGaps.length} Skills</div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">High Priority (15-24%)</span>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{highPriorityGaps.length} Skills</div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-[#0284c7] uppercase tracking-wider">Developing (&lt;15%)</span>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{developingGaps.length} Skills</div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-[#0284c7]"></span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Strong / Benchmark Met</span>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{strongSkills.length} Skills</div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          </div>
        </div>
      </div>

      {/* AI Prescriptive Recommendation Box */}
      <div className="bg-gradient-to-r from-sky-50 via-indigo-50/40 to-white dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border border-sky-200 dark:border-sky-900/60 p-5 rounded-xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2 rounded-lg bg-sky-100 dark:bg-sky-950/80 text-[#0284c7] border border-sky-300 dark:border-sky-800 shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5 text-[#0284c7]" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              Capacity AI Prescription for {currentUser.name}
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed max-w-3xl">
              "Your highest priority competency gap is <strong>SQL & Geospatial Database Queries</strong> (Current: <strong>{skillGaps.find(s => s.skill.includes('SQL'))?.current}%</strong> vs Required: <strong>80%</strong>; Delta: <strong>-37 pts</strong>). 
              We recommend completing <strong>SQL Fundamentals for Earth Scientists</strong> followed by the <strong>Argo Buoy Practical Project</strong> to achieve certified proficiency."
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setActiveCourseId('course_sql_01');
            setActiveTab('player');
          }}
          className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center space-x-2 shrink-0 cursor-pointer"
        >
          <PlayCircle className="w-4 h-4" />
          <span>Start Recommended Course</span>
        </button>
      </div>

      {/* Charts & Visual Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart (Multi-dimensional view) */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] flex items-center justify-center">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Competency Radar Analysis
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Current proficiency envelope vs role benchmark
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px]">
              <button
                onClick={() => setChartType('radar')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                  chartType === 'radar' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Radar
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                  chartType === 'bar' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Bar
              </button>
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'radar' ? (
                <RadarChart data={chartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 10 }} />
                  <Radar
                    name="Current Verified Level"
                    dataKey="Current"
                    stroke="#0284c7"
                    fill="#0284c7"
                    fillOpacity={0.45}
                  />
                  <Radar
                    name="Required Benchmark"
                    dataKey="Required"
                    stroke="#e11d48"
                    fill="#e11d48"
                    fillOpacity={0.15}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '11px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </RadarChart>
              ) : (
                <BarChart data={chartData}>
                  <XAxis dataKey="subject" stroke="#64748b" tick={{ fontSize: 10 }} />
                  <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', fontSize: '11px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="Current" fill="#0284c7" radius={[4, 4, 0, 0]} name="Current Level" />
                  <Bar dataKey="Required" fill="#e11d48" radius={[4, 4, 0, 0]} name="Required Level" />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Competency Formula Explainer & Dimension Weights */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Competency Formulation & Model
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Multivariate scientific grading framework
                </p>
              </div>
            </div>
            
            <div className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 mt-4 space-y-2">
              <span className="text-[11px] font-bold text-[#0284c7] font-mono block">
                Competency = 0.20(Knowledge) + 0.30(Assessment) + 0.40(Project Evidence) + 0.10(Validation)
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Unlike simple LMS course completions, CAPACITY CONNECT synthesizes interactive diagnostics, timed scenario assessments, and evaluated telemetry project code to compute genuine capability scores.
              </p>
            </div>

            <div className="space-y-2 mt-4 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">1. Diagnostic Baseline:</span>
                <span className="text-slate-500">Prior knowledge & role threshold</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">2. Adaptive Pathway:</span>
                <span className="text-slate-500">Targeted micro-modules to resolve gap</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">3. Practical Application:</span>
                <span className="text-slate-500">Real oceanic/atmospheric datasets</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">4. Organizational Twin:</span>
                <span className="text-slate-500">Live institutional readiness sync</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('competencies')}
              className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-[#0284c7] text-xs font-bold py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore My 5-Level Competency Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Comprehensive Skill Gap Table */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Skill Gap Breakdown & Learning Action Matrix
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed gap calculations (Required − Current) with immediate resolution pathways
            </p>
          </div>
          <span className="text-xs text-slate-500">{skillGaps.length} Competencies Evaluated</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider bg-slate-50 dark:bg-slate-850">
                <th className="py-3 px-3 rounded-l-lg">Competency Vector</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3 text-center">Current</th>
                <th className="py-3 px-3 text-center">Required</th>
                <th className="py-3 px-3 text-center">Gap Delta</th>
                <th className="py-3 px-3">Priority Status</th>
                <th className="py-3 px-3">Prescribed Learning Action</th>
                <th className="py-3 px-3 text-right rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {skillGaps.map(item => {
                let priorityPill = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800';
                if (item.priority === 'Critical') priorityPill = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800 font-semibold';
                else if (item.priority === 'High Priority') priorityPill = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800 font-semibold';
                else if (item.priority === 'Developing') priorityPill = 'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-800';

                return (
                  <tr key={item.skill} className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors">
                    <td className="py-3.5 px-3 font-semibold text-slate-900 dark:text-white">
                      {item.skill}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 dark:text-slate-400">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-[#0284c7]">
                      {item.current}%
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-slate-700 dark:text-slate-300">
                      {item.required}%
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono">
                      {item.gap > 0 ? (
                        <span className="text-rose-600 dark:text-rose-400 font-bold">-{item.gap}%</span>
                      ) : (
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">+{Math.abs(item.gap)}%</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className={`inline-block text-[10px] px-2.5 py-0.5 rounded-full border ${priorityPill}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400 max-w-xs text-[11px] truncate">
                      {item.recommendation}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => {
                          setActiveCourseId(item.targetCourseId || 'course_sql_01');
                          setActiveTab('player');
                        }}
                        className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-[11px] px-3 py-1.5 rounded-md transition-colors cursor-pointer inline-flex items-center space-x-1 shadow-xs"
                      >
                        <span>Learn</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
