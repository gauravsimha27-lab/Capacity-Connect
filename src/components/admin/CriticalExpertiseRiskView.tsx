import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CRITICAL_RISK_SKILLS } from '../../data/intelligenceMockData';
import { CriticalRiskSkill } from '../../types';
import {
  AlertOctagon,
  ShieldAlert,
  Users,
  Calendar,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Send,
  Building2,
  FileText,
  UserCheck,
  Video
} from 'lucide-react';

export const CriticalExpertiseRiskView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();
  const [skillsList, setSkillsList] = useState<CriticalRiskSkill[]>(CRITICAL_RISK_SKILLS);
  const [selectedSkillId, setSelectedSkillId] = useState<string>(CRITICAL_RISK_SKILLS[0].id);

  const currentSkill = skillsList.find(s => s.id === selectedSkillId) || skillsList[0];

  const handleScheduleTransfer = (skill: CriticalRiskSkill) => {
    addToast(
      'success',
      'Knowledge Transfer Session Scheduled',
      `Masterclass & Video Archive session logged with ${skill.primaryExperts[0]?.name}. 4 prospective successors invited.`
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-rose-950 text-rose-300 border border-rose-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
                <AlertOctagon className="w-3 h-3 mr-1 text-rose-400" />
                Institutional Continuity Risk
              </span>
              <span className="text-slate-400 text-xs font-mono">Succession & Knowledge Preservation</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
              Critical Expertise Risk & Succession Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
              Identifies mission-critical capabilities with single points of failure (held by ≤3 senior personnel). Flags impending retirement timelines, maps prospective successors, and orchestrates active institutional knowledge capture.
            </p>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs font-mono text-right">
            <span className="text-rose-400 font-bold block">3 Critical Knowledge Vulnerabilities</span>
            <span className="text-[11px] text-slate-500">Impending 2026-2028 Retirements</span>
          </div>
        </div>
      </div>

      {/* Grid: Left column list of vulnerable skills, Right column deep succession dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: List of Vulnerable Skills */}
        <div className="lg:col-span-1 space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-1">
            Vulnerable Competencies:
          </span>

          {skillsList.map(skill => {
            const isSelected = skill.id === selectedSkillId;
            return (
              <div
                key={skill.id}
                onClick={() => setSelectedSkillId(skill.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-slate-900 border-rose-500/80 shadow-lg shadow-rose-950/30 ring-1 ring-rose-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                    {skill.riskLevel} RISK ({skill.expertCount} Experts Nationally)
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{skill.domain}</span>
                </div>

                <h4 className="text-xs font-bold text-white leading-snug">{skill.skillName}</h4>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Successors: {skill.potentialSuccessors.length} Identified</span>
                  <span className="text-cyan-400 font-medium">{skill.preservationStatus}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Detailed Succession & Continuity Dossier */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-rose-400 font-mono font-semibold uppercase tracking-wider">
                {currentSkill.domain} • {currentSkill.category}
              </span>
              <h2 className="text-lg font-black text-white">{currentSkill.skillName}</h2>
              <p className="text-xs text-slate-400 max-w-2xl">{currentSkill.impactDescription}</p>
            </div>

            <button
              onClick={() => handleScheduleTransfer(currentSkill)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs transition-all flex items-center space-x-1.5 cursor-pointer shadow-lg shadow-blue-500/20 shrink-0"
            >
              <Video className="w-4 h-4 text-cyan-300" />
              <span>Schedule Knowledge Session</span>
            </button>
          </div>

          {/* Primary Experts vs Potential Successors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Primary Experts */}
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-950/80 space-y-3">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Users className="w-4 h-4" />
                <span>Primary Senior Experts ({currentSkill.primaryExperts.length})</span>
              </span>

              <div className="space-y-2.5">
                {currentSkill.primaryExperts.map((exp, idx) => (
                  <div key={idx} className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{exp.name}</span>
                      {exp.yearsToRetirement && (
                        <span className="text-[10px] font-mono bg-rose-950 text-rose-300 px-2 py-0.5 rounded border border-rose-800">
                          Retires in {exp.yearsToRetirement} yrs
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 block">{exp.designation}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{exp.institute}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Identified Potential Successors */}
            <div className="bg-slate-950 p-4 rounded-xl border border-emerald-950/80 space-y-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
                <UserCheck className="w-4 h-4" />
                <span>Prospective Successors Mapped ({currentSkill.potentialSuccessors.length})</span>
              </span>

              <div className="space-y-2.5">
                {currentSkill.potentialSuccessors.map((succ, idx) => (
                  <div key={idx} className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{succ.name}</span>
                      <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                        Readiness: {succ.readinessScore}%
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 block">{succ.designation}</span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${succ.readinessScore}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Continuity Actions */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Recommended Continuity & Preservation Plan</span>
            </h3>

            <ul className="space-y-2 text-xs">
              {currentSkill.recommendedActions.map((action, idx) => (
                <li key={idx} className="bg-slate-900 p-3 rounded-xl border border-slate-800/80 text-slate-300 flex items-start space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                  <span className="leading-relaxed">{action}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-900">
              <span className="text-xs text-slate-400 font-mono">
                Status: <strong className="text-amber-400">{currentSkill.preservationStatus}</strong>
              </span>

              <button
                onClick={() => setActiveTab('knowledge')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Upload SOP to Knowledge Hub</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
