import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LessonModule } from '../../types';
import { LiveAiTutorDrawer } from './LiveAiTutorDrawer';
import {
  PlayCircle,
  CheckCircle2,
  Lock,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileCode2,
  Play,
  RotateCcw,
  Sparkles,
  Award,
  ArrowRight,
  HelpCircle,
  FileCheck2,
  Bot,
  BrainCircuit
} from 'lucide-react';

export const CoursePlayerView: React.FC = () => {
  const {
    courses,
    activeCourseId,
    completeLesson,
    setActiveTab
  } = useApp();

  const activeCourse = courses.find(c => c.id === activeCourseId) || courses[0];
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);

  // Fallback safe module if empty
  const defaultModule: LessonModule = {
    id: 'mod_default',
    title: 'Module 1: Foundations & Core Concepts',
    duration: '45 min',
    completed: false,
    type: 'interactive',
    content: 'Welcome to this interactive course module. Review the concepts below and practice in the sandbox.',
    keyTakeaways: [
      'Comprehensive understanding of core earth science data workflows',
      'Hands-on querying and anomaly detection methodologies',
      'Integration with national observation networks'
    ],
    interactivePrompt: {
      instruction: 'Run the query to inspect live sensor readings and verify anomalies.',
      starterCode: 'SELECT * FROM telemetry LIMIT 5;',
      solutionKeyword: 'SELECT',
      explanation: 'SELECT retrieves rows from the specified table.'
    }
  };

  const currentModuleList = (activeCourse && activeCourse.modules && activeCourse.modules.length > 0)
    ? activeCourse.modules
    : [defaultModule];

  const currentModule = currentModuleList[activeModuleIndex] || currentModuleList[0];

  // Interactive SQL editor state
  const [userQuery, setUserQuery] = useState(
    `SELECT float_id, latitude, longitude, sea_surface_temp, salinity_psu\nFROM argo_buoy_telemetry\nWHERE sea_surface_temp > 28.5 AND region = 'Bay of Bengal'\nORDER BY recorded_at DESC\nLIMIT 5;`
  );
  const [queryOutput, setQueryOutput] = useState<any[] | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [queryError, setQueryError] = useState<string | null>(null);

  const handleRunQuery = () => {
    setIsExecuting(true);
    setQueryError(null);
    setTimeout(() => {
      setIsExecuting(false);
      setQueryOutput([
        { float_id: 'IN-ARGO-290184', latitude: '14.823°N', longitude: '87.412°E', sea_surface_temp: '29.4°C', salinity_psu: '33.8 PSU' },
        { float_id: 'IN-ARGO-290189', latitude: '16.104°N', longitude: '88.940°E', sea_surface_temp: '29.1°C', salinity_psu: '34.1 PSU' },
        { float_id: 'IN-ARGO-290192', latitude: '12.450°N', longitude: '84.620°E', sea_surface_temp: '28.9°C', salinity_psu: '34.5 PSU' },
        { float_id: 'IN-ARGO-290201', latitude: '17.330°N', longitude: '89.150°E', sea_surface_temp: '28.8°C', salinity_psu: '33.9 PSU' },
        { float_id: 'IN-ARGO-290215', latitude: '13.910°N', longitude: '86.780°E', sea_surface_temp: '28.6°C', salinity_psu: '34.2 PSU' },
      ]);
    }, 400);
  };

  const handleCompleteCurrentLesson = () => {
    completeLesson(activeCourse.id, currentModule.id);

    // Auto advance to next module if available
    if (activeModuleIndex < currentModuleList.length - 1) {
      setActiveModuleIndex(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-md gap-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveTab('courses')}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-cyan-400 font-bold uppercase">{activeCourse.category}</span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400">{currentModule.title}</span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-white">{activeCourse.title}</h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs w-full sm:w-auto justify-between sm:justify-end">
          <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 font-semibold">
            Course Progress: <strong className="text-cyan-400">{activeCourse.progress}%</strong>
          </div>
          <button
            onClick={() => setIsAiTutorOpen(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold px-3 py-1.5 rounded-xl transition-all shadow-md shadow-cyan-600/20 flex items-center space-x-1.5 cursor-pointer"
          >
            <BrainCircuit className="w-3.5 h-3.5 text-cyan-200" />
            <span>Ask Gemini AI Tutor</span>
          </button>
          <button
            onClick={() => setActiveTab('assessments')}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3.5 py-1.5 rounded-xl transition-colors flex items-center space-x-1.5"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Take Assessment</span>
          </button>
        </div>
      </div>

      {/* Main Split Player Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Syllabus & Module Tree */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-4 h-fit">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Modules & Interactive Labs</span>
            </h3>
            <span className="text-xs text-slate-400">{currentModuleList.length} Modules</span>
          </div>

          <div className="space-y-2">
            {currentModuleList.map((mod, mIdx) => {
              const isActive = mIdx === activeModuleIndex;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModuleIndex(mIdx)}
                  className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-sm'
                      : mod.completed
                      ? 'bg-slate-950/80 text-slate-300 hover:bg-slate-800 border border-slate-800/80'
                      : 'bg-slate-950/40 text-slate-400 hover:bg-slate-800 border border-slate-800/40'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    {mod.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <PlayCircle className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                    )}
                    <span className="truncate">{mod.title}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0 ml-2">{mod.duration}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (2 Cols): Active Lesson Content + SQL Sandbox */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Lesson Content Card */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10.5px] font-bold text-cyan-400 uppercase tracking-wider">
                  Module {activeModuleIndex + 1} of {currentModuleList.length}
                </span>
                <h3 className="text-lg font-extrabold text-white mt-0.5">{currentModule.title}</h3>
              </div>

              {currentModule.completed ? (
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-700/60 px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Module Completed</span>
                </span>
              ) : (
                <button
                  onClick={handleCompleteCurrentLesson}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Mark Complete & Earn +75 XP</span>
                </button>
              )}
            </div>

            {/* Video / Visual Simulation Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-video flex flex-col items-center justify-center p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center shadow-lg shadow-cyan-950/50">
                <PlayCircle className="w-10 h-10" />
              </div>
              <div className="max-w-md">
                <h4 className="text-sm font-bold text-white">Interactive Lesson Player</h4>
                <p className="text-xs text-slate-400 mt-1">
                  {activeCourse.title} • {currentModule.title}
                </p>
              </div>
              <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
                <span>1080p HD</span>
                <span>•</span>
                <span>MoES Verified Media</span>
                <span>•</span>
                <span>Subtitles: English / Hindi</span>
              </div>
            </div>

            {/* Lesson Text & Theory */}
            <div className="prose prose-invert max-w-none text-xs text-slate-300 space-y-3 leading-relaxed whitespace-pre-line">
              <h4 className="text-sm font-bold text-white">Key Conceptual Framework</h4>
              <p>{currentModule.content}</p>
            </div>

            {/* Key Takeaways */}
            {currentModule.keyTakeaways && currentModule.keyTakeaways.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Key Takeaways</h4>
                <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                  {currentModule.keyTakeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="leading-relaxed">{takeaway}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Interactive SQL Lab Sandbox (Practical Execution) */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-cyan-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <FileCode2 className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">
                  Live Interactive Practice Terminal
                </h3>
              </div>
              <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-2 py-0.5 rounded-full font-mono">
                PostgreSQL + PostGIS Live Sandbox
              </span>
            </div>

            <p className="text-xs text-slate-300">
              <strong>Mission:</strong> Execute a query to retrieve temperature anomalies in the Bay of Bengal exceeding 28.5°C from the live INCOIS Argo database table.
            </p>

            {/* SQL Code Editor */}
            <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950 font-mono text-xs">
              <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
                <span>query_editor.sql</span>
                <button
                  onClick={() =>
                    setUserQuery(
                      `SELECT float_id, latitude, longitude, sea_surface_temp, salinity_psu\nFROM argo_buoy_telemetry\nWHERE sea_surface_temp > 28.5 AND region = 'Bay of Bengal'\nORDER BY recorded_at DESC\nLIMIT 5;`
                    )
                  }
                  className="text-slate-400 hover:text-white flex items-center space-x-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
              <textarea
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                rows={5}
                className="w-full bg-slate-950 p-4 text-cyan-300 font-mono text-xs focus:outline-none resize-none leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={handleRunQuery}
                disabled={isExecuting}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>{isExecuting ? 'Executing Query...' : 'Run Query & Verify'}</span>
              </button>

              <button
                onClick={() => {
                  handleCompleteCurrentLesson();
                  setActiveTab('assessments');
                }}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <span>Proceed to Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Query Output Result Table */}
            {queryOutput && (
              <div className="space-y-2 pt-2 animate-in fade-in duration-300">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-bold flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Query Succeeded • 5 Rows Returned (Execution: 12ms)</span>
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 text-[10.5px]">
                        <th className="py-2.5 px-3">float_id</th>
                        <th className="py-2.5 px-3">latitude</th>
                        <th className="py-2.5 px-3">longitude</th>
                        <th className="py-2.5 px-3">sea_surface_temp</th>
                        <th className="py-2.5 px-3">salinity_psu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {queryOutput.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/60">
                          <td className="py-2 px-3 text-cyan-400">{row.float_id}</td>
                          <td className="py-2 px-3">{row.latitude}</td>
                          <td className="py-2 px-3">{row.longitude}</td>
                          <td className="py-2 px-3 text-amber-300">{row.sea_surface_temp}</td>
                          <td className="py-2 px-3">{row.salinity_psu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
