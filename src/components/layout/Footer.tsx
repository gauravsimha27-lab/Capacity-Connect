import React from 'react';
import { Sparkles, Shield, Award, Network, Cpu, FileCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CapacityConnectLogo } from '../common/CapacityConnectLogo';

export const Footer: React.FC = () => {
  const { setRole, setActiveTab } = useApp();

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 text-xs py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Purpose */}
          <div className="space-y-3 md:col-span-2">
            <CapacityConnectLogo size="md" variant="full" />
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-md">
              AI-Powered Digital Capacity Building & Competency Management Platform engineered for the 
              <strong className="text-slate-900 dark:text-slate-200"> Ministry of Earth Sciences (MoES)</strong> under <strong className="text-slate-900 dark:text-slate-200">Smart India Hackathon 2026 (SIH 2026)</strong>.
            </p>
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-lg text-[11px] text-slate-700 dark:text-slate-300 shadow-2xs">
              <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Problem Statement: SIH26-26075 | Theme: Smart Education</span>
            </div>
          </div>

          {/* Core Innovation Vectors */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider mb-3">
              Core Innovations
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                <Cpu className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>AI Skill Gap Diagnostics</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                <FileCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Practical Evidence Validation</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                <Network className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Organizational Digital Twin</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Impact-Driven ROI Analytics</span>
              </li>
            </ul>
          </div>

          {/* Quick Persona Navigation */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider mb-3">
              Prototype Portals
            </h4>
            <div className="space-y-1.5">
              <button
                onClick={() => {
                  setRole('trainee');
                  setActiveTab('dashboard');
                }}
                className="block text-left text-xs hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                → Trainee Portal (Ananya Sharma)
              </button>
              <button
                onClick={() => {
                  setRole('trainer');
                  setActiveTab('dashboard');
                }}
                className="block text-left text-xs hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                → Trainer Evaluation Portal
              </button>
              <button
                onClick={() => {
                  setRole('admin');
                  setActiveTab('dashboard');
                }}
                className="block text-left text-xs hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                → Admin Org Heatmap & Twin
              </button>
              <button
                onClick={() => {
                  setRole('public');
                  setActiveTab('landing');
                }}
                className="block text-left text-xs hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                → Public Showcase & Landing
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <p>© 2026 CAPACITY CONNECT. Ministry of Earth Sciences (MoES) — SIH 2026 Smart Education Submission.</p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <span>Enterprise AI Architecture</span>
            <span>•</span>
            <span>Zero Data Hallucination Verified</span>
            <span>•</span>
            <span>WCAG 2.1 AA Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
