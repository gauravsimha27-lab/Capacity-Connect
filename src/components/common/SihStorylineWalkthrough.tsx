import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Play,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  Compass,
  ArrowRight,
  Award,
  Layers,
  RotateCcw
} from 'lucide-react';

interface StoryStep {
  stepNumber: number;
  title: string;
  narration: string;
  targetRole: 'admin' | 'trainee' | 'trainer' | 'public';
  targetTab: string;
  badge: string;
}

const SIH_STEPS: StoryStep[] = [
  {
    stepNumber: 1,
    title: 'Admin Opens Capacity Connect',
    narration: 'Executive Admin opens the MoES AI Organizational Skill, Competency & Knowledge Intelligence Platform.',
    targetRole: 'admin',
    targetTab: 'dashboard',
    badge: 'Executive Governance',
  },
  {
    stepNumber: 2,
    title: 'Admin Checks Organizational Skill Heatmap',
    narration: 'Admin inspects cross-institute competencies across IMD, INCOIS, IITM, NCMRWF, NCAOR, and NIOT.',
    targetRole: 'admin',
    targetTab: 'admin-heatmap',
    badge: 'Workforce Analytics',
  },
  {
    stepNumber: 3,
    title: 'Notices Critical Gap in Cyclone Forecasting',
    narration: 'The system highlights a critical competency shortfall in Tropical Cyclone Rapid Intensification & Radar Inversion.',
    targetRole: 'admin',
    targetTab: 'admin-heatmap',
    badge: 'Critical Gap Alert',
  },
  {
    stepNumber: 4,
    title: 'Admin Opens Mission Readiness',
    narration: 'Navigating to the Mission Readiness Dashboard to measure real capability against national operational mandates.',
    targetRole: 'admin',
    targetTab: 'admin-readiness',
    badge: 'Mission Intelligence',
  },
  {
    stepNumber: 5,
    title: 'Selects "Cyclone Forecasting" Mission',
    narration: 'Selecting the Bay of Bengal Tropical Cyclone Early Warning operational requirement (MOES-MSN-2026-CYC).',
    targetRole: 'admin',
    targetTab: 'admin-readiness',
    badge: 'Requirement Drill-Down',
  },
  {
    stepNumber: 6,
    title: 'System Calculates Organizational Readiness',
    narration: 'Real-time calculation establishes organizational readiness at 78% (requires training uplift to reach 90%+ threshold).',
    targetRole: 'admin',
    targetTab: 'admin-readiness',
    badge: 'Algorithmic Index',
  },
  {
    stepNumber: 7,
    title: 'Identifies Qualified vs Needs Training Personnel',
    narration: 'Identifies 68 verified qualified personnel, 24 needing training, and 11 requiring prerequisite foundational academy.',
    targetRole: 'admin',
    targetTab: 'admin-readiness',
    badge: 'Workforce Segmentation',
  },
  {
    stepNumber: 8,
    title: 'AI Recommends Best Trainers (Smart Matching)',
    narration: 'Smart Trainer Matcher benchmarks Dr. Rajesh Menon with a 96% Match score based on 8.5 years IMD lead storm experience.',
    targetRole: 'admin',
    targetTab: 'admin-trainer-match',
    badge: 'AI Trainer Matcher',
  },
  {
    stepNumber: 9,
    title: 'Employees Receive Personalized Learning Paths',
    narration: 'Switching to Trainee Ananya Sharma. Her AI Personalized Learning Path is dynamically generated to close the 38% radar gap.',
    targetRole: 'trainee',
    targetTab: 'roadmap',
    badge: 'Personalized Pathway',
  },
  {
    stepNumber: 10,
    title: 'Employees Take Adaptive Assessment',
    narration: 'Trainee takes diagnostic adaptive assessment; system analyzes performance topic-by-topic to isolate weak topics.',
    targetRole: 'trainee',
    targetTab: 'assessments',
    badge: 'Adaptive Diagnostic',
  },
  {
    stepNumber: 11,
    title: 'Competency Passport Updates Automatically',
    narration: 'Ananya Sharma’s digital Competency Passport updates with newly verified operational skills and issued MoES credentials.',
    targetRole: 'trainee',
    targetTab: 'passport',
    badge: 'Digital Passport',
  },
  {
    stepNumber: 12,
    title: 'Admin Sees Improved Mission Readiness (Surged to 92%)',
    narration: 'Executive Mission Readiness re-calculates to 92% (Deployment Ready). The organization is now prepared for cyclone season!',
    targetRole: 'admin',
    targetTab: 'admin-readiness',
    badge: 'Mission Success',
  },
];

export const SihStorylineWalkthrough: React.FC = () => {
  const { setRole, setActiveTab, addToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const step = SIH_STEPS[currentStepIndex];

  const handleGoToStep = (index: number) => {
    const s = SIH_STEPS[index];
    setCurrentStepIndex(index);
    setRole(s.targetRole);
    setActiveTab(s.targetTab);
  };

  const handleNext = () => {
    if (currentStepIndex < SIH_STEPS.length - 1) {
      handleGoToStep(currentStepIndex + 1);
    } else {
      addToast(
        'success',
        'Demonstration Complete!',
        'You have completed the entire SIH 2026 Capacity Connect Storyline.'
      );
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      handleGoToStep(currentStepIndex - 1);
    }
  };

  const handleReset = () => {
    handleGoToStep(0);
  };

  return (
    <>
      {/* Top Banner Trigger when collapsed */}
      {!isOpen && (
        <div className="bg-[#dfe0e4] border-b border-slate-300 px-4 py-1.5 text-xs text-slate-700 shadow-sm flex items-center justify-between z-30 relative transition-colors">
          <div className="flex items-center space-x-2.5">
            <span className="bg-[#3875ff] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              SIH 2026 Presentation Mode
            </span>
            <span className="hidden sm:inline text-slate-600 font-medium text-[11.5px]">
              Demonstrate the 12-step organizational intelligence lifecycle (From Skill Gap to Mission Readiness)
            </span>
          </div>

          <button
            onClick={() => {
              setIsOpen(true);
              handleGoToStep(currentStepIndex);
            }}
            className="px-3.5 py-1 bg-[#0633ee] hover:bg-[#0529be] text-white font-semibold text-xs rounded-full transition-all flex items-center space-x-1.5 shadow-sm cursor-pointer transform hover:-translate-y-0.5"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Launch Interactive Storyline</span>
          </button>
        </div>
      )}

      {/* Persistent Walkthrough Controller Dock */}
      {isOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-3 shadow-xl animate-in slide-in-from-top-3 duration-200 transition-colors">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            {/* Step Counter & Narration */}
            <div className="flex items-start sm:items-center space-x-3 flex-1 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                {step.stepNumber}
              </div>

              <div className="space-y-0.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.2 rounded-md uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold">
                    {step.badge}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    Step {step.stepNumber} of 12: {step.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    (Viewing as: <strong className="text-slate-900 dark:text-white uppercase">{step.targetRole}</strong>)
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1 sm:line-clamp-none">
                  {step.narration}
                </p>
              </div>
            </div>

            {/* Stepper Navigation Buttons */}
            <div className="flex items-center space-x-2 shrink-0 w-full md:w-auto justify-end">
              <button
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <button
                onClick={handleNext}
                className="px-4 py-1.5 rounded-lg bg-slate-950 hover:bg-black text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 font-bold text-xs transition-all flex items-center space-x-1.5 shadow-sm cursor-pointer"
              >
                <span>{currentStepIndex === SIH_STEPS.length - 1 ? 'Finish Tour' : 'Next Step'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleReset}
                title="Restart from Step 1"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close Walkthrough"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mini progress ticks */}
          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-1.5 mt-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            {SIH_STEPS.map((s, idx) => (
              <div
                key={idx}
                onClick={() => handleGoToStep(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentStepIndex
                    ? 'bg-slate-950 dark:bg-white shadow-sm'
                    : idx < currentStepIndex
                    ? 'bg-slate-400 dark:bg-slate-600'
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
                title={`Step ${idx + 1}: ${s.title}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};
