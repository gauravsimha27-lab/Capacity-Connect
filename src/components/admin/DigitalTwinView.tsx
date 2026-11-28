import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Network,
  Cpu,
  Sparkles,
  Sliders,
  TrendingUp,
  Building2,
  Users,
  Award,
  ShieldCheck,
  Zap,
  ArrowRight,
  Activity,
  Layers,
  CheckCircle2
} from 'lucide-react';

interface TwinNode {
  id: string;
  name: string;
  type: 'ministry' | 'division' | 'unit' | 'skill';
  score: number;
  benchmark: number;
  personnel: number;
  children?: string[];
}

export const DigitalTwinView: React.FC = () => {
  const { orgMetrics, addToast } = useApp();

  const safeOrgMetrics = orgMetrics || {
    overallOrgScore: 74,
    totalEmployees: 1240,
    activeLearners: 864,
    criticalGapsCount: 18,
    competencyUpliftAverage: 14.8
  };

  // What-if simulation slider state (0% to 100% simulated upskilling intervention)
  const [upskillingDelta, setUpskillingDelta] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('div_incois');

  // Base scores
  const baseOrgScore = safeOrgMetrics.overallOrgScore; // 74
  const simulatedOrgScore = Math.min(100, Math.round(baseOrgScore + (upskillingDelta * 0.18)));
  const simulatedResponseTime = Math.round(72 + (upskillingDelta * 0.48));
  const simulatedCriticalGaps = Math.max(0, safeOrgMetrics.criticalGapsCount - Math.round(upskillingDelta * 0.16));

  const nodes: Record<string, TwinNode> = {
    'moes_hq': {
      id: 'moes_hq',
      name: 'Ministry of Earth Sciences (National HQ)',
      type: 'ministry',
      score: simulatedOrgScore,
      benchmark: 85,
      personnel: 1240,
      children: ['div_incois', 'div_imd', 'div_niot', 'div_ncpor']
    },
    'div_incois': {
      id: 'div_incois',
      name: 'INCOIS — Indian National Centre for Ocean Information Services',
      type: 'division',
      score: Math.min(100, Math.round(68 + upskillingDelta * 0.22)),
      benchmark: 82,
      personnel: 340,
      children: ['unit_ocean_obs', 'unit_tsunami_warn']
    },
    'div_imd': {
      id: 'div_imd',
      name: 'IMD — India Meteorological Department',
      type: 'division',
      score: Math.min(100, Math.round(82 + upskillingDelta * 0.12)),
      benchmark: 85,
      personnel: 410,
      children: ['unit_cyclone_model']
    },
    'div_niot': {
      id: 'div_niot',
      name: 'NIOT — National Institute of Ocean Technology',
      type: 'division',
      score: Math.min(100, Math.round(74 + upskillingDelta * 0.15)),
      benchmark: 80,
      personnel: 290,
      children: ['unit_deep_benthic']
    },
    'div_ncpor': {
      id: 'div_ncpor',
      name: 'NCPOR — Polar & Cryosphere Research',
      type: 'division',
      score: Math.min(100, Math.round(76 + upskillingDelta * 0.14)),
      benchmark: 80,
      personnel: 200,
      children: []
    },
    'unit_ocean_obs': {
      id: 'unit_ocean_obs',
      name: 'Autonomous Argo Float & Oceanographic Telemetry Unit',
      type: 'unit',
      score: Math.min(100, Math.round(62 + upskillingDelta * 0.28)),
      benchmark: 85,
      personnel: 84
    },
    'unit_tsunami_warn': {
      id: 'unit_tsunami_warn',
      name: 'Early Tsunami Warning & Deep Ocean Seismic Center',
      type: 'unit',
      score: Math.min(100, Math.round(84 + upskillingDelta * 0.10)),
      benchmark: 90,
      personnel: 62
    },
    'unit_cyclone_model': {
      id: 'unit_cyclone_model',
      name: 'Numerical Weather Prediction & Deep Learning (PINNs) Unit',
      type: 'unit',
      score: Math.min(100, Math.round(86 + upskillingDelta * 0.08)),
      benchmark: 85,
      personnel: 110
    },
    'unit_deep_benthic': {
      id: 'unit_deep_benthic',
      name: 'Samudrayaan Submersible & Benthic Robotics Lab',
      type: 'unit',
      score: Math.min(100, Math.round(72 + upskillingDelta * 0.18)),
      benchmark: 80,
      personnel: 75
    }
  };

  const selectedNode = nodes[selectedNodeId] || nodes['moes_hq'];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                <Network className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                MoES Competency Digital Twin
              </h2>
              <span className="text-xs bg-cyan-950 text-cyan-300 font-bold px-2 py-0.5 rounded-full border border-cyan-800/60 uppercase">
                Dynamic Simulation
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Live computational twin modeling organizational workforce capability, department dependencies, and upskilling simulations.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-xs">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-slate-300">Live Twin Status: <strong className="text-emerald-400">100% Synced</strong></span>
          </div>
        </div>
      </div>

      {/* Interactive "What-If" Upskilling Simulator Slider Banner */}
      <div className="bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950 p-6 rounded-2xl border border-cyan-500/50 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-extrabold text-white">
              What-If Capacity Intervention Simulation Engine
            </h3>
          </div>

          <div className="text-xs font-mono text-cyan-300 bg-blue-950 px-3 py-1 rounded-full border border-blue-700/60">
            Simulated Workforce Upskilled: <strong>+{upskillingDelta}%</strong>
          </div>
        </div>

        <p className="text-xs text-slate-300">
          Slide to simulate the operational impact of training 0% to 100% of researchers in <strong>SQL & Geospatial PostGIS</strong> and <strong>Sentinel-1 InSAR processing</strong>.
        </p>

        {/* Range Slider */}
        <div className="space-y-2 pt-2">
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={upskillingDelta}
            onChange={(e) => setUpskillingDelta(Number(e.target.value))}
            className="w-full h-2.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Baseline (Current State)</span>
            <span>+25% Upskilling</span>
            <span>+50% Targeted Intervention</span>
            <span>+75% Cohort Mastery</span>
            <span>100% Full Readiness</span>
          </div>
        </div>

        {/* Simulation Output Metrics Delta */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-800">
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Simulated Org Score</span>
            <div className="text-2xl font-extrabold text-cyan-300 mt-0.5">{simulatedOrgScore}%</div>
            <span className="text-[10px] text-emerald-400 font-semibold">
              {upskillingDelta > 0 ? `+${(simulatedOrgScore - baseOrgScore).toFixed(1)}% gain` : 'Current state'}
            </span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Remaining Critical Gaps</span>
            <div className="text-2xl font-extrabold text-rose-400 mt-0.5">{simulatedCriticalGaps} Gaps</div>
            <span className="text-[10px] text-slate-400 font-semibold">
              {upskillingDelta > 0 ? `-${safeOrgMetrics.criticalGapsCount - simulatedCriticalGaps} eliminated` : '18 bottlenecks'}
            </span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Cyclone Early Lead Time</span>
            <div className="text-2xl font-extrabold text-emerald-400 mt-0.5">{simulatedResponseTime} Hours</div>
            <span className="text-[10px] text-slate-400 font-semibold">from baseline 72h</span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Institutional Productivity</span>
            <div className="text-2xl font-extrabold text-amber-400 mt-0.5">+{Math.round(upskillingDelta * 0.38)}%</div>
            <span className="text-[10px] text-amber-300 font-semibold">High-throughput output</span>
          </div>
        </div>
      </div>

      {/* Visual Digital Twin Node Hierarchy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Tree / Network Graph */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Organizational Structural Node Graph</span>
              </h3>
              <p className="text-xs text-slate-400">Click on any institutional division to inspect capability parameters</p>
            </div>
            <span className="text-xs text-slate-400">Interactive Hierarchy</span>
          </div>

          {/* Root Node: MoES HQ */}
          <div className="space-y-4">
            <div
              onClick={() => setSelectedNodeId('moes_hq')}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                selectedNodeId === 'moes_hq'
                  ? 'bg-blue-950/80 border-cyan-400 shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900/60 text-cyan-400 border border-blue-700/60 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">Ministry of Earth Sciences (HQ)</h4>
                  <p className="text-xs text-slate-400">1,240 Total Personnel Across India</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xl font-extrabold text-cyan-300">{nodes['moes_hq'].score}%</div>
                <span className="text-[10px] text-slate-400">Req: {nodes['moes_hq'].benchmark}%</span>
              </div>
            </div>

            {/* Division Level Children Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-4 md:pl-6 border-l-2 border-slate-800 space-y-0">
              {['div_incois', 'div_imd', 'div_niot', 'div_ncpor'].map(divId => {
                const node = nodes[divId];
                const isSelected = selectedNodeId === divId;
                return (
                  <div
                    key={divId}
                    onClick={() => setSelectedNodeId(divId)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-blue-950/70 border-cyan-400 shadow-md ring-1 ring-cyan-400'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2 py-0.5 rounded border border-blue-800/60">
                          {divId.replace('div_', '').toUpperCase()}
                        </span>
                        <span className="text-xs font-extrabold text-white">{node.score}%</span>
                      </div>
                      <h5 className="text-xs font-bold text-white line-clamp-1">{node.name}</h5>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800 text-[10.5px] text-slate-400">
                      <span>{node.personnel} Scientists</span>
                      <span className={node.score >= node.benchmark ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                        {node.score >= node.benchmark ? 'Ready' : `Gap: -${node.benchmark - node.score}%`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Selected Node Detail Telemetry */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[10px] font-bold uppercase bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">
                Node Telemetry
              </span>
              <h3 className="text-sm font-extrabold text-white mt-1.5">{selectedNode.name}</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Simulated Readiness Score:</span>
                <strong className="text-cyan-400 font-extrabold text-base">{selectedNode.score}%</strong>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Institutional Benchmark:</span>
                <strong className="text-slate-200 font-extrabold text-base">{selectedNode.benchmark}%</strong>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Monitored Personnel:</span>
                <strong className="text-white font-extrabold text-base">{selectedNode.personnel} Active</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
              <h5 className="font-bold text-cyan-400">AI Capacity Diagnostics:</h5>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                {selectedNode.score >= selectedNode.benchmark
                  ? 'This division meets all 2026 ministerial capacity guidelines. Personnel are qualified to operate high-resolution oceanographic modeling.'
                  : `Currently running ${selectedNode.benchmark - selectedNode.score}% below required capability threshold. Deploying SQL & Satellite InSAR upskilling closes this gap within 4 weeks.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
