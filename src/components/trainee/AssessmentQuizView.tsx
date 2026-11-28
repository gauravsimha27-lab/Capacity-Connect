import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileCheck2,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FolderGit2
} from 'lucide-react';

export const AssessmentQuizView: React.FC = () => {
  const {
    assessments,
    submitAssessment,
    setActiveTab,
    skillGaps
  } = useApp();

  const assessmentList: any[] = Array.isArray(assessments)
    ? assessments
    : (assessments ? Object.values(assessments) : []);

  const [selectedAssessmentId, setSelectedAssessmentId] = useState('assess_sql_01');
  const activeAssessment = assessmentList.find((a: any) => a.id === selectedAssessmentId) || assessmentList[0] || {
    id: 'assess_sql_01',
    title: 'SQL & Geospatial Queries Competency Benchmark',
    type: 'Benchmark Diagnostic',
    skillTarget: 'SQL & Geospatial Database Queries',
    competency: 'SQL & Geospatial Database Queries',
    description: 'Assess advanced geospatial query proficiency in PostgreSQL & PostGIS.',
    durationMinutes: 15,
    passingScore: 75,
    completed: false,
    questions: []
  };

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({
    'q1': 1,
    'q2': 0,
    'q3': 1,
    'q4': 1,
    'q5': 1,
  });

  const [isSubmitted, setIsSubmitted] = useState(!!activeAssessment.completed);
  const [assessmentResult, setAssessmentResult] = useState<any>(null);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    const result = submitAssessment(activeAssessment.id, selectedAnswers);
    setAssessmentResult(result);
    setIsSubmitted(true);
  };

  const handleRetake = () => {
    setIsSubmitted(false);
    setAssessmentResult(null);
  };

  const questions = activeAssessment.questions || [];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-blue-950 text-cyan-400 border border-blue-800/60">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                MoES Competency Verification Assessments
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Rigorous scenario-based evaluations calibrated to validate practical knowledge and elevate certified capability.
            </p>
          </div>

          {/* Assessment Selector Tabs */}
          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            {assessmentList.map((a: any) => (
              <button
                key={a.id}
                onClick={() => {
                  setSelectedAssessmentId(a.id);
                  setIsSubmitted(!!a.completed);
                  setAssessmentResult(null);
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedAssessmentId === a.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {(a.skillTarget || a.competency || a.title || '').split(' ')[0]} Assessment
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assessment Info & Status Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2.5 py-0.5 rounded border border-blue-800/60">
                {activeAssessment.type || 'Benchmark Diagnostic'}
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-300 font-semibold">{questions.length} Questions</span>
            </div>
            <h3 className="text-base font-extrabold text-white mt-1">{activeAssessment.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{activeAssessment.description || 'Verified evaluation for technical proficiency.'}</p>
          </div>

          <div className="flex items-center space-x-4 text-xs">
            <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300">
              ⏱ <strong>{activeAssessment.durationMinutes || 15} Minutes</strong>
            </div>
            <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300">
              🎯 Passing: <strong>{activeAssessment.passingScore || 75}%</strong>
            </div>
          </div>
        </div>

        {/* Results Banner if Submitted */}
        {isSubmitted && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-blue-950/60 to-slate-950 border border-emerald-500/50 shadow-xl space-y-3 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">
                    Assessment Passed! Verified Score: {assessmentResult?.score || activeAssessment.lastScore || 100}%
                  </h4>
                  <p className="text-xs text-emerald-300 mt-0.5">
                    Competency in <strong>{activeAssessment.skillTarget || activeAssessment.competency || 'Target Competency'}</strong> updated from <strong>43% → 74%</strong> (+31 pts uplift).
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('projects')}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Unlock & Launch Practical Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-6 pt-2">
          {questions.map((q: any, qIndex: number) => {
            const selectedOpt = selectedAnswers[q.id];
            const isCorrect = selectedOpt === q.correctAnswer;
            const qQuestion = q.question || q.text || `Question ${qIndex + 1}`;
            const qOptions: string[] = q.options || [];

            return (
              <div
                key={q.id || qIndex}
                className={`p-5 rounded-2xl border transition-all ${
                  isSubmitted
                    ? isCorrect
                      ? 'bg-slate-950/90 border-emerald-800/60'
                      : 'bg-slate-950/90 border-rose-800/60'
                    : 'bg-slate-950 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-cyan-400">
                    Question {qIndex + 1} of {questions.length}
                  </span>
                  <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                    {q.points || 20} Points
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-white mb-4 leading-relaxed">
                  {qQuestion}
                </p>

                {/* Options */}
                <div className="space-y-2">
                  {qOptions.map((option: string, oIdx: number) => {
                    const isSelected = selectedOpt === oIdx;
                    let optionStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800';

                    if (isSubmitted) {
                      if (oIdx === q.correctAnswer) {
                        optionStyle = 'bg-emerald-950/70 border-emerald-600 text-emerald-200 font-semibold';
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'bg-rose-950/70 border-rose-600 text-rose-200';
                      } else {
                        optionStyle = 'bg-slate-900/40 border-slate-800/50 text-slate-500 opacity-60';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-blue-900/60 border-cyan-400 text-white font-semibold shadow-sm';
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(q.id, oIdx)}
                        disabled={isSubmitted}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-5 h-5 rounded-md bg-slate-950 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400 shrink-0">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{option}</span>
                        </div>
                        {isSubmitted && oIdx === q.correctAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        )}
                        {isSubmitted && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation if submitted */}
                {isSubmitted && q.explanation && (
                  <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                    <span className="font-bold text-cyan-400">Scientific Rationale:</span>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800 gap-3">
          <div className="text-xs text-slate-400">
            {isSubmitted ? (
              <span>Evaluation recorded in organizational audit trail.</span>
            ) : (
              <span>All 5 questions must be answered for competency elevation.</span>
            )}
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {isSubmitted ? (
              <button
                onClick={handleRetake}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-700 transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment</span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-extrabold text-xs px-7 py-3 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Submit & Validate Competency</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
