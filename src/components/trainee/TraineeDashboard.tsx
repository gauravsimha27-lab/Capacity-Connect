import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Target,
  Award,
  BookOpen,
  Clock,
  Flame,
  AlertTriangle,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Lock,
  Bot,
  Zap,
  TrendingUp,
  RotateCcw,
  Briefcase,
  FileSpreadsheet,
  ShieldCheck,
  Building2,
  ChevronRight
} from 'lucide-react';

export const TraineeDashboard: React.FC = () => {
  const {
    currentUser,
    competencies,
    skillGaps,
    roadmap,
    courses,
    badges,
    opportunities,
    matchOpportunity,
    careerReadiness,
    setSelectedOpportunityForDetail,
    setActiveTab,
    setActiveCourseId,
    runSkillAnalysis
  } = useApp();

  const criticalGaps = skillGaps.filter(s => s.priority === 'Critical');
  const activeCourse = courses.find(c => c.id === 'course_sql_01') || courses[0];
  const topOpp = opportunities[0];
  const topMatch = topOpp ? matchOpportunity(topOpp) : null;

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Good morning, {currentUser.name}
              </h1>
              <span className="bg-sky-50 dark:bg-sky-950/50 text-[#0284c7] text-xs px-2.5 py-0.5 rounded-full font-semibold border border-sky-200 dark:border-sky-800">
                Trainee Portal
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {currentUser.designation} • <span className="text-slate-700 dark:text-slate-300 font-medium">{currentUser.department}</span>
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Ministry of Earth Sciences (MoES) • National Earth & Ocean Research Institute
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                runSkillAnalysis();
                setActiveTab('skill-gap');
              }}
              className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>Run AI Skill Gap Scan</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-mentor')}
              className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold text-xs px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <Bot className="w-4 h-4 text-[#7c3aed]" />
              <span>Ask AI Mentor</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Row (6 KPI items as specified in design system) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Overall Competency */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Overall Competency</span>
            <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] dark:bg-sky-950/60 flex items-center justify-center">
              <Award className="w-4 h-4 text-[#0284C7]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.overallCompetency}%</div>
          <div className="text-[11px] text-[#0284C7] mt-1 font-medium">Level 3 Proficient</div>
        </div>

        {/* Learning Progress */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Learning Progress</span>
            <div className="w-8 h-8 rounded-lg bg-[#EDE9FE] dark:bg-purple-950/60 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-[#7C3AED]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.learningProgress}%</div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">Roadmap on track</div>
        </div>

        {/* Courses Completed */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Courses Completed</span>
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] dark:bg-emerald-950/60 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-[#16A34A]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.coursesCompleted}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">Verified Evidence</div>
        </div>

        {/* Learning Hours */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Learning Hours</span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] dark:bg-amber-950/60 flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#D97706]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.learningHours.toFixed(1)}h</div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 mt-1 font-medium">Active Engagement</div>
        </div>

        {/* Skill Gaps */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Skill Gaps</span>
            <div className="w-8 h-8 rounded-lg bg-[#FFE4E6] dark:bg-rose-950/60 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-[#E11D48]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            {currentUser.criticalGapsCount} Critical
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">SQL & Remote Sensing</div>
        </div>

        {/* Current Streak */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Learning Streak</span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] dark:bg-amber-950/60 flex items-center justify-center">
              <Flame className="w-4 h-4 text-[#EA580C]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{currentUser.streakDays} Days</div>
          <div className="text-[11px] text-orange-600 dark:text-orange-400 mt-1 font-medium">Top 5% Cohort</div>
        </div>
      </div>

      {/* Critical Skill Gap Alert Banner */}
      {criticalGaps.length > 0 && (
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/60 p-5 rounded-xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-lg bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Priority Competency Gap Detected</h3>
                <span className="bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300 text-[10.5px] font-semibold px-2 py-0.5 rounded uppercase">
                  Action Required
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed max-w-2xl">
                Your competency in <strong>SQL & Geospatial Database Queries</strong> is currently <strong>{skillGaps.find(s => s.skill.includes('SQL'))?.current}%</strong> (Required for {currentUser.designation}: <strong>80%</strong>).
                Complete <strong>SQL Fundamentals</strong> and the <strong>Argo Buoy Project</strong> to resolve this bottleneck.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => {
                setActiveCourseId('course_sql_01');
                setActiveTab('player');
              }}
              className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Learn SQL Now</span>
            </button>
            <button
              onClick={() => setActiveTab('skill-gap')}
              className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              View Gap Radar
            </button>
          </div>
        </div>
      )}

      {/* MoES Career & Internship Match Spotlight Banner */}
      {topOpp && (
        <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-800/60 p-5 rounded-2xl shadow-md text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                Top MoES Fellowship Match: {topMatch?.overallMatchScore || 94}%
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {topOpp.organization} • {topOpp.location}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                Career Readiness: {careerReadiness?.score || 88}%
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-400" />
                <span>{topOpp.title}</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your verified competency credentials in ocean data and modeling make you a strong candidate for premier MoES research vacancies.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            {topOpp && (
              <button
                onClick={() => setSelectedOpportunityForDetail(topOpp)}
                className="bg-slate-800/90 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explain Match</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('internships')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Explore 5 Opportunities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveTab('resume')}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>AI Resume Studio</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Personalized Learning Path Roadmap + Active Course Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Personalized Roadmap */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center space-x-2">
                <Target className="w-4 h-4 text-[#0284c7]" />
                <span>AI-Generated Personalized Learning Roadmap</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sequential pathway calibrated to close your SQL and Geospatial competency gap
              </p>
            </div>
            <button
              onClick={() => setActiveTab('roadmap')}
              className="text-xs text-[#0284c7] hover:text-[#0369a1] font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <span>Full Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sequential Roadmap Steps */}
          <div className="space-y-3 pt-1">
            {roadmap.map((step, index) => {
              let badgeStyle = 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
              let actionText = 'View Step';
              
              if (step.status === 'completed') {
                badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
                actionText = 'Completed';
              } else if (step.status === 'current') {
                badgeStyle = 'bg-sky-50 text-[#0284c7] border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
                actionText = 'Continue Stage';
              } else if (step.status === 'recommended') {
                badgeStyle = 'bg-purple-50 text-[#7c3aed] border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800';
                actionText = 'Ready to Start';
              }

              return (
                <div
                  key={step.id}
                  className={`p-4 rounded-xl border transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                    step.status === 'current'
                      ? 'bg-sky-50/40 dark:bg-sky-950/20 border-sky-300 dark:border-sky-800 shadow-xs'
                      : 'bg-white dark:bg-slate-850 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-semibold text-slate-700 dark:text-slate-300 shrink-0 mt-0.5">
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{step.title}</h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badgeStyle} uppercase tracking-wider`}>
                          {step.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{step.description}</p>
                      <div className="flex items-center space-x-3 mt-1.5 text-[10px] text-slate-400">
                        <span>⏱ {step.duration}</span>
                        <span>•</span>
                        <span className="text-[#0284c7] font-semibold">{step.competencyGained}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (step.type === 'course') {
                        setActiveCourseId('course_sql_01');
                        setActiveTab('player');
                      } else if (step.type === 'assessment') {
                        setActiveTab('assessments');
                      } else if (step.type === 'project') {
                        setActiveTab('projects');
                      } else if (step.type === 'certificate') {
                        setActiveTab('certificates');
                      }
                    }}
                    className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
                      step.status === 'current'
                        ? 'bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold'
                        : step.status === 'completed'
                        ? 'bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border border-slate-200 dark:border-slate-700'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {actionText}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Current Active Learning & Badges */}
        <div className="space-y-6">
          {/* Active Course Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">In Progress</span>
              <span className="text-xs text-[#0284c7] font-bold">{activeCourse.progress}% Completed</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-white shadow-xs">
              <span className="text-[10px] font-bold uppercase bg-white/20 px-2 py-0.5 rounded tracking-wider">
                {activeCourse.category}
              </span>
              <h4 className="text-sm font-bold mt-2 leading-snug">{activeCourse.title}</h4>
              <p className="text-xs text-slate-300 mt-1">Instructor: {activeCourse.instructor}</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Progress</span>
                <span>1 of 4 Modules</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0284c7] h-full rounded-full transition-all duration-500"
                  style={{ width: `${activeCourse.progress}%` }}
                ></div>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveCourseId(activeCourse.id);
                setActiveTab('player');
              }}
              className="w-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs py-2.5 rounded-lg shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Resume Course Player</span>
            </button>
          </div>

          {/* Quick Badges Showcase */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-white">Earned Badges & XP</span>
              <button
                onClick={() => setActiveTab('achievements')}
                className="text-xs text-[#0284c7] hover:text-[#0369a1] font-medium cursor-pointer"
              >
                View all ({badges.length})
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {badges.slice(0, 3).map(badge => (
                <div
                  key={badge.id}
                  className={`p-2.5 rounded-xl border text-center transition-colors ${
                    badge.unlocked
                      ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800 opacity-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-1">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="text-[10px] font-bold text-slate-800 dark:text-slate-200 truncate">{badge.name}</div>
                  <div className="text-[9px] text-amber-600 dark:text-amber-400 font-semibold">+{badge.xpValue} XP</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
