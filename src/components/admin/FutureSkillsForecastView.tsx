import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  Sparkles,
  Zap,
  AlertTriangle,
  Award,
  ArrowRight,
  Compass,
  Cpu,
  Database,
  Satellite
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const FutureSkillsForecastView: React.FC = () => {
  const forecastData = [
    { year: '2024', InSAR: 35, PINNs: 20, QuantumOcean: 10, AutonomousFloats: 45 },
    { year: '2025', InSAR: 50, PINNs: 38, QuantumOcean: 18, AutonomousFloats: 60 },
    { year: '2026', InSAR: 75, PINNs: 65, QuantumOcean: 35, AutonomousFloats: 80 },
    { year: '2027', InSAR: 88, PINNs: 82, QuantumOcean: 55, AutonomousFloats: 92 },
    { year: '2028', InSAR: 95, PINNs: 92, QuantumOcean: 78, AutonomousFloats: 98 },
    { year: '2030', InSAR: 99, PINNs: 98, QuantumOcean: 92, AutonomousFloats: 100 }
  ];

  const emergingSkills = [
    {
      title: 'Physics-Informed Neural Networks (PINNs)',
      growth: '+310% Demand by 2028',
      currentReadiness: '34% Internal Readiness',
      description: 'Hybrid machine learning models embedding Navier-Stokes fluid mechanics directly into neural loss functions for extreme cyclone prediction.',
      icon: Cpu,
      priority: 'Urgent Intervention'
    },
    {
      title: 'Sentinel-1 InSAR & NISAR Phase Unwrapping',
      growth: '+240% Demand by 2027',
      currentReadiness: '42% Internal Readiness',
      description: 'High-resolution radar interferometry to detect millimeter-level coastal land subsidence and tectonic deformations.',
      icon: Satellite,
      priority: 'High Priority'
    },
    {
      title: 'Deep Ocean Submersible AI Telemetry',
      growth: '+180% Demand by 2027',
      currentReadiness: '51% Internal Readiness',
      description: 'Autonomous computer vision and benthic sonar classification for Samudrayaan 6000m deep sea mineral exploration.',
      icon: Compass,
      priority: 'Strategic'
    },
    {
      title: 'Quantum Computing for Ocean Dynamics',
      growth: '+450% Demand by 2030',
      currentReadiness: '18% Internal Readiness',
      description: 'Quantum annealing algorithms resolving turbulent eddy interactions across Indian Ocean basins.',
      icon: Zap,
      priority: 'Emerging Horizon'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-purple-950 text-purple-400 border border-purple-800/60">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                MoES 2026–2030 Future Skills & Technology Radar
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Predictive forecasting of emerging technological shifts to proactively upskill ministerial scientists before talent bottlenecks occur.
            </p>
          </div>

          <div className="bg-purple-950/60 px-4 py-2 rounded-xl border border-purple-800/60 text-xs text-purple-300 font-bold">
            Horizon: 2026 – 2030 Strategic Plan
          </div>
        </div>
      </div>

      {/* Forecast Line Chart */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Projected National Earth Science Technology Adoption Curves (%)</span>
            </h3>
            <p className="text-xs text-slate-400">Projected demand trajectory over the 5-year ministerial roadmap</p>
          </div>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecastData}>
              <XAxis dataKey="year" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="InSAR" stroke="#38bdf8" strokeWidth={2.5} name="Sentinel / NISAR InSAR" />
              <Line type="monotone" dataKey="PINNs" stroke="#818cf8" strokeWidth={2.5} name="Physics-AI (PINNs)" />
              <Line type="monotone" dataKey="QuantumOcean" stroke="#c084fc" strokeWidth={2.5} name="Quantum Earth Models" />
              <Line type="monotone" dataKey="AutonomousFloats" stroke="#34d399" strokeWidth={2.5} name="Autonomous Argo Swarms" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4 Emerging Horizon Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {emergingSkills.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/50 shadow-xl space-y-4 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-300 border border-purple-800/60 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                    <span className="text-xs text-purple-400 font-bold">{item.growth}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold uppercase bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded">
                  {item.priority}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-semibold">{item.currentReadiness}</span>
                <span className="text-cyan-400 font-bold cursor-pointer hover:underline">
                  Auto-generate Course Curriculum →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
