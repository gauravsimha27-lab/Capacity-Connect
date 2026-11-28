import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ROLE_COMPETENCY_SPECS } from '../../data/intelligenceMockData';
import { RoleCompetencySpec } from '../../types';
import {
  Layers,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Plus,
  Edit2,
  Trash2,
  Users,
  Target,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2,
  Briefcase
} from 'lucide-react';

export const RoleSkillMatrixView: React.FC = () => {
  const { trainees, currentUser, setActiveTab, addToast } = useApp();
  const [activeTab, setActiveMatrixTab] = useState<'matrix' | 'builder'>('matrix');
  const [selectedRoleId, setSelectedRoleId] = useState<string>(ROLE_COMPETENCY_SPECS[0].roleId);
  const [specs, setSpecs] = useState<RoleCompetencySpec[]>(ROLE_COMPETENCY_SPECS);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'>('Advanced');
  const [newSkillMinScore, setNewSkillMinScore] = useState(80);

  const currentRole = specs.find(s => s.roleId === selectedRoleId) || specs[0];

  // Evaluate candidate trainees against this role
  // Sample candidate statuses: 🟢 Meets, 🟡 Developing, 🔴 Gap
  const evaluatedEmployees = [
    {
      id: 'usr_trainee_01',
      name: 'Ananya Sharma',
      designation: 'Junior Oceanographic Data Analyst',
      department: 'Research & Analytics',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      overallMatch: 74,
      skillsStatus: [
        { skill: currentRole.requiredCompetencies[0]?.skillName || 'Primary Skill', status: 'developing', score: 68 },
        { skill: currentRole.requiredCompetencies[1]?.skillName || 'Secondary Skill', status: 'developing', score: 62 },
        { skill: currentRole.requiredCompetencies[2]?.skillName || 'Tertiary Skill', status: 'meets', score: 86 },
        { skill: currentRole.requiredCompetencies[3]?.skillName || 'Quaternary Skill', status: 'gap', score: 42 },
      ],
    },
    {
      id: 'usr_trainee_03',
      name: 'Meera Shah',
      designation: 'Meteorological AI Specialist',
      department: 'IMD Division',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      overallMatch: 92,
      skillsStatus: [
        { skill: currentRole.requiredCompetencies[0]?.skillName || 'Primary Skill', status: 'meets', score: 90 },
        { skill: currentRole.requiredCompetencies[1]?.skillName || 'Secondary Skill', status: 'meets', score: 88 },
        { skill: currentRole.requiredCompetencies[2]?.skillName || 'Tertiary Skill', status: 'meets', score: 85 },
        { skill: currentRole.requiredCompetencies[3]?.skillName || 'Quaternary Skill', status: 'developing', score: 72 },
      ],
    },
    {
      id: 'usr_trainee_02',
      name: 'Rahul Menon',
      designation: 'Atmospheric Data Scientist',
      department: 'INCOIS',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      overallMatch: 81,
      skillsStatus: [
        { skill: currentRole.requiredCompetencies[0]?.skillName || 'Primary Skill', status: 'meets', score: 82 },
        { skill: currentRole.requiredCompetencies[1]?.skillName || 'Secondary Skill', status: 'developing', score: 74 },
        { skill: currentRole.requiredCompetencies[2]?.skillName || 'Tertiary Skill', status: 'meets', score: 80 },
        { skill: currentRole.requiredCompetencies[3]?.skillName || 'Quaternary Skill', status: 'gap', score: 50 },
      ],
    },
  ];

  const handleAddCompetencyToRole = () => {
    if (!newSkillName.trim()) return;
    setSpecs(prev =>
      prev.map(r => {
        if (r.roleId === selectedRoleId) {
          return {
            ...r,
            requiredCompetencies: [
              ...r.requiredCompetencies,
              { skillName: newSkillName.trim(), requiredLevel: newSkillLevel, minScore: newSkillMinScore },
            ],
          };
        }
        return r;
      })
    );
    setNewSkillName('');
    addToast('success', 'Competency Benchmark Added', `Added "${newSkillName}" requirement to ${currentRole.roleTitle}.`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-indigo-950 text-indigo-300 border border-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
              <Layers className="w-3 h-3 mr-1 text-indigo-400" />
              Role Benchmark Governance
            </span>
            <span className="text-slate-400 text-xs font-mono">Competency Architecture</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Role-Based Skill Matrix & Competency Framework
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
            Define organizational competency requirements per role and compare real workforce readiness: 🟢 Meets Requirement, 🟡 Developing, 🔴 Gap.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveMatrixTab('matrix')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'matrix' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Role Skill Matrix
          </button>
          <button
            onClick={() => setActiveMatrixTab('builder')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'builder' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Framework Builder
          </button>
        </div>
      </div>

      {/* Role Selector Pill Bar */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Role:</span>
        {specs.map(role => (
          <button
            key={role.roleId}
            onClick={() => setSelectedRoleId(role.roleId)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedRoleId === role.roleId
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-950 text-slate-300 border border-slate-800 hover:text-white'
            }`}
          >
            {role.roleTitle}
          </button>
        ))}
      </div>

      {/* VIEW 1: ROLE SKILL MATRIX */}
      {activeTab === 'matrix' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-cyan-400 font-mono font-semibold">{currentRole.department}</span>
              <h2 className="text-lg font-black text-white">{currentRole.roleTitle}</h2>
              <p className="text-xs text-slate-400">{currentRole.description}</p>
            </div>

            <div className="flex items-center space-x-3 text-xs font-medium">
              <span className="flex items-center space-x-1 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span>🟢 Meets</span>
              </span>
              <span className="flex items-center space-x-1 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span>🟡 Developing</span>
              </span>
              <span className="flex items-center space-x-1 text-rose-400">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <span>🔴 Gap</span>
              </span>
            </div>
          </div>

          {/* Matrix Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-mono tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3.5">Candidate Personnel</th>
                  <th className="p-3.5 text-center">Overall Fit</th>
                  {currentRole.requiredCompetencies.map((c, idx) => (
                    <th key={idx} className="p-3.5">
                      <span className="text-white block font-bold">{c.skillName}</span>
                      <span className="text-[9px] text-cyan-400 font-normal">
                        Req: {c.requiredLevel} ({c.minScore}%)
                      </span>
                    </th>
                  ))}
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {evaluatedEmployees.map(emp => (
                  <tr key={emp.id} className="hover:bg-slate-950/60 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center space-x-3">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-700"
                        />
                        <div>
                          <span className="font-bold text-white block">{emp.name}</span>
                          <span className="text-[10px] text-slate-400">{emp.designation}</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 text-center">
                      <span
                        className={`font-mono font-bold text-xs px-2 py-0.5 rounded-full ${
                          emp.overallMatch >= 85
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}
                      >
                        {emp.overallMatch}%
                      </span>
                    </td>

                    {emp.skillsStatus.map((s, sIdx) => {
                      const isMeets = s.status === 'meets';
                      const isDev = s.status === 'developing';
                      return (
                        <td key={sIdx} className="p-3.5">
                          <div className="flex items-center space-x-2">
                            {isMeets && (
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                            )}
                            {isDev && (
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
                            )}
                            {!isMeets && !isDev && (
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
                            )}
                            <span className="font-mono text-slate-300 font-semibold">{s.score}%</span>
                          </div>
                        </td>
                      );
                    })}

                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setActiveTab('skill-gap')}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Remediate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: COMPETENCY FRAMEWORK BUILDER */}
      {activeTab === 'builder' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-black text-white">Competency Framework Benchmark Editor</h2>
              <p className="text-xs text-slate-400">Configure benchmark requirements for {currentRole.roleTitle}</p>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-lg border border-cyan-800">
              {currentRole.requiredCompetencies.length} Required Competencies
            </span>
          </div>

          {/* Active Requirements List */}
          <div className="space-y-3">
            {currentRole.requiredCompetencies.map((comp, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white block">{comp.skillName}</span>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                    <span>Required Level: <strong className="text-cyan-400">{comp.requiredLevel}</strong></span>
                    <span>•</span>
                    <span>Min Benchmark Score: <strong className="text-emerald-400">{comp.minScore}%</strong></span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-slate-500">Benchmark Active</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Competency Benchmark Form */}
          <div className="bg-slate-950 p-5 rounded-xl border border-blue-900/40 space-y-4">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Competency Requirement to {currentRole.roleTitle}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-1">
                <label className="text-[10px] text-slate-400 block font-mono mb-1">Competency / Skill Name</label>
                <input
                  type="text"
                  placeholder="e.g. Seismic Wave Inversion"
                  value={newSkillName}
                  onChange={e => setNewSkillName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block font-mono mb-1">Required Level</label>
                <select
                  value={newSkillLevel}
                  onChange={e => setNewSkillLevel(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block font-mono mb-1">Minimum Benchmark Score (%)</label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={newSkillMinScore}
                  onChange={e => setNewSkillMinScore(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              onClick={handleAddCompetencyToRole}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Benchmark to Framework</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
