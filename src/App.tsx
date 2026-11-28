import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/layout/ToastContainer';
import { AuthModal } from './components/auth/AuthModal';

// Public Views
import { LandingPage } from './components/public/LandingPage';
import { LoginPage } from './components/public/LoginPage';

// Trainee Views
import { TraineeDashboard } from './components/trainee/TraineeDashboard';
import { SkillGapAnalyzer } from './components/trainee/SkillGapAnalyzer';
import { CompetencyFrameworkView } from './components/trainee/CompetencyFrameworkView';
import { PersonalizedRoadmapView } from './components/trainee/PersonalizedRoadmapView';
import { CourseLibraryView } from './components/trainee/CourseLibraryView';
import { CoursePlayerView } from './components/trainee/CoursePlayerView';
import { AssessmentQuizView } from './components/trainee/AssessmentQuizView';
import { ProjectSubmissionView } from './components/trainee/ProjectSubmissionView';
import { AiLearningMentorView } from './components/trainee/AiLearningMentorView';
import { AchievementsView } from './components/trainee/AchievementsView';
import { CertificatesView } from './components/trainee/CertificatesView';
import { ProfileView } from './components/trainee/ProfileView';

// Trainer Views
import { TrainerDashboard } from './components/trainer/TrainerDashboard';
import { CourseManagerView } from './components/trainer/CourseManagerView';
import { AssessmentBuilderView } from './components/trainer/AssessmentBuilderView';
import { ProjectEvaluationHub } from './components/trainer/ProjectEvaluationHub';
import { LearnerCompetencyTrackingView } from './components/trainer/LearnerCompetencyTrackingView';

// Admin Views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SkillHeatmapView } from './components/admin/SkillHeatmapView';
import { DigitalTwinView } from './components/admin/DigitalTwinView';
import { FutureSkillsForecastView } from './components/admin/FutureSkillsForecastView';
import { TrainingImpactAnalyticsView } from './components/admin/TrainingImpactAnalyticsView';

// Knowledge Hub
import { KnowledgeHubView } from './components/knowledge/KnowledgeHubView';

// MoES AI Organizational Intelligence & Competency Platform Views (SIH 2026)
import { CompetencyPassportView } from './components/trainee/CompetencyPassportView';
import { MissionReadinessView } from './components/admin/MissionReadinessView';
import { SkillGraphView } from './components/admin/SkillGraphView';
import { SmartTrainerMatchingView } from './components/admin/SmartTrainerMatchingView';
import { RoleSkillMatrixView } from './components/admin/RoleSkillMatrixView';
import { CriticalExpertiseRiskView } from './components/admin/CriticalExpertiseRiskView';
import { CapacityAiCopilot } from './components/common/CapacityAiCopilot';
import { AiMultimodalStudioView } from './components/ai-studio/AiMultimodalStudioView';
import { SessionTimeoutModal } from './components/common/SessionTimeoutModal';

// Career, Internship & Resume Intelligence Ecosystem (Phase 3 SIH 2026)
import { InternshipDiscoveryView } from './components/career/InternshipDiscoveryView';
import { ResumeStudioView } from './components/career/ResumeStudioView';
import { ExplainableMatchModal } from './components/career/ExplainableMatchModal';
import { LinkedInShareModal } from './components/career/LinkedInShareModal';

export default function App() {
  const {
    role,
    activeTab,
    theme,
    loginAs
  } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Render role-based internal screens
  const renderContent = () => {
    if (activeTab === 'ai-multimodal-studio') {
      return <AiMultimodalStudioView />;
    }

    // Direct global handlers for internships & resume studio across all views
    if (activeTab === 'internships' || activeTab === 'opportunities' || activeTab === 'internship') {
      return <InternshipDiscoveryView />;
    }

    if (activeTab === 'resume' || activeTab === 'resume-studio' || activeTab === 'ai-resume') {
      return <ResumeStudioView />;
    }

    if (role === 'public') {
      if (activeTab === 'login') {
        return <LoginPage />;
      }
      return <LandingPage />;
    }

    if (role === 'trainee') {
      switch (activeTab) {
        case 'dashboard':
          return <TraineeDashboard />;
        case 'internships':
        case 'opportunities':
        case 'internship':
          return <InternshipDiscoveryView />;
        case 'resume':
        case 'resume-studio':
        case 'ai-resume':
          return <ResumeStudioView />;
        case 'passport':
          return <CompetencyPassportView />;
        case 'skill-gap':
          return <SkillGapAnalyzer />;
        case 'competencies':
          return <CompetencyFrameworkView />;
        case 'roadmap':
          return <PersonalizedRoadmapView />;
        case 'courses':
          return <CourseLibraryView />;
        case 'player':
          return <CoursePlayerView />;
        case 'assessments':
          return <AssessmentQuizView />;
        case 'projects':
          return <ProjectSubmissionView />;
        case 'ai-mentor':
          return <AiLearningMentorView />;
        case 'knowledge':
          return <KnowledgeHubView />;
        case 'achievements':
          return <AchievementsView />;
        case 'certificates':
          return <CertificatesView />;
        case 'profile':
          return <ProfileView />;
        default:
          return <TraineeDashboard />;
      }
    }

    if (role === 'trainer') {
      switch (activeTab) {
        case 'dashboard':
          return <TrainerDashboard />;
        case 'internships':
        case 'opportunities':
        case 'internship':
          return <InternshipDiscoveryView />;
        case 'resume':
        case 'resume-studio':
        case 'ai-resume':
          return <ResumeStudioView />;
        case 'admin-trainer-match':
          return <SmartTrainerMatchingView />;
        case 'passport':
          return <CompetencyPassportView />;
        case 'trainer-courses':
          return <CourseManagerView />;
        case 'trainer-assessments':
          return <AssessmentBuilderView />;
        case 'trainer-projects':
          return <ProjectEvaluationHub />;
        case 'trainer-learners':
          return <LearnerCompetencyTrackingView />;
        case 'trainer-analytics':
          return <TrainingImpactAnalyticsView />;
        case 'knowledge':
          return <KnowledgeHubView />;
        case 'profile':
          return <ProfileView />;
        default:
          return <TrainerDashboard />;
      }
    }

    if (role === 'admin') {
      switch (activeTab) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'internships':
        case 'opportunities':
        case 'internship':
          return <InternshipDiscoveryView />;
        case 'resume':
        case 'resume-studio':
        case 'ai-resume':
          return <ResumeStudioView />;
        case 'admin-readiness':
          return <MissionReadinessView />;
        case 'admin-graph':
          return <SkillGraphView />;
        case 'admin-trainer-match':
          return <SmartTrainerMatchingView />;
        case 'admin-role-matrix':
          return <RoleSkillMatrixView />;
        case 'admin-critical-risk':
          return <CriticalExpertiseRiskView />;
        case 'passport':
          return <CompetencyPassportView />;
        case 'admin-heatmap':
          return <SkillHeatmapView />;
        case 'admin-digital-twin':
          return <DigitalTwinView />;
        case 'admin-future-skills':
          return <FutureSkillsForecastView />;
        case 'admin-impact':
        case 'admin-reports':
        case 'admin-logs':
          return <TrainingImpactAnalyticsView />;
        case 'admin-users':
          return <LearnerCompetencyTrackingView />;
        case 'admin-courses':
          return <CourseManagerView />;
        case 'admin-settings':
        case 'profile':
          return <ProfileView />;
        case 'knowledge':
          return <KnowledgeHubView />;
        default:
          return <AdminDashboard />;
      }
    }

    return <LandingPage />;
  };

  const isPublic = role === 'public';

  return (
    <div className={`min-h-screen font-sans flex flex-col selection:bg-cyan-500 selection:text-slate-950 transition-colors duration-200 ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Top Navigation */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Responsive Sidebar (for logged-in portals) */}
        {!isPublic && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Dynamic Main Workspace Content */}
        <main className={`flex-1 overflow-y-auto w-full ${!isPublic ? 'px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto' : ''}`}>
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Modern Sign In & Registration Modal */}
      <AuthModal />

      {/* Explainable Opportunity Match Breakdown Modal */}
      <ExplainableMatchModal />

      {/* Social / LinkedIn Milestone Sharing Modal */}
      <LinkedInShareModal />

      {/* Session Timeout Warning Modal (2-minute alert to ensure progress is saved) */}
      <SessionTimeoutModal />

      {/* AI Organizational Copilot (Capacity AI) */}
      <CapacityAiCopilot />

      {/* Global Notifications */}
      <ToastContainer />
    </div>
  );
}
