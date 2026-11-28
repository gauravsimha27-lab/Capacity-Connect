import React from 'react';
import { useApp } from '../../context/AppContext';
import { CapacityConnectLogo } from '../common/CapacityConnectLogo';
import {
  LayoutDashboard,
  Target,
  Award,
  Route,
  BookOpen,
  PlayCircle,
  FileCheck2,
  FolderGit2,
  Bot,
  Library,
  Trophy,
  FileText,
  User,
  Users,
  Grid3X3,
  Network,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Download,
  Clock,
  Settings,
  Sparkles,
  Compass,
  AlertOctagon,
  Layers,
  Briefcase,
  FileSpreadsheet,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { role, activeTab, setActiveTab, currentUser, skillGaps } = useApp();

  const criticalGaps = skillGaps.filter(s => s.priority === 'Critical').length;

  const traineeLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'internships', label: 'Internships & Opportunities', icon: Briefcase, badge: '5 MoES', badgeColor: 'bg-emerald-500' },
    { id: 'resume', label: 'AI Resume Studio', icon: FileSpreadsheet, badge: 'Evidence', badgeColor: 'bg-purple-500' },
    { id: 'ai-multimodal-studio', label: 'Gemini AI Multimodal Studio', icon: Sparkles, badge: 'New AI', badgeColor: 'bg-gradient-to-r from-cyan-500 to-indigo-500' },
    { id: 'passport', label: 'Competency Passport', icon: ShieldCheck, badge: 'Verified', badgeColor: 'bg-emerald-500' },
    { id: 'skill-gap', label: 'AI Skill Gap Analyzer', icon: Target, badge: criticalGaps > 0 ? `${criticalGaps} Gaps` : undefined, badgeColor: 'bg-rose-500' },
    { id: 'competencies', label: 'My Competencies', icon: Award },
    { id: 'roadmap', label: 'Personalized Roadmap', icon: Route, badge: 'AI Path', badgeColor: 'bg-cyan-500' },
    { id: 'courses', label: 'Course Library', icon: BookOpen },
    { id: 'player', label: 'Active Course Player', icon: PlayCircle },
    { id: 'assessments', label: 'Assessments', icon: FileCheck2 },
    { id: 'projects', label: 'Project-Based Learning', icon: FolderGit2, badge: 'Evidence', badgeColor: 'bg-indigo-500' },
    { id: 'ai-mentor', label: 'Capacity AI Mentor', icon: Bot, badge: 'Smart', badgeColor: 'bg-emerald-500' },
    { id: 'knowledge', label: 'MoES Knowledge Hub', icon: Library },
    { id: 'achievements', label: 'Achievements & XP', icon: Trophy },
    { id: 'certificates', label: 'Certificates', icon: FileText },
    { id: 'profile', label: 'Profile & Settings', icon: User },
  ];

  const trainerLinks = [
    { id: 'dashboard', label: 'Trainer Dashboard', icon: LayoutDashboard },
    { id: 'internships', label: 'Internship Pipelines', icon: Briefcase, badge: 'MoES', badgeColor: 'bg-emerald-500' },
    { id: 'resume', label: 'AI Resume Studio', icon: FileSpreadsheet, badge: 'Evidence', badgeColor: 'bg-purple-500' },
    { id: 'ai-multimodal-studio', label: 'Gemini AI Multimodal Studio', icon: Sparkles, badge: 'New AI', badgeColor: 'bg-gradient-to-r from-cyan-500 to-indigo-500' },
    { id: 'admin-trainer-match', label: 'Smart Trainer Matcher', icon: Sparkles, badge: 'AI Match', badgeColor: 'bg-cyan-500' },
    { id: 'passport', label: 'Competency Passport', icon: ShieldCheck },
    { id: 'trainer-courses', label: 'Course & Lesson Manager', icon: BookOpen },
    { id: 'trainer-assessments', label: 'Assessment Builder', icon: FileCheck2 },
    { id: 'trainer-projects', label: 'Project Evaluation Hub', icon: FolderGit2, badge: '1 Pending', badgeColor: 'bg-amber-500' },
    { id: 'trainer-learners', label: 'Learner Competencies', icon: Users },
    { id: 'knowledge', label: 'Knowledge Hub Documents', icon: Library },
    { id: 'trainer-analytics', label: 'Pedagogy Analytics', icon: BarChart3 },
  ];

  const adminLinks = [
    { id: 'dashboard', label: 'Organization Overview', icon: LayoutDashboard },
    { id: 'internships', label: 'Institutional Opportunities', icon: Briefcase, badge: '5 Open', badgeColor: 'bg-emerald-500' },
    { id: 'resume', label: 'AI Resume Studio', icon: FileSpreadsheet, badge: 'Evidence', badgeColor: 'bg-purple-500' },
    { id: 'ai-multimodal-studio', label: 'Gemini AI Multimodal Studio', icon: Sparkles, badge: 'New AI', badgeColor: 'bg-gradient-to-r from-cyan-500 to-indigo-500' },
    { id: 'admin-readiness', label: 'Mission Readiness', icon: Compass, badge: '78% Ready', badgeColor: 'bg-rose-500' },
    { id: 'admin-graph', label: 'AI Organizational Skill Graph', icon: Network, badge: 'Graph', badgeColor: 'bg-cyan-500' },
    { id: 'admin-trainer-match', label: 'Smart Trainer Matching', icon: Sparkles, badge: 'Top Match', badgeColor: 'bg-purple-500' },
    { id: 'admin-role-matrix', label: 'Role Skill Matrix', icon: Layers, badge: 'Framework', badgeColor: 'bg-blue-500' },
    { id: 'admin-critical-risk', label: 'Critical Expertise Risk', icon: AlertOctagon, badge: 'Succession', badgeColor: 'bg-rose-600' },
    { id: 'passport', label: 'Competency Passport (All)', icon: ShieldCheck },
    { id: 'admin-heatmap', label: 'Organizational Skill Heatmap', icon: Grid3X3, badge: 'Heatmap', badgeColor: 'bg-rose-500' },
    { id: 'admin-digital-twin', label: 'Competency Digital Twin', icon: Network, badge: 'Twin', badgeColor: 'bg-cyan-500' },
    { id: 'admin-future-skills', label: 'Future Skills Forecast', icon: TrendingUp, badge: '2026-30', badgeColor: 'bg-purple-500' },
    { id: 'admin-impact', label: 'Training Impact Analytics', icon: BarChart3, badge: '+33% ROI', badgeColor: 'bg-emerald-500' },
    { id: 'admin-users', label: 'User Directory & Roles', icon: Users },
    { id: 'admin-courses', label: 'Course Governance', icon: BookOpen },
    { id: 'admin-reports', label: 'Download Reports', icon: Download },
    { id: 'admin-logs', label: 'Audit Trail & Compliance', icon: Clock },
    { id: 'admin-settings', label: 'System Settings', icon: Settings },
  ];

  const currentLinks = role === 'admin' ? adminLinks : role === 'trainer' ? trainerLinks : traineeLinks;

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar container - fixed 240px enterprise width */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 z-40 lg:z-30 h-full lg:h-[calc(100vh-4rem)] w-[240px] shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 ease-in-out shadow-lg lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header with Logo & MoES Subtitle */}
        <div className="px-3.5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50/50 dark:bg-slate-900/50">
          <div
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center space-x-2 cursor-pointer group min-w-0"
          >
            <CapacityConnectLogo size="sm" variant="full" />
            <span className="bg-purple-100 dark:bg-purple-950 text-[9px] font-bold px-1 py-0.2 rounded text-[#7c3aed] dark:text-purple-300 border border-purple-200 dark:border-purple-800 uppercase tracking-wider shrink-0 self-start mt-0.5">
              AI
            </span>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation items list */}
        <div className="px-2.5 py-3 overflow-y-auto flex-1 space-y-3.5">
          {/* User Profile Summary Card */}
          <div className="bg-slate-50 dark:bg-slate-850 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-2.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">{currentUser.designation}</p>
              <div className="flex items-center space-x-1 mt-0.5 text-[10px] text-[#0284c7] font-medium">
                <Sparkles className="w-3 h-3 text-[#0284c7]" />
                <span className="truncate">{role === 'trainee' ? `Score: ${currentUser.overallCompetency}%` : role.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Nav Section */}
          <div>
            <p className="px-2.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              {role === 'admin' ? 'ORGANIZATIONAL GOVERNANCE' : role === 'trainer' ? 'PEDAGOGY & EVALUATION' : 'LEARNING & COMPETENCY'}
            </p>
            <nav className="space-y-1">
              {currentLinks.map(link => {
                const Icon = link.icon;
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full flex items-center justify-between px-2.5 h-9 text-xs rounded-lg transition-colors group cursor-pointer ${
                      isActive
                        ? 'bg-[#E0F2FE] dark:bg-sky-950/50 text-[#0284C7] font-semibold border border-sky-200/80 dark:border-sky-800/60 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate">
                      <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-[#0284C7]' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'}`} />
                      <span className="truncate">{link.label}</span>
                    </div>
                    {link.badge && (
                      <span
                        className={`text-[9.5px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ml-1.5 ${
                          isActive
                            ? 'bg-[#0284C7] text-white'
                            : link.badgeColor ? `${link.badgeColor} text-white` : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {link.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Institutional Footer Box */}
        <div className="p-2.5 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 m-2 rounded-xl text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center justify-between mb-0.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-[10.5px]">MoES Capacity Platform</span>
            <span className="text-[10px] text-[#0284c7] font-mono font-medium">SIH26-26075</span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
            Advanced AI-powered scientific competency management platform.
          </p>
        </div>
      </aside>
    </>
  );
};
