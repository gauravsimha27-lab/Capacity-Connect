import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Opportunity } from '../../types';
import {
  Search,
  Filter,
  Briefcase,
  Building2,
  MapPin,
  Clock,
  IndianRupee,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileSpreadsheet,
  Send,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Layers,
  FileText
} from 'lucide-react';

export const InternshipDiscoveryView: React.FC = () => {
  const {
    opportunities,
    applications,
    matchOpportunity,
    setSelectedOpportunityForDetail,
    setActiveResumeTargetOpp,
    setActiveTab,
    applyToOpportunity,
    careerReadiness
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'explore' | 'applications'>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedInstitute, setSelectedInstitute] = useState('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState('All');
  const [onlyHighMatch, setOnlyHighMatch] = useState(false);

  // Compute matches for all opportunities
  const opportunitiesWithMatch = useMemo(() => {
    return opportunities.map(opp => ({
      opp,
      match: matchOpportunity(opp)
    }));
  }, [opportunities, matchOpportunity]);

  // Filtered list
  const filteredOpportunities = useMemo(() => {
    const searchLower = (searchQuery || '').toLowerCase().trim();
    const instLower = (selectedInstitute || '').toLowerCase().trim();

    return opportunitiesWithMatch.filter(({ opp, match }) => {
      const matchesSearch =
        !searchLower ||
        (opp.title || '').toLowerCase().includes(searchLower) ||
        (opp.organization || '').toLowerCase().includes(searchLower) ||
        (opp.requiredSkills || []).some(s => (s || '').toLowerCase().includes(searchLower));

      const matchesDomain = selectedDomain === 'All' || opp.domain === selectedDomain;
      const matchesInstitute =
        selectedInstitute === 'All' ||
        (opp.organization || '').toLowerCase().includes(instLower);
      const matchesWorkMode = selectedWorkMode === 'All' || opp.workMode === selectedWorkMode;
      const matchesScore = !onlyHighMatch || (match?.overallMatchScore || 0) >= 85;

      return matchesSearch && matchesDomain && matchesInstitute && matchesWorkMode && matchesScore;
    });
  }, [opportunitiesWithMatch, searchQuery, selectedDomain, selectedInstitute, selectedWorkMode, onlyHighMatch]);

  const domainOptions = ['All', 'Ocean Modeling', 'Atmospheric Sciences', 'Polar Cryosphere', 'Geohazards & Seismology', 'Earth System AI'];
  const instituteOptions = ['All', 'INCOIS', 'IMD', 'IITM', 'NCPOR', 'NIOT', 'WeatherTech'];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner: Career Readiness & High Match Alert */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-800/50 p-6 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                MoES Career & Internship Intelligence Hub
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                SIH 2026 Ecosystem
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Verified Competency to Mission Opportunity
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore premier internships and research fellowships across the Ministry of Earth Sciences. Match scores are transparently calculated using your verified assessments, project submissions, and competency credentials.
            </p>
          </div>

          {/* Career Readiness Score Badge */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl shrink-0">
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-4 border-slate-700 flex items-center justify-center bg-slate-900">
                <span className="text-xl font-bold text-emerald-400">{careerReadiness.score}%</span>
              </div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs uppercase font-semibold text-slate-400">Career Readiness Level</div>
              <div className="text-sm font-bold text-white">{careerReadiness.level}</div>
              <div className="text-[11px] text-emerald-400 font-medium">
                {careerReadiness.nextMilestone}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic High Match Callout */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4 flex-wrap text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              <strong className="text-emerald-300">Verified Proof Advantage:</strong> Your certified SQL & Oceanography modules elevated your match for INCOIS Fellowship to 96%!
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('resume')}
              className="px-3 py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 font-medium flex items-center gap-1.5 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Open AI Resume Studio
            </button>
            <button
              onClick={() => setActiveTab('assessments')}
              className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 font-medium flex items-center gap-1.5 transition-colors"
            >
              Take Assessment to Elevate Match
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sub-tab Switcher & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Sub-tabs */}
        <div className="flex items-center p-1 bg-slate-800 rounded-xl border border-slate-700 w-fit">
          <button
            onClick={() => setActiveSubTab('explore')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubTab === 'explore'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Explore Opportunities ({filteredOpportunities.length})
          </button>
          <button
            onClick={() => setActiveSubTab('applications')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeSubTab === 'applications'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Send className="w-4 h-4" />
            My Submitted Applications
            {applications.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-emerald-500 text-slate-950">
                {applications.length}
              </span>
            )}
          </button>
        </div>

        {/* Search Input */}
        {activeSubTab === 'explore' && (
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, institute, or skill (e.g., INCOIS, Python)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        )}
      </div>

      {activeSubTab === 'explore' ? (
        <>
          {/* Filters Bar */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Filter className="w-3.5 h-3.5" />
                <span className="font-semibold uppercase tracking-wider text-[11px]">Domain:</span>
              </div>
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                {domainOptions.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <div className="flex items-center gap-1.5 text-slate-400 ml-2">
                <Building2 className="w-3.5 h-3.5" />
                <span className="font-semibold uppercase tracking-wider text-[11px]">Institute:</span>
              </div>
              <select
                value={selectedInstitute}
                onChange={(e) => setSelectedInstitute(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                {instituteOptions.map(inst => (
                  <option key={inst} value={inst}>{inst}</option>
                ))}
              </select>

              <select
                value={selectedWorkMode}
                onChange={(e) => setSelectedWorkMode(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Work Modes</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            {/* High match toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
              <input
                type="checkbox"
                checked={onlyHighMatch}
                onChange={(e) => setOnlyHighMatch(e.target.checked)}
                className="rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-0 focus:ring-offset-0"
              />
              <span className="font-medium text-xs flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                High Match Only (85%+)
              </span>
            </label>
          </div>

          {/* Opportunities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredOpportunities.map(({ opp, match }) => {
              const isApplied = applications.some(a => a.opportunityId === opp.id);
              const scoreColor =
                match.overallMatchScore >= 88
                  ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                  : match.overallMatchScore >= 70
                  ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
                  : 'text-amber-400 bg-amber-500/10 border-amber-500/30';

              return (
                <div
                  key={opp.id}
                  className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all p-5 flex flex-col justify-between space-y-4 relative group shadow-lg"
                >
                  {/* Top Bar: Institute badge & Match Score */}
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {opp.instituteBadge || opp.organization}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                          {opp.type}
                        </span>
                      </div>

                      {/* Explainable Match Pill */}
                      <button
                        onClick={() => setSelectedOpportunityForDetail(opp)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border font-bold text-xs ${scoreColor} hover:scale-105 transition-transform`}
                        title="Click to view explainable evaluation breakdown"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {match.overallMatchScore}% Match
                      </button>
                    </div>

                    {/* Role Title & Org */}
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {opp.title}
                    </h3>
                    <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      <span>{opp.organization}</span>
                      <span>•</span>
                      <span>{opp.department}</span>
                    </div>

                    {/* Description snippet */}
                    <p className="text-xs text-slate-300 line-clamp-2 mt-2.5 leading-relaxed">
                      {opp.description}
                    </p>

                    {/* Key Attributes */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 text-xs text-slate-400 border-t border-slate-800/80 mt-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate">{opp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span>{opp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300 font-medium truncate">{opp.stipendAmount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" />
                        <span className="truncate">Due {opp.applicationDeadline}</span>
                      </div>
                    </div>

                    {/* Skills & Match Breakdown Chips */}
                    <div className="mt-3 space-y-1.5">
                      <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                        Required Capabilities:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {opp.requiredSkills.slice(0, 4).map((skill, i) => {
                          const isMatched = match.matchedSkills.includes(skill);
                          const isDev = match.developingSkills.includes(skill);
                          return (
                            <span
                              key={i}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-medium flex items-center gap-1 border ${
                                isMatched
                                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                                  : isDev
                                  ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                                  : 'bg-slate-800 text-slate-400 border-slate-700'
                              }`}
                            >
                              {isMatched ? (
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              ) : isDev ? (
                                <TrendingUp className="w-3 h-3 text-cyan-400" />
                              ) : (
                                <AlertCircle className="w-3 h-3 text-slate-500" />
                              )}
                              {skill}
                            </span>
                          );
                        })}
                        {opp.requiredSkills.length > 4 && (
                          <span className="text-[11px] text-slate-500 self-center">
                            +{opp.requiredSkills.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                    <button
                      onClick={() => setSelectedOpportunityForDetail(opp)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      Explainable Breakdown
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setActiveResumeTargetOpp(opp);
                          setActiveTab('resume');
                        }}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="Tailor Resume for this role in Resume Studio"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-purple-400" />
                      </button>

                      <button
                        onClick={() => applyToOpportunity(opp.id)}
                        disabled={isApplied}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isApplied
                            ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-not-allowed'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Applied
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Apply ({match.overallMatchScore}%)
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredOpportunities.length === 0 && (
            <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <Briefcase className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-semibold text-white">No Matching Opportunities Found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try clearing search filters or lowering the minimum match threshold to view all active Ministry vacancies.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDomain('All');
                  setSelectedInstitute('All');
                  setSelectedWorkMode('All');
                  setOnlyHighMatch(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </>
      ) : (
        /* My Applications Tab */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Send className="w-4 h-4 text-indigo-400" />
              Submitted Applications & Status Tracking ({applications.length})
            </h2>
            <span className="text-xs text-slate-400">
              Direct telemetry into MoES Selection Committees
            </span>
          </div>

          {applications.length > 0 ? (
            <div className="space-y-3">
              {applications.map(app => (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {app.organization}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300">
                        {app.domain}
                      </span>
                      <span className="text-xs text-slate-400">
                        Applied: {app.appliedDate}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {app.opportunityTitle}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {app.feedback}
                    </p>
                    {app.interviewDate && (
                      <div className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5 pt-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        Academic Interview Scheduled: {app.interviewDate}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:items-end gap-2 shrink-0">
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                        app.status === 'Interview Scheduled'
                          ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                          : app.status === 'Under Review'
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      }`}
                    >
                      Status: {app.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      Match Score: <strong className="text-white">{app.matchScoreAtApplication}%</strong>
                    </span>
                    <span className="text-[11px] text-emerald-400 font-medium">
                      Stipend: {app.stipendAmount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <Send className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-semibold text-white">No Applications Submitted Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Explore open fellowships and internships above to submit your credentials with transparent explainable matching.
              </p>
              <button
                onClick={() => setActiveSubTab('explore')}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                Browse Open Opportunities
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
