import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Network,
  Search,
  Filter,
  Users,
  Award,
  BookOpen,
  GraduationCap,
  Building2,
  FileCheck,
  Sparkles,
  Info,
  Maximize2,
  RefreshCw,
  ChevronRight,
  ExternalLink,
  Target
} from 'lucide-react';

interface GraphNode {
  id: string;
  label: string;
  type: 'department' | 'skill' | 'trainer' | 'course' | 'certification' | 'employee';
  group: string;
  x: number;
  y: number;
  meta: {
    department?: string;
    level?: string;
    rating?: string;
    enrolled?: number;
    knownBy?: string[];
    neededBy?: string[];
    trainers?: string[];
    courses?: string[];
    certs?: string[];
    gapDepts?: string[];
    role?: string;
    experience?: string;
  };
}

interface GraphLink {
  source: string;
  target: string;
  relation: string;
}

export const SkillGraphView: React.FC = () => {
  const { setActiveTab } = useApp();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('sk_cyclone');
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // High-fidelity nodes spanning the Ministry of Earth Sciences ecosystem
  const initialNodes: GraphNode[] = useMemo(
    () => [
      // Departments
      {
        id: 'dept_imd',
        label: 'India Meteorological Dept (IMD)',
        type: 'department',
        group: 'dept',
        x: 180,
        y: 120,
        meta: {
          department: 'MoES HQ / Regional Centers',
          gapDepts: ['Doppler Radar Inversion', 'Rapid Intensification Modeling'],
        },
      },
      {
        id: 'dept_incois',
        label: 'INCOIS (Ocean Services)',
        type: 'department',
        group: 'dept',
        x: 520,
        y: 110,
        meta: {
          department: 'Hyderabad Ocean State Campus',
          gapDepts: ['Coastal Storm Surge', 'USBL Acoustics'],
        },
      },
      {
        id: 'dept_niot',
        label: 'NIOT (Ocean Technology)',
        type: 'department',
        group: 'dept',
        x: 820,
        y: 130,
        meta: {
          department: 'Chennai Deep Sea Technology Base',
          gapDepts: ['Submersible Pressure Hull Diagnostics'],
        },
      },

      // Skills
      {
        id: 'sk_cyclone',
        label: 'Cyclone Forecasting & Track Prediction',
        type: 'skill',
        group: 'skill',
        x: 320,
        y: 280,
        meta: {
          level: 'Expert / Critical Priority',
          knownBy: ['Dr. Rajesh Menon', 'Meera Shah', '68 Qualified Personnel'],
          neededBy: ['Ananya Sharma', 'Rahul Menon', '24 Trainees in Bay of Bengal cohort'],
          trainers: ['Dr. Rajesh Menon (96% Match)', 'Dr. Vandana Hegde (91% Match)'],
          courses: ['Advanced Tropical Cyclone Genesis', 'WRF-ARW Mesoscale Modeling Lab'],
          certs: ['WMO Senior Tropical Cyclone Forecaster'],
          gapDepts: ['IMD Regional Centers (Kolkata, Bhubaneswar, Chennai)'],
        },
      },
      {
        id: 'sk_wrf',
        label: 'WRF-ARW Numerical Weather Prediction',
        type: 'skill',
        group: 'skill',
        x: 150,
        y: 360,
        meta: {
          level: 'Advanced Standard',
          knownBy: ['Dr. Vandana Hegde', 'Meera Shah'],
          neededBy: ['Ananya Sharma', '18 Atmospheric Trainees'],
          trainers: ['Dr. Vandana Hegde'],
          courses: ['WRF-ARW 3km Numerical Grid Lab'],
          certs: ['NCMRWF High Performance Computing'],
          gapDepts: ['IMD New Delhi', 'IITM Pune'],
        },
      },
      {
        id: 'sk_argo',
        label: 'ARGO In-Situ Ocean Telemetry & CTD',
        type: 'skill',
        group: 'skill',
        x: 500,
        y: 310,
        meta: {
          level: 'Proficient Standard',
          knownBy: ['Ananya Sharma (Verified)', 'Dr. K. Radhakrishnan'],
          neededBy: ['Arjun Rao', 'New Marine Recruits'],
          trainers: ['Dr. K. Radhakrishnan', 'Prof. Alok Mukherjee'],
          courses: ['Oceanographic Big Data & Autonomous Floats'],
          certs: ['INCOIS Certified Marine Data Specialist'],
          gapDepts: ['NIOT Instrumentation Division'],
        },
      },
      {
        id: 'sk_usbl',
        label: 'USBL Acoustic Subsea Positioning',
        type: 'skill',
        group: 'skill',
        x: 750,
        y: 340,
        meta: {
          level: 'Specialized High-Risk',
          knownBy: ['Prof. Alok Mukherjee', 'Dr. V. Murthy'],
          neededBy: ['Arjun Rao', 'Samudrayaan MATSYA Crew'],
          trainers: ['Prof. Alok Mukherjee'],
          courses: ['Samudrayaan Abyssal Submersible Operations'],
          certs: ['NIOT Deep Ocean Mission Certified Pass'],
          gapDepts: ['NIOT Deep Sea Engineering'],
        },
      },

      // Trainers
      {
        id: 'tr_rajesh',
        label: 'Dr. Rajesh Menon',
        type: 'trainer',
        group: 'trainer',
        x: 240,
        y: 470,
        meta: {
          rating: '4.9★ Lead Master',
          role: 'Chief Cyclogenesis Specialist (IMD)',
          experience: '8.5 Years',
        },
      },
      {
        id: 'tr_vandana',
        label: 'Dr. Vandana Hegde',
        type: 'trainer',
        group: 'trainer',
        x: 420,
        y: 480,
        meta: {
          rating: '4.8★ NWP Lead',
          role: 'Coupled Modeler (NCMRWF)',
          experience: '7.2 Years',
        },
      },
      {
        id: 'tr_alok',
        label: 'Prof. Alok Mukherjee',
        type: 'trainer',
        group: 'trainer',
        x: 720,
        y: 490,
        meta: {
          rating: '4.95★ Subsea Lead',
          role: 'Chief Submersible Lead (NIOT)',
          experience: '14.0 Years',
        },
      },

      // Courses
      {
        id: 'crs_cyc',
        label: 'Adv. Cyclone Forecasting',
        type: 'course',
        group: 'course',
        x: 210,
        y: 610,
        meta: {
          enrolled: 142,
          department: 'IMD Academy',
        },
      },
      {
        id: 'crs_samudrayaan',
        label: 'Samudrayaan Operations Lab',
        type: 'course',
        group: 'course',
        x: 760,
        y: 620,
        meta: {
          enrolled: 34,
          department: 'NIOT Ocean Academy',
        },
      },

      // Certifications
      {
        id: 'cert_wmo',
        label: 'WMO Senior Forecaster Accreditation',
        type: 'certification',
        group: 'cert',
        x: 360,
        y: 660,
        meta: {
          department: 'World Meteorological Organization (WMO)',
        },
      },
      {
        id: 'cert_incois',
        label: 'INCOIS Marine Specialist Pass',
        type: 'certification',
        group: 'cert',
        x: 560,
        y: 640,
        meta: {
          department: 'INCOIS Certification Board',
        },
      },

      // Trainee Node (Ananya Sharma)
      {
        id: 'emp_ananya',
        label: 'Ananya Sharma (Trainee)',
        type: 'employee',
        group: 'employee',
        x: 420,
        y: 200,
        meta: {
          role: 'Junior Oceanographic Data Analyst',
          department: 'Research & Analytics (MoES)',
        },
      },
    ],
    []
  );

  const initialLinks: GraphLink[] = useMemo(
    () => [
      // Department to skills
      { source: 'dept_imd', target: 'sk_cyclone', relation: 'Core Operational Mandate' },
      { source: 'dept_imd', target: 'sk_wrf', relation: 'Daily NWP Run' },
      { source: 'dept_incois', target: 'sk_argo', relation: 'Fleet Maintenance' },
      { source: 'dept_niot', target: 'sk_usbl', relation: 'Subsea Hardware Ops' },

      // Employee connections
      { source: 'emp_ananya', target: 'sk_argo', relation: 'Holds Verified Competency (94%)' },
      { source: 'emp_ananya', target: 'sk_cyclone', relation: 'Identified Skill Gap (58%)' },

      // Skills to Trainers
      { source: 'sk_cyclone', target: 'tr_rajesh', relation: 'Chief Evaluator & Trainer' },
      { source: 'sk_wrf', target: 'tr_vandana', relation: 'Curriculum Author' },
      { source: 'sk_usbl', target: 'tr_alok', relation: 'Principal Designer' },

      // Trainers to Courses
      { source: 'tr_rajesh', target: 'crs_cyc', relation: 'Delivers Masterclass' },
      { source: 'tr_alok', target: 'crs_samudrayaan', relation: 'Conducts Lab Simulation' },

      // Courses to Certifications
      { source: 'crs_cyc', target: 'cert_wmo', relation: 'Prepares for WMO Standard' },
      { source: 'sk_argo', target: 'cert_incois', relation: 'Validates Credential' },
    ],
    []
  );

  const filteredNodes = useMemo(() => {
    return initialNodes.filter(n => {
      const matchesType = filterType === 'all' || n.type === filterType;
      const q = (searchQuery || '').toLowerCase().trim();
      const matchesSearch =
        !q ||
        (n.label || '').toLowerCase().includes(q) ||
        (n.type || '').toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [initialNodes, filterType, searchQuery]);

  const selectedNode = initialNodes.find(n => n.id === selectedNodeId) || initialNodes[3];

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'department':
        return '#3b82f6'; // blue
      case 'skill':
        return '#06b6d4'; // cyan
      case 'trainer':
        return '#8b5cf6'; // purple
      case 'course':
        return '#10b981'; // emerald
      case 'certification':
        return '#f59e0b'; // amber
      case 'employee':
        return '#ec4899'; // pink
      default:
        return '#64748b';
    }
  };

  const handleZoom = (delta: number) => {
    setZoomLevel(prev => Math.max(0.7, Math.min(1.5, prev + delta)));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-cyan-950 text-cyan-300 border border-cyan-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
              <Network className="w-3 h-3 mr-1 text-cyan-400" />
              Organizational Knowledge Graph
            </span>
            <span className="text-slate-400 text-xs font-mono">Semantic Entity Mapping</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            AI Organizational Skill Graph
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
            Visualizes multi-dimensional relationships: Employees ↔ Skills ↔ Courses ↔ Trainers ↔ Certifications ↔ Departments. Click any entity to inspect workforce distribution, teaching capacity, and skill gaps.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-2 text-[10px] font-bold">
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-blue-400">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span>Department</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Skill</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-purple-400">
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            <span>Trainer</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Course</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Certification</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-pink-400">
            <span className="w-2 h-2 rounded-full bg-pink-400"></span>
            <span>Employee</span>
          </span>
        </div>
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span>Filter:</span>
          </span>
          {['all', 'skill', 'department', 'trainer', 'course', 'certification'].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                filterType === t
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search skill, trainer, department..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => handleZoom(-0.1)}
              title="Zoom out"
              className="px-2 py-0.5 text-xs text-slate-300 hover:text-white font-bold cursor-pointer"
            >
              -
            </button>
            <span className="text-[10px] font-mono text-cyan-400 px-1">{Math.round(zoomLevel * 100)}%</span>
            <button
              onClick={() => handleZoom(0.1)}
              title="Zoom in"
              className="px-2 py-0.5 text-xs text-slate-300 hover:text-white font-bold cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas & Details Drawer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive SVG Network Canvas */}
        <div className="lg:col-span-2 bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl p-4 relative overflow-hidden h-[620px] flex items-center justify-center">
          <div className="absolute top-3 left-3 z-10 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 font-mono">
            ● Showing {filteredNodes.length} nodes • Click any node to inspect relationships
          </div>

          {/* Canvas SVG */}
          <div className="w-full h-full overflow-auto flex items-center justify-center cursor-grab active:cursor-grabbing">
            <svg
              viewBox="0 0 960 740"
              className="w-full h-full transition-transform duration-150"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <defs>
                <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Network Links */}
              {initialLinks.map((link, idx) => {
                const sourceNode = initialNodes.find(n => n.id === link.source);
                const targetNode = initialNodes.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                const isConnectedToSelected =
                  sourceNode.id === selectedNodeId || targetNode.id === selectedNodeId;

                return (
                  <g key={idx}>
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={isConnectedToSelected ? '#06b6d4' : '#334155'}
                      strokeWidth={isConnectedToSelected ? 2.5 : 1.2}
                      strokeDasharray={isConnectedToSelected ? 'none' : '3 3'}
                      className="transition-all"
                    />
                    {/* Link Relationship Tag */}
                    {isConnectedToSelected && (
                      <text
                        x={(sourceNode.x + targetNode.x) / 2}
                        y={(sourceNode.y + targetNode.y) / 2 - 6}
                        fill="#67e8f9"
                        fontSize="9"
                        fontFamily="monospace"
                        textAnchor="middle"
                        className="bg-slate-900"
                      >
                        {link.relation}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Network Nodes */}
              {filteredNodes.map(node => {
                const isSelected = node.id === selectedNodeId;
                const color = getNodeColor(node.type);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer group"
                  >
                    {/* Halo on select */}
                    {isSelected && (
                      <circle r="34" fill={color} fillOpacity="0.2" className="animate-ping" />
                    )}

                    {/* Outer Circle */}
                    <circle
                      r={isSelected ? 26 : 20}
                      fill="#0f172a"
                      stroke={color}
                      strokeWidth={isSelected ? 3.5 : 2}
                      className="group-hover:scale-110 transition-transform duration-150 shadow-lg"
                    />

                    {/* Inner Core */}
                    <circle r={isSelected ? 10 : 7} fill={color} />

                    {/* Node Label */}
                    <text
                      y={isSelected ? 38 : 32}
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#cbd5e1'}
                      fontSize={isSelected ? '11' : '10'}
                      fontWeight={isSelected ? 'bold' : '500'}
                      className="select-none pointer-events-none drop-shadow"
                    >
                      {node.label.length > 24 ? `${node.label.slice(0, 22)}...` : node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Entity Inspector Panel (Answers the 6 Core Questions) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase tracking-wider bg-slate-950 text-cyan-400 border border-slate-800">
                {selectedNode.type} Details
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {selectedNode.id}</span>
            </div>

            <div>
              <h3 className="text-base font-black text-white">{selectedNode.label}</h3>
              {selectedNode.meta.level && (
                <span className="text-xs font-semibold text-cyan-400 mt-0.5 block">
                  Status: {selectedNode.meta.level}
                </span>
              )}
            </div>

            {/* Answer 1: Who knows this skill? */}
            {selectedNode.meta.knownBy && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Who knows this skill? (Qualified)</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedNode.meta.knownBy.map((p, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Answer 2: Which employees need this skill? */}
            {selectedNode.meta.neededBy && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                  <Target className="w-3.5 h-3.5" />
                  <span>Which employees need this skill? (Skill Gaps)</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedNode.meta.neededBy.map((p, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Answer 3: Which trainers teach it? */}
            {selectedNode.meta.trainers && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-xs font-bold text-purple-400 flex items-center space-x-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Which trainers teach it?</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedNode.meta.trainers.map((tr, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                      <span>{tr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Answer 4: Which courses develop it? */}
            {selectedNode.meta.courses && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-xs font-bold text-cyan-400 flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Which courses develop it?</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedNode.meta.courses.map((crs, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span>{crs}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Answer 5: Which departments have skill gaps? */}
            {selectedNode.meta.gapDepts && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-rose-950/60 space-y-1.5">
                <span className="text-xs font-bold text-rose-400 flex items-center space-x-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Departments with Gaps:</span>
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedNode.meta.gapDepts.map((d, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Trigger */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={() => setActiveTab('admin-readiness')}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-blue-600/20"
            >
              <span>View in Mission Readiness</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('admin-trainer-match')}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Match Trainers for this Skill</span>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
