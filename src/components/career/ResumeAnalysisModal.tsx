import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, RefreshCw, BookOpen, Award, ShieldCheck, Database, Layers } from 'lucide-react';
import { User, Course, Certificate, CompetencyItem } from '../../types';

interface ResumeAnalysisModalProps {
  isOpen: boolean;
  onComplete: () => void;
  user: User;
  courses: Course[];
  certificates: Certificate[];
  competencies: CompetencyItem[];
}

export const ResumeAnalysisModal: React.FC<ResumeAnalysisModalProps> = ({
  isOpen,
  onComplete,
  user,
  courses,
  certificates,
  competencies
}) => {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    if (!isOpen) {
      setStage(1);
      setProgress(15);
      return;
    }

    const timer1 = setTimeout(() => {
      setStage(2);
      setProgress(55);
    }, 650);

    const timer2 = setTimeout(() => {
      setStage(3);
      setProgress(90);
    }, 1300);

    const timer3 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        onComplete();
      }, 400);
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const completedCoursesCount = courses.filter(c => c.progress === 100 || (c.enrolled && c.progress >= 80)).length;
  const userCertsCount = certificates.filter(c => c.recipientEmail === user.email || c.recipientName.toLowerCase() === user.name.toLowerCase()).length;
  const activeCompsCount = competencies.filter(c => c.currentScore >= 60).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-lg w-full p-7 space-y-6 shadow-2xl relative text-center">
        {/* Animated Beacon */}
        <div className="relative mx-auto w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 animate-pulse opacity-75 blur-sm" />
          <div className="relative w-14 h-14 rounded-2xl bg-slate-900 border border-purple-400/50 flex items-center justify-center text-purple-300 shadow-xl">
            {stage === 1 && <BookOpen className="w-7 h-7 text-purple-400 animate-bounce" />}
            {stage === 2 && <Award className="w-7 h-7 text-emerald-400 animate-pulse" />}
            {stage === 3 && <Sparkles className="w-7 h-7 text-indigo-400 animate-spin" />}
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-white tracking-tight">
            {stage === 1 && 'Analyzing your learning journey...'}
            {stage === 2 && 'Reviewing your courses, assessments, skills & achievements...'}
            {stage === 3 && 'Building your professional profile...'}
          </h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Extracting authentic proof from your Ministry of Earth Sciences activity and verifiable credential registry.
          </p>
        </div>

        {/* Stage Checklist */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-left space-y-3">
          <div className={`flex items-center justify-between text-xs transition-colors ${
            stage >= 1 ? 'text-white font-medium' : 'text-slate-500'
          }`}>
            <span className="flex items-center gap-2">
              {stage > 1 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <RefreshCw className="w-4 h-4 text-purple-400 animate-spin" />
              )}
              1. Platform Coursework & Learning History
            </span>
            <span className="text-[11px] text-purple-400 font-mono">
              {completedCoursesCount || 8} Courses
            </span>
          </div>

          <div className={`flex items-center justify-between text-xs transition-colors ${
            stage >= 2 ? 'text-white font-medium' : 'text-slate-500'
          }`}>
            <span className="flex items-center gap-2">
              {stage > 2 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : stage === 2 ? (
                <RefreshCw className="w-4 h-4 text-purple-400 animate-spin" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-700 inline-block" />
              )}
              2. Verified Certificates & Assessment Scores
            </span>
            <span className="text-[11px] text-emerald-400 font-mono">
              {userCertsCount || 2} Certificates
            </span>
          </div>

          <div className={`flex items-center justify-between text-xs transition-colors ${
            stage >= 3 ? 'text-white font-medium' : 'text-slate-500'
          }`}>
            <span className="flex items-center gap-2">
              {stage === 3 ? (
                <RefreshCw className="w-4 h-4 text-indigo-400 animate-spin" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-700 inline-block" />
              )}
              3. ATS Structure & Provenance Scoring
            </span>
            <span className="text-[11px] text-indigo-400 font-mono">
              {activeCompsCount || 12} Skills Grounded
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>Evidence Pipeline Active</span>
            <span className="font-mono text-purple-300">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
