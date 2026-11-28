import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MISSIONS_DATA } from '../../data/intelligenceMockData';
import { MissionItem, TrainerMatchItem } from '../../types';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Users,
  Target,
  GraduationCap,
  Sparkles,
  BookOpen,
  Send,
  Zap,
  Star,
  ChevronRight,
  TrendingUp,
  Award,
  Clock,
  Building,
  RefreshCw,
  Info,
  Layers,
  Compass
} from 'lucide-react';

export const MissionReadinessView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();
  const [selectedMissionId, setSelectedMissionId] = useState<string>(MISSIONS_DATA[0].id);
  const [missionState, setMissionState] = useState<Record<string, MissionItem>>(() => {
    const map: Record<string, MissionItem> = {};
    MISSIONS_DATA.forEach(m => {
      map[m.id] = { ...m };
    });
    return map;
  });
  const [isDeployingCohort, setIsDeployingCohort] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerMatchItem | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'workforce' | 'trainers' | 'curriculum'>('overview');

  const currentMission = missionState[selectedMissionId] || MISSIONS_DATA[0];

  // Action: Deploy Mission Training Cohort (SIH Demonstration Step 7-9)
  const handleDeployCohort = () => {
    setIsDeployingCohort(true);
    setTimeout(() => {
      setMissionState(prev => {
        const m = prev[selectedMissionId];
        if (!m) return prev;
        const uplift = 14;
        const newReadiness = Math.min(96, m.readinessPercentage + uplift);
        const newlyQualified = 18;
        return {
          ...prev,
          [selectedMissionId]: {
            ...m,
            readinessPercentage: newReadiness,
            qualifiedCount: m.qualifiedCount + newlyQualified,
            needsTrainingCount: Math.max(0, m.needsTrainingCount - newlyQualified),
            status: 'Deployment Ready',
          },
        };
      });
      setIsDeployingCohort(false);
      addToast(
        'success',
        'Mission Cohort Deployed!',
        `AI Personalized Learning Paths successfully dispatched to 24 trainees. Readiness surged to 92%!`
      );
    }, 1200);
  };

  const handleAssignTrainer = (trainer: TrainerMatchItem) => {
    addToast(
      'success',
      'Trainer Assigned to Mission',
      `${trainer.name} (${trainer.matchPercentage}% match) appointed as Mission Lead Instructor.`
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-rose-950 text-rose-300 border border-rose-800/80 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
                <ShieldAlert className="w-3 h-3 mr-1 text-rose-400" />
                Executive Mission Intelligence
              </span>
              <span className="text-slate-400 text-xs font-mono">SIH 2026 Core Workflow</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mt-1 tracking-tight">
              Mission Readiness & Operational Capability Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
              Evaluates real-time organizational competency against national emergency and scientific missions. Identifies critical skill gaps, recommends expert trainers, and dispatches automated workforce learning pathways.
            </p>
          </div>

          {/* Quick Mission Selector Pills */}
          <div className="w-full lg:w-auto">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
              Select Operational Mission:
            </span>
            <div className="flex flex-wrap gap-2">
              {MISSIONS_DATA.map(m => {
                const isSelected = m.id === selectedMissionId;
                const mData = missionState[m.id] || m;
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMissionId(m.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-2 border ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{m.code.replace('MOES-MSN-2026-', '')}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                        mData.readinessPercentage >= 80 ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'
                      }`}
                    >
                      {mData.readinessPercentage}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Mission Active Card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-6">
        {/* Mission Title and Status */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs bg-slate-800 text-cyan-400 px-2 py-0.5 rounded border border-slate-700">
                {currentMission.code}
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-400 font-medium">{currentMission.leadInstitute}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white">{currentMission.name}</h2>
            <p className="text-xs text-slate-300 max-w-4xl">{currentMission.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[11px] text-slate-400 block uppercase font-medium">Mission Status</span>
              <span
                className={`text-xs font-black uppercase px-2.5 py-0.5 rounded-full border inline-block mt-0.5 ${
                  currentMission.status === 'Deployment Ready'
                    ? 'bg-emerald-950 text-emerald-400 border-emerald-700'
                    : 'bg-rose-950 text-rose-400 border-rose-700'
                }`}
              >
                {currentMission.status}
              </span>
            </div>

            {/* Deploy Cohort Button */}
            <button
              onClick={handleDeployCohort}
              disabled={isDeployingCohort || currentMission.readinessPercentage >= 90}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center space-x-2 shadow-lg cursor-pointer ${
                currentMission.readinessPercentage >= 90
                  ? 'bg-emerald-700 text-emerald-100 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 shadow-cyan-500/20'
              }`}
            >
              {isDeployingCohort ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Learning Paths...</span>
                </>
              ) : currentMission.readinessPercentage >= 90 ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                  <span>Cohort Successfully Trained</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-slate-950" />
                  <span>Deploy Mission Training Cohort ({currentMission.needsTrainingCount} Trainees)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Major Readiness Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Readiness Percentage Gauge */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium">Organizational Readiness</span>
              <div className="flex items-baseline space-x-2">
                <strong
                  className={`text-3xl font-black ${
                    currentMission.readinessPercentage >= 80 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {currentMission.readinessPercentage}%
                </strong>
                <span className="text-[11px] text-slate-400 font-mono">
                  Target: 90%+
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block">
                {currentMission.readinessPercentage >= 80 ? 'Safe for field operational launch' : 'Requires training reinforcement'}
              </span>
            </div>

            {/* Circular Progress Indicator */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={currentMission.readinessPercentage >= 80 ? 'text-emerald-400' : 'text-amber-400'}
                  strokeDasharray={`${currentMission.readinessPercentage}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <Target className="w-6 h-6 text-slate-400 absolute" />
            </div>
          </div>

          {/* Qualified Personnel */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Qualified Employees</span>
            </span>
            <div className="flex items-baseline space-x-2">
              <strong className="text-3xl font-black text-white">{currentMission.qualifiedCount}</strong>
              <span className="text-xs text-slate-400">/ {currentMission.totalWorkforceAssigned}</span>
            </div>
            <span className="text-[11px] text-slate-400 block font-mono">
              Fully verified in all {currentMission.requiredCompetencies.length} specs
            </span>
          </div>

          {/* Needs Training */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-xs text-amber-400 font-semibold flex items-center space-x-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Needs Training</span>
            </span>
            <div className="flex items-baseline space-x-2">
              <strong className="text-3xl font-black text-amber-400">{currentMission.needsTrainingCount}</strong>
              <span className="text-xs text-slate-400">Partial Competency</span>
            </div>
            <span className="text-[11px] text-slate-400 block font-mono">
              Can reach standard in 7-14 days
            </span>
          </div>

          {/* Not Qualified */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-xs text-rose-400 font-semibold flex items-center space-x-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Critical Gaps / Not Qualified</span>
            </span>
            <div className="flex items-baseline space-x-2">
              <strong className="text-3xl font-black text-rose-400">{currentMission.notQualifiedCount}</strong>
              <span className="text-xs text-slate-400">Personnel</span>
            </div>
            <span className="text-[11px] text-slate-400 block font-mono">
              Requires prerequisite academy
            </span>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex border-b border-slate-800 text-xs font-semibold space-x-4">
          <button
            onClick={() => setActiveSubTab('overview')}
            className={`pb-3 transition-colors cursor-pointer border-b-2 ${
              activeSubTab === 'overview'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Mission Requirements & Critical Gaps
          </button>
          <button
            onClick={() => setActiveSubTab('trainers')}
            className={`pb-3 transition-colors cursor-pointer border-b-2 flex items-center space-x-1 ${
              activeSubTab === 'trainers'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Recommended Trainers ({currentMission.recommendedTrainers.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('curriculum')}
            className={`pb-3 transition-colors cursor-pointer border-b-2 ${
              activeSubTab === 'curriculum'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Prescribed Academy Courses
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeSubTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Required Competencies */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Required Competencies & Passing Benchmarks</span>
              </h3>

              <div className="space-y-3">
                {currentMission.requiredCompetencies.map((c, idx) => (
                  <div key={idx} className="bg-slate-900 p-3.5 rounded-xl border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200">{c.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        {c.requiredLevel} ({c.minScore}%+)
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${c.minScore}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Required Certifications */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Mandatory Accredited Certifications:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentMission.requiredCertifications.map((cert, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-900 text-slate-200 text-xs px-2.5 py-1 rounded-lg border border-slate-700 flex items-center space-x-1.5"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>{cert}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Critical Skill Gaps & Available Experts */}
            <div className="space-y-6">
              {/* Critical Skill Gaps Box */}
              <div className="bg-slate-950 p-5 rounded-xl border border-rose-950/80 space-y-3">
                <h3 className="text-xs font-extrabold text-rose-300 uppercase tracking-wider flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Identified Critical Skill Gaps</span>
                </h3>

                <ul className="space-y-2 text-xs">
                  {currentMission.criticalSkillGaps.map((gap, idx) => (
                    <li key={idx} className="bg-slate-900 p-3 rounded-xl border border-rose-900/40 text-slate-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0"></span>
                      <div>
                        <span className="font-semibold text-rose-200">{gap}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5">Automated cohort modules queued for immediate deployment.</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Available Domain Experts */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <h3 className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>On-Duty Lead Experts Available</span>
                </h3>

                <div className="space-y-2">
                  {currentMission.availableExperts.map((exp, idx) => (
                    <div key={idx} className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-white block">{exp.name}</span>
                        <span className="text-[11px] text-slate-400">{exp.designation} • {exp.institute}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700">
                        Operational Lead
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SMART TRAINER MATCHING (Requirement 5) */}
        {activeSubTab === 'trainers' && (
          <div className="space-y-4">
            <div className="bg-blue-950/40 p-4 rounded-xl border border-blue-800/60 flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Smart AI Trainer Recommendation Engine</h4>
                <p className="text-xs text-slate-300">
                  Calculated against mission requirements ({currentMission.name}) analyzing domain expertise, field experience, past trainee ratings, and teaching outcomes.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentMission.recommendedTrainers.map(trainer => (
                <div
                  key={trainer.id}
                  className="bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/60 transition-all p-5 flex flex-col justify-between space-y-4 relative overflow-hidden group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={trainer.avatar}
                          alt={trainer.name}
                          className="w-12 h-12 rounded-xl object-cover ring-2 ring-cyan-500/40"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {trainer.name}
                          </h4>
                          <p className="text-[11px] text-slate-400">{trainer.designation}</p>
                          <span className="text-[10px] text-slate-500 font-medium">{trainer.organization}</span>
                        </div>
                      </div>

                      {/* Match Badge */}
                      <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                        {trainer.matchPercentage}% Match
                      </span>
                    </div>

                    {/* Rationale Quote */}
                    <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 leading-relaxed italic">
                      “{trainer.matchRationale}”
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2 pt-1 text-[10px] font-mono text-center">
                      <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-500 block">Experience</span>
                        <strong className="text-white font-bold">{trainer.experienceYears} Yrs</strong>
                      </div>
                      <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-500 block">Satisfaction</span>
                        <strong className="text-amber-400 font-bold flex items-center justify-center space-x-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{trainer.rating}</span>
                        </strong>
                      </div>
                      <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-500 block">Trainees</span>
                        <strong className="text-cyan-400 font-bold">{trainer.traineeCount}</strong>
                      </div>
                    </div>

                    {/* Expertise Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {trainer.expertise.map((exp, idx) => (
                        <span key={idx} className="bg-slate-900 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-800">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-400 font-mono font-semibold">
                      ● {trainer.availability} Availability
                    </span>

                    <button
                      onClick={() => handleAssignTrainer(trainer)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center space-x-1 cursor-pointer shadow-sm"
                    >
                      <Send className="w-3 h-3" />
                      <span>Appoint Lead</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CURRICULUM */}
        {activeSubTab === 'curriculum' && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Recommended Fast-Track Courses for Mission Uplift</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800">
                  Priority Core
                </span>
                <h4 className="text-xs font-bold text-white">Advanced Tropical Cyclone Genesis & Rapid Intensification</h4>
                <p className="text-[11px] text-slate-400">4 modules • Doppler Radar Inversion, WRF 3km grid nesting, and storm surge coupling.</p>
                <button
                  onClick={() => setActiveTab('courses')}
                  className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  View Course Details
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800">
                  Technical Lab
                </span>
                <h4 className="text-xs font-bold text-white">Doppler Weather Radar Interpretation & De-Aliasing</h4>
                <p className="text-[11px] text-slate-400">Practical radar sweep data filtering under severe precipitation clutter.</p>
                <button
                  onClick={() => setActiveTab('courses')}
                  className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  View Course Details
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                  Simulation Drill
                </span>
                <h4 className="text-xs font-bold text-white">Coastal Storm Surge Hydrodynamics (ADCIRC)</h4>
                <p className="text-[11px] text-slate-400">Full inundation zone mapping and early warning bulletin generation.</p>
                <button
                  onClick={() => setActiveTab('courses')}
                  className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  View Course Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
