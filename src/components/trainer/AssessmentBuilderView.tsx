import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileCheck2,
  Plus,
  Trash2,
  Sparkles,
  Award,
  CheckCircle2,
  Layers,
  X,
  Calendar,
  Clock,
  Users,
  AlertTriangle,
  Bell,
  CheckCircle,
  HelpCircle,
  BarChart3,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';
import { Assessment, Question, TraineeParticipationRecord } from '../../types';

export const AssessmentBuilderView: React.FC = () => {
  const { assessments, courses, createQuestionnaire, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<'questionnaires' | 'participation'>('questionnaires');
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string>('assess_sql_01');

  // Modal: Create Complete Questionnaire
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCourseId, setNewCourseId] = useState(courses[0]?.id || 'course_sql_01');
  const [newCompetency, setNewCompetency] = useState('SQL & Geospatial Database Queries');
  const [newDuration, setNewDuration] = useState(20);
  const [newPassingScore, setNewPassingScore] = useState(75);
  const [newDeadline, setNewDeadline] = useState('Sep 25, 2026 • 23:59 IST');

  // Multi-Question Builder inside Questionnaire Creator
  const [builderQuestions, setBuilderQuestions] = useState<Question[]>([
    {
      id: 'bq1',
      text: 'Which spatial indexing mechanism delivers optimal bounding-box query performance for 10M+ rows of oceanographic coordinates in PostGIS?',
      type: 'mcq',
      options: ['B-Tree Index', 'GiST (Generalized Search Tree)', 'BRIN (Block Range Index)', 'Hash Index'],
      correctAnswer: 1,
      explanation: 'GiST indexing supports R-tree spatial operator hierarchies allowing rapid 2D/3D polygon and bounding-box overlap pruning.',
      competencyAffected: 'PostGIS Spatial Query Optimization',
      difficulty: 'Intermediate'
    }
  ]);

  // Temporary question draft in builder
  const [currQText, setCurrQText] = useState('');
  const [currQOpt0, setCurrQOpt0] = useState('');
  const [currQOpt1, setCurrQOpt1] = useState('');
  const [currQOpt2, setCurrQOpt2] = useState('');
  const [currQOpt3, setCurrQOpt3] = useState('');
  const [currQCorrect, setCurrQCorrect] = useState(0);
  const [currQExpl, setCurrQExpl] = useState('');

  // Search in participation
  const [participationSearch, setParticipationSearch] = useState('');

  const assessmentList: Assessment[] = Array.isArray(assessments)
    ? assessments
    : (assessments ? Object.values(assessments) : []);

  const activeAssessment = assessmentList.find(a => a.id === selectedAssessmentId) || assessmentList[0];

  const handleAddQuestionToDraft = () => {
    if (!currQText.trim() || !currQOpt0.trim() || !currQOpt1.trim()) {
      addToast('warning', 'Missing Fields', 'Please supply question prompt and at least 2 options.');
      return;
    }

    const newQ: Question = {
      id: 'bq_' + Date.now(),
      text: currQText,
      type: 'mcq',
      options: [currQOpt0, currQOpt1, currQOpt2 || 'None of the above', currQOpt3 || 'All of the above'],
      correctAnswer: currQCorrect,
      explanation: currQExpl || 'Validated according to standard meteorological principles.',
      competencyAffected: newCompetency,
      difficulty: 'Intermediate'
    };

    setBuilderQuestions(prev => [...prev, newQ]);
    setCurrQText('');
    setCurrQOpt0('');
    setCurrQOpt1('');
    setCurrQOpt2('');
    setCurrQOpt3('');
    setCurrQExpl('');
    addToast('info', 'Question Appended', `Question #${builderQuestions.length + 1} added to draft.`);
  };

  const handleSaveQuestionnaire = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    createQuestionnaire({
      title: newTitle,
      courseId: newCourseId,
      competency: newCompetency,
      durationMinutes: Number(newDuration),
      passingScore: Number(newPassingScore),
      deadline: newDeadline,
      questions: builderQuestions
    });

    setShowCreateModal(false);
    setNewTitle('');
    setBuilderQuestions([]);
  };

  const handleSendReminder = (traineeName: string) => {
    addToast('info', 'Reminder Dispatched', `Automated compliance dispatch sent to ${traineeName}.`);
  };

  const handleSendBulkReminder = () => {
    addToast('success', 'Batch Reminders Sent', 'Automated alerts sent to all pending and overdue candidates.');
  };

  const participationRoster = activeAssessment?.participatingTrainees || [];
  const qRoster = (participationSearch || '').toLowerCase().trim();
  const filteredRoster = participationRoster.filter(r =>
    !qRoster ||
    (r.traineeName || '').toLowerCase().includes(qRoster) ||
    (r.department || '').toLowerCase().includes(qRoster) ||
    (r.status || '').toLowerCase().includes(qRoster)
  );

  const completedCount = participationRoster.filter(r => r.status === 'Completed').length;
  const overdueCount = participationRoster.filter(r => r.status === 'Overdue').length;
  const inProgressCount = participationRoster.filter(r => r.status === 'In Progress').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-blue-950 text-cyan-400 border border-blue-800/60">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Assessment Builder & Participation Monitor
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Construct timed competency benchmarks, enforce submission deadlines, and track candidate participation rates in real-time.
            </p>
          </div>

          <button
            id="trainer-create-assessment-btn"
            onClick={() => setShowCreateModal(true)}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Author Questionnaire</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('questionnaires')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'questionnaires'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Questionnaires & Banks ({assessmentList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('participation')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'participation'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Trainee Participation & Deadlines</span>
          </button>
        </div>
      </div>

      {activeTab === 'questionnaires' ? (
        <div className="space-y-6">
          {assessmentList.map((a: Assessment) => {
            const aQuestions = a.questions || [];
            return (
              <div key={a.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2.5 py-0.5 rounded border border-blue-800/60">
                        {a.status || 'Active'}
                      </span>
                      {a.deadline && (
                        <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/50 px-2 py-0.5 rounded flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Deadline: {a.deadline}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-extrabold text-white mt-1.5">{a.title}</h3>
                    <p className="text-xs text-slate-400">
                      Target: {a.competency} • Duration: {a.durationMinutes} Mins • Passing Threshold: {a.passingScore}%
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        setSelectedAssessmentId(a.id);
                        setActiveTab('participation');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-cyan-300 border border-blue-800/60 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>View Candidates ({a.participatingTrainees?.length || a.totalEnrolled || 0})</span>
                    </button>
                  </div>
                </div>

                {/* Questions Preview List */}
                <div className="space-y-2.5">
                  {aQuestions.map((q, idx) => (
                    <div
                      key={q.id || idx}
                      className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start space-x-2">
                          <span className="font-bold text-cyan-400 shrink-0">Q{idx + 1}.</span>
                          <span className="font-semibold text-white leading-relaxed">{q.text}</span>
                        </div>
                        <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800 shrink-0">
                          {q.difficulty || 'Intermediate'}
                        </span>
                      </div>

                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 pl-5">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`p-2 rounded-lg border text-[11px] flex items-center space-x-2 ${
                                oIdx === q.correctAnswer
                                  ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300 font-semibold'
                                  : 'bg-slate-900/60 border-slate-800 text-slate-400'
                              }`}
                            >
                              <span className="font-mono text-[10px] text-slate-500 font-bold">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              <span>{opt}</span>
                              {oIdx === q.correctAnswer && (
                                <CheckCircle className="w-3 h-3 text-emerald-400 ml-auto shrink-0" />
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {q.explanation && (
                        <p className="text-[10.5px] text-cyan-300/80 bg-slate-900 p-2 rounded-lg border border-slate-800/80 pl-4">
                          <strong>Scientific Rationale:</strong> {q.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Trainee Participation View */
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-cyan-400">Monitoring Questionnaire</span>
                <h3 className="text-base font-extrabold text-white mt-0.5">{activeAssessment?.title}</h3>
                <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                  <span>Enrolled: <strong>{participationRoster.length} Candidates</strong></span>
                  <span>•</span>
                  <span>Deadline: <strong className="text-amber-400">{activeAssessment?.deadline || 'Flexible'}</strong></span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={selectedAssessmentId}
                  onChange={e => setSelectedAssessmentId(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  {assessmentList.map(a => (
                    <option key={a.id} value={a.id}>{a.title}</option>
                  ))}
                </select>

                <button
                  onClick={handleSendBulkReminder}
                  className="px-3.5 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-amber-400" />
                  <span>Send Overdue Reminders</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Completed Submissions</span>
                <div className="text-lg font-extrabold text-emerald-400 mt-1">{completedCount} / {participationRoster.length}</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">In Progress</span>
                <div className="text-lg font-extrabold text-cyan-400 mt-1">{inProgressCount}</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Overdue Trainees</span>
                <div className="text-lg font-extrabold text-rose-400 mt-1">{overdueCount}</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Average Score</span>
                <div className="text-lg font-extrabold text-amber-400 mt-1">90.0%</div>
              </div>
            </div>

            {/* Filter Search */}
            <div className="flex items-center space-x-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter candidate name or department..."
                  value={participationSearch}
                  onChange={e => setParticipationSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Participation Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                    <th className="py-3 px-3">Trainee</th>
                    <th className="py-3 px-3">Affiliation / Lab</th>
                    <th className="py-3 px-3 text-center">Status</th>
                    <th className="py-3 px-3 text-center">Score</th>
                    <th className="py-3 px-3">Submission Date</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredRoster.map(trainee => (
                    <tr key={trainee.traineeId} className="hover:bg-slate-800/40">
                      <td className="py-3 px-3">
                        <div className="flex items-center space-x-2.5">
                          <img
                            src={trainee.avatar}
                            alt={trainee.traineeName}
                            className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-700"
                          />
                          <span className="font-bold text-white">{trainee.traineeName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-300">{trainee.department}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          trainee.status === 'Completed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                          trainee.status === 'Overdue' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                          trainee.status === 'In Progress' ? 'bg-blue-950 text-cyan-300 border border-blue-800' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {trainee.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-white">
                        {trainee.score ? `${trainee.score}%` : '—'}
                      </td>
                      <td className="py-3 px-3 text-slate-400">
                        {trainee.submittedAt || 'Pending Submission'}
                      </td>
                      <td className="py-3 px-3 text-right">
                        {trainee.status === 'Overdue' || trainee.status === 'In Progress' ? (
                          <button
                            onClick={() => handleSendReminder(trainee.traineeName)}
                            className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-[10.5px] font-semibold transition cursor-pointer"
                          >
                            Send Alert
                          </button>
                        ) : (
                          <span className="text-[10.5px] text-emerald-400 font-medium">Passed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Author Questionnaire */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <FileCheck2 className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Author Diagnostic Questionnaire</h3>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestionnaire} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="col-span-full">
                  <label className="block text-slate-300 font-semibold mb-1">Questionnaire Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dual-Pol Doppler Radar Velocity De-Aliasing Benchmark"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Associated Course</label>
                  <select
                    value={newCourseId}
                    onChange={e => setNewCourseId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Competency</label>
                  <input
                    type="text"
                    required
                    value={newCompetency}
                    onChange={e => setNewCompetency(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time Limit (Minutes)</label>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={newDuration}
                    onChange={e => setNewDuration(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Passing Threshold (%)</label>
                  <input
                    type="number"
                    min={50}
                    max={100}
                    value={newPassingScore}
                    onChange={e => setNewPassingScore(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-slate-300 font-semibold mb-1">Deadline Date & Time</label>
                  <input
                    type="text"
                    placeholder="e.g. Sep 25, 2026 • 23:59 IST"
                    value={newDeadline}
                    onChange={e => setNewDeadline(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Draft Questions List */}
              <div className="pt-3 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Question Bank in this Assessment ({builderQuestions.length} Questions)
                  </h4>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {builderQuestions.map((q, idx) => (
                    <div key={q.id} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-start justify-between text-[11px]">
                      <div>
                        <span className="font-bold text-cyan-400 mr-2">Q{idx + 1}.</span>
                        <span className="text-white">{q.text}</span>
                        <div className="text-slate-400 text-[10px] mt-0.5">
                          Correct: {q.options[q.correctAnswer]}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBuilderQuestions(prev => prev.filter(item => item.id !== q.id))}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Sub-form: Add Question to draft */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-dashed border-slate-800 space-y-3">
                  <span className="text-[11px] font-bold text-slate-300 block">Add Question to Draft</span>
                  <input
                    type="text"
                    placeholder="Scenario or Technical question prompt..."
                    value={currQText}
                    onChange={e => setCurrQText(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Option A</label>
                      <input
                        type="text"
                        value={currQOpt0}
                        onChange={e => setCurrQOpt0(e.target.value)}
                        placeholder="Choice A"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Option B</label>
                      <input
                        type="text"
                        value={currQOpt1}
                        onChange={e => setCurrQOpt1(e.target.value)}
                        placeholder="Choice B"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Option C</label>
                      <input
                        type="text"
                        value={currQOpt2}
                        onChange={e => setCurrQOpt2(e.target.value)}
                        placeholder="Choice C"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Option D</label>
                      <input
                        type="text"
                        value={currQOpt3}
                        onChange={e => setCurrQOpt3(e.target.value)}
                        placeholder="Choice D"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Correct Option</label>
                      <select
                        value={currQCorrect}
                        onChange={e => setCurrQCorrect(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      >
                        <option value={0}>Option A</option>
                        <option value={1}>Option B</option>
                        <option value={2}>Option C</option>
                        <option value={3}>Option D</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold">Scientific Rationale</label>
                      <input
                        type="text"
                        placeholder="Why is this answer correct?"
                        value={currQExpl}
                        onChange={e => setCurrQExpl(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddQuestionToDraft}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-bold transition flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Append Question</span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Publish & Activate Questionnaire</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
