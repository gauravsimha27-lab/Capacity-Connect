import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';
import {
  Role,
  User,
  CompetencyItem,
  SkillGapItem,
  RoadmapStep,
  Course,
  Assessment,
  Project,
  KnowledgeDocument,
  Badge,
  Certificate,
  AuditLog,
  NotificationItem,
  FutureSkillForecast,
  HeatmapCell,
  TrainingImpactMetric,
  CourseMaterial,
  PendingUserApproval,
  QualificationItem,
  WorkExperienceItem,
  Opportunity,
  OpportunityMatch,
  ApplicationRecord,
  ParsedResume,
  ResumeVersion,
  CareerReadinessIndicator,
  SocialAchievementPost
} from '../types';
import {
  DEMO_USERS,
  INITIAL_COMPETENCIES,
  INITIAL_SKILL_GAPS,
  INITIAL_ROADMAP,
  INITIAL_COURSES,
  INITIAL_ASSESSMENTS,
  INITIAL_PROJECTS,
  INITIAL_KNOWLEDGE_DOCS,
  INITIAL_BADGES,
  INITIAL_CERTIFICATES,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_FUTURE_SKILLS,
  INITIAL_HEATMAP,
  INITIAL_IMPACT_METRICS,
  ORG_DIGITAL_TWIN_NODES,
  INITIAL_ORG_METRICS,
  INITIAL_TRAINEES,
  INITIAL_PENDING_APPROVALS,
  INITIAL_COURSE_MATERIALS,
  INITIAL_OPPORTUNITIES,
  INITIAL_PARSED_RESUME,
  INITIAL_RESUME_VERSIONS,
  INITIAL_APPLICATIONS,
  INITIAL_CAREER_READINESS,
  INITIAL_SOCIAL_POSTS
} from '../data/mockData';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  activeTab: string;
  setActiveTab: (tab: string, recordHistory?: boolean) => void;
  
  // Theme Management
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;

  // Navigation History / Back button
  canGoBack: boolean;
  goBack: () => void;
  navigationHistory: Array<{ role: Role; tab: string; courseId?: string | null; assessmentId?: string | null }>;

  // Face Scanner Biometrics
  isFaceScannerOpen: boolean;
  faceScannerTargetRole: Role;
  openFaceScanner: (targetRole?: Role) => void;
  closeFaceScanner: () => void;
  registerUserFace: (targetRole: Role, photoUrl: string) => void;
  registeredFaces: Record<string, { photoUrl: string; registeredAt: string; hash: string }>;

  // Auth Modal (Sign In / Register Here)
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'register';
  authModalRole: Role | null;
  openAuthModal: (mode?: 'signin' | 'register', role?: Role | null) => void;
  closeAuthModal: () => void;
  setAuthModalRole: (role: Role | null) => void;

  // Data Entities
  competencies: CompetencyItem[];
  skillGaps: SkillGapItem[];
  roadmap: RoadmapStep[];
  courses: Course[];
  assessments: any;
  projects: Project[];
  knowledgeDocs: KnowledgeDocument[];
  badges: Badge[];
  certificates: Certificate[];
  auditLogs: AuditLog[];
  notifications: NotificationItem[];
  futureSkills: FutureSkillForecast[];
  heatmapData: HeatmapCell[];
  impactMetrics: TrainingImpactMetric[];
  digitalTwin: typeof ORG_DIGITAL_TWIN_NODES;
  orgMetrics: {
    overallOrgScore: number;
    totalEmployees: number;
    activeLearners: number;
    criticalGapsCount: number;
    competencyUpliftAverage: number;
  };
  trainees: User[];

  // Selected sub-views / active items
  activeCourseId: string | null;
  setActiveCourseId: (id: string | null) => void;
  activeAssessmentId: string | null;
  setActiveAssessmentId: (id: string | null) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  selectedCertificate: Certificate | null;
  setSelectedCertificate: (cert: Certificate | null) => void;

  // Trainee Profile & Qualifications
  updateUserProfile: (updatedUser: Partial<User>) => void;
  addQualification: (qual: Omit<QualificationItem, 'id'>) => void;
  removeQualification: (id: string) => void;
  addWorkExperience: (exp: Omit<WorkExperienceItem, 'id'>) => void;
  removeWorkExperience: (id: string) => void;
  updateResearchInterests: (interests: string[]) => void;

  // Course Materials & Lectures
  courseMaterials: CourseMaterial[];
  uploadCourseMaterial: (material: Omit<CourseMaterial, 'id' | 'uploadedAt' | 'downloadCount'>) => void;
  deleteCourseMaterial: (id: string) => void;

  // Questionnaire & Assessment Suite
  createQuestionnaire: (assessment: Partial<Assessment>) => void;

  // User Management & Approval Workflow
  pendingApprovals: PendingUserApproval[];
  approveUser: (id: string) => void;
  rejectUser: (id: string) => void;
  registerNewUser: (applicant: Omit<PendingUserApproval, 'id' | 'appliedDate' | 'status'>) => void;

  // Actions & Demo Flow
  loginAs: (role: Role) => void;
  logout: () => void;
  runSkillAnalysis: (roleName?: string) => void;
  completeLesson: (courseId: string, moduleId: string, lessonId?: string) => void;
  submitAssessment: (assessmentId: string, answers: Record<string, number>) => { score: number; passed: boolean; competencyDelta: number };
  submitProject: (projectId: string, submission: any) => void;
  enrollCourse: (courseId: string) => void;
  verifyCertificateCode: (code: string) => Certificate | null;
  addKnowledgeDoc: (doc: Partial<KnowledgeDocument>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  exportCsvReport: (reportType: string) => void;
  resetDemoData: () => void;

  // Session Security & Timeout Management
  sessionRemainingSeconds: number;
  sessionDurationSeconds: number;
  isSessionWarningOpen: boolean;
  isSessionExpiredModalOpen: boolean;
  lastProgressSavedAt: string | null;
  saveProgress: () => void;
  extendSession: () => void;
  triggerSessionWarning: () => void;
  closeSessionWarning: () => void;
  closeSessionExpiredModal: () => void;

  // Career, Opportunity & Resume Intelligence Ecosystem
  opportunities: Opportunity[];
  applications: ApplicationRecord[];
  parsedResume: ParsedResume;
  resumeVersions: ResumeVersion[];
  careerReadiness: CareerReadinessIndicator;
  socialPosts: SocialAchievementPost[];
  applyToOpportunity: (opportunityId: string, resumeVersionId?: string) => Promise<boolean>;
  uploadAndParseResume: (text: string, fileName?: string) => Promise<boolean>;
  tailorResumeForOpportunity: (opportunity: Opportunity) => Promise<any>;
  createResumeVersion: (version: ResumeVersion) => void;
  generateSocialMilestonePost: (milestoneTitle: string, milestoneType: any, skills: string[]) => Promise<SocialAchievementPost>;
  matchOpportunity: (opp: Opportunity) => OpportunityMatch;
  selectedOpportunityForDetail: Opportunity | null;
  setSelectedOpportunityForDetail: (opp: Opportunity | null) => void;
  activeResumeTargetOpp: Opportunity | null;
  setActiveResumeTargetOpp: (opp: Opportunity | null) => void;
  isLinkedInShareModalOpen: boolean;
  openLinkedInShareModal: (post?: SocialAchievementPost) => void;
  closeLinkedInShareModal: () => void;
  activeSharePost: SocialAchievementPost | null;

  // Toasts
  toasts: Toast[];
  addToast: (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state: dark (default) or light
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('moes_cc_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  const setTheme = (newTheme: 'dark' | 'light') => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('moes_cc_theme', newTheme);
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
  }, [theme]);

  // Load from localStorage or defaults
  const [role, setRoleState] = useState<Role>(() => {
    const saved = localStorage.getItem('moes_cc_role');
    return (saved as Role) || 'public';
  });

  const [activeTab, setActiveTabState] = useState<string>(() => {
    return role === 'public' ? 'landing' : 'dashboard';
  });

  // Navigation History Stack for Back button
  const [navigationHistory, setNavigationHistory] = useState<Array<{
    role: Role;
    tab: string;
    courseId?: string | null;
    assessmentId?: string | null;
    projectId?: string | null;
  }>>([]);

  // Biometric Face Scanner State
  const [isFaceScannerOpen, setIsFaceScannerOpen] = useState(false);
  const [faceScannerTargetRole, setFaceScannerTargetRole] = useState<Role>('trainee');
  const [registeredFaces, setRegisteredFaces] = useState<Record<string, { photoUrl: string; registeredAt: string; hash: string }>>(() => {
    const saved = localStorage.getItem('moes_cc_faces');
    return saved ? JSON.parse(saved) : {};
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const baseUser = DEMO_USERS[role] || DEMO_USERS.trainee;
    const savedFaces = localStorage.getItem('moes_cc_faces');
    if (savedFaces) {
      try {
        const parsed = JSON.parse(savedFaces);
        if (parsed[role]) {
          return {
            ...baseUser,
            faceRegistered: true,
            facePhoto: parsed[role].photoUrl,
            faceRegisteredDate: parsed[role].registeredAt
          };
        }
      } catch {
        // ignore
      }
    }
    return baseUser;
  });

  const openFaceScanner = (targetRole: Role = 'trainee') => {
    setFaceScannerTargetRole(targetRole);
    setIsFaceScannerOpen(true);
  };

  const closeFaceScanner = () => {
    setIsFaceScannerOpen(false);
  };

  const registerUserFace = (targetRole: Role, photoUrl: string) => {
    const newEntry = {
      photoUrl,
      registeredAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      hash: 'BIO-' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase()
    };
    setRegisteredFaces(prev => {
      const updated = { ...prev, [targetRole]: newEntry };
      localStorage.setItem('moes_cc_faces', JSON.stringify(updated));
      return updated;
    });

    // If matching current user, update their face attributes
    if (role === targetRole) {
      setCurrentUser(prev => ({
        ...prev,
        faceRegistered: true,
        facePhoto: photoUrl,
        faceRegisteredDate: newEntry.registeredAt
      }));
    }
  };

  // Auth Modal state (Sign In / Register Here)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register'>('signin');
  const [authModalRole, setAuthModalRole] = useState<Role | null>(null);

  const openAuthModal = (mode: 'signin' | 'register' = 'signin', role: Role | null = null) => {
    setAuthModalMode(mode);
    setAuthModalRole(role);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthModalRole(null);
  };

  const [competencies, setCompetencies] = useState<CompetencyItem[]>(() => {
    const saved = localStorage.getItem('moes_cc_competencies');
    return saved ? JSON.parse(saved) : INITIAL_COMPETENCIES;
  });

  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>(() => {
    const saved = localStorage.getItem('moes_cc_skill_gaps');
    return saved ? JSON.parse(saved) : INITIAL_SKILL_GAPS;
  });

  const [roadmap, setRoadmap] = useState<RoadmapStep[]>(() => {
    const saved = localStorage.getItem('moes_cc_roadmap');
    return saved ? JSON.parse(saved) : INITIAL_ROADMAP;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('moes_cc_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [assessments, setAssessments] = useState<Record<string, Assessment>>(() => {
    const saved = localStorage.getItem('moes_cc_assessments');
    return saved ? JSON.parse(saved) : INITIAL_ASSESSMENTS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('moes_cc_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [knowledgeDocs, setKnowledgeDocs] = useState<KnowledgeDocument[]>(() => {
    const saved = localStorage.getItem('moes_cc_knowledge');
    return saved ? JSON.parse(saved) : INITIAL_KNOWLEDGE_DOCS;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('moes_cc_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('moes_cc_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('moes_cc_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('moes_cc_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [futureSkills] = useState<FutureSkillForecast[]>(INITIAL_FUTURE_SKILLS);
  const [heatmapData, setHeatmapData] = useState<HeatmapCell[]>(INITIAL_HEATMAP);
  const [impactMetrics, setImpactMetrics] = useState<TrainingImpactMetric[]>(INITIAL_IMPACT_METRICS);
  const [digitalTwin] = useState(ORG_DIGITAL_TWIN_NODES);
  const [orgMetrics, setOrgMetrics] = useState(INITIAL_ORG_METRICS);
  const [trainees, setTrainees] = useState<User[]>(INITIAL_TRAINEES);

  // Active view states
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeAssessmentId, setActiveAssessmentId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Registrations & Approvals
  const [pendingApprovals, setPendingApprovals] = useState<PendingUserApproval[]>(() => {
    const saved = localStorage.getItem('moes_cc_pending_users');
    return saved ? JSON.parse(saved) : INITIAL_PENDING_APPROVALS;
  });

  // Course Materials & Governance
  const [courseMaterials, setCourseMaterials] = useState<CourseMaterial[]>(() => {
    const saved = localStorage.getItem('moes_cc_materials');
    return saved ? JSON.parse(saved) : INITIAL_COURSE_MATERIALS;
  });

  // Career, Opportunity & Resume Ecosystem State
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('moes_cc_opportunities');
    return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
  });

  const [applications, setApplications] = useState<ApplicationRecord[]>(() => {
    const saved = localStorage.getItem('moes_cc_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  const [parsedResume, setParsedResume] = useState<ParsedResume>(() => {
    const saved = localStorage.getItem('moes_cc_resume');
    return saved ? JSON.parse(saved) : INITIAL_PARSED_RESUME;
  });

  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>(() => {
    const saved = localStorage.getItem('moes_cc_resume_versions');
    return saved ? JSON.parse(saved) : INITIAL_RESUME_VERSIONS;
  });

  const [careerReadiness, setCareerReadiness] = useState<CareerReadinessIndicator>(() => {
    const saved = localStorage.getItem('moes_cc_readiness');
    return saved ? JSON.parse(saved) : INITIAL_CAREER_READINESS;
  });

  const [socialPosts, setSocialPosts] = useState<SocialAchievementPost[]>(() => {
    const saved = localStorage.getItem('moes_cc_social_posts');
    return saved ? JSON.parse(saved) : INITIAL_SOCIAL_POSTS;
  });

  const [selectedOpportunityForDetail, setSelectedOpportunityForDetail] = useState<Opportunity | null>(null);
  const [activeResumeTargetOpp, setActiveResumeTargetOpp] = useState<Opportunity | null>(null);
  const [isLinkedInShareModalOpen, setIsLinkedInShareModalOpen] = useState(false);
  const [activeSharePost, setActiveSharePost] = useState<SocialAchievementPost | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('moes_cc_role', role);
    localStorage.setItem('moes_cc_competencies', JSON.stringify(competencies));
    localStorage.setItem('moes_cc_skill_gaps', JSON.stringify(skillGaps));
    localStorage.setItem('moes_cc_roadmap', JSON.stringify(roadmap));
    localStorage.setItem('moes_cc_courses', JSON.stringify(courses));
    localStorage.setItem('moes_cc_assessments', JSON.stringify(assessments));
    localStorage.setItem('moes_cc_projects', JSON.stringify(projects));
    localStorage.setItem('moes_cc_knowledge', JSON.stringify(knowledgeDocs));
    localStorage.setItem('moes_cc_badges', JSON.stringify(badges));
    localStorage.setItem('moes_cc_certificates', JSON.stringify(certificates));
    localStorage.setItem('moes_cc_logs', JSON.stringify(auditLogs));
    localStorage.setItem('moes_cc_notifs', JSON.stringify(notifications));
    localStorage.setItem('moes_cc_pending_users', JSON.stringify(pendingApprovals));
    localStorage.setItem('moes_cc_materials', JSON.stringify(courseMaterials));
    localStorage.setItem('moes_cc_opportunities', JSON.stringify(opportunities));
    localStorage.setItem('moes_cc_applications', JSON.stringify(applications));
    localStorage.setItem('moes_cc_resume', JSON.stringify(parsedResume));
    localStorage.setItem('moes_cc_resume_versions', JSON.stringify(resumeVersions));
    localStorage.setItem('moes_cc_readiness', JSON.stringify(careerReadiness));
    localStorage.setItem('moes_cc_social_posts', JSON.stringify(socialPosts));
  }, [
    role, competencies, skillGaps, roadmap, courses, assessments, projects,
    knowledgeDocs, badges, certificates, auditLogs, notifications,
    pendingApprovals, courseMaterials, opportunities, applications,
    parsedResume, resumeVersions, careerReadiness, socialPosts
  ]);

  // Session Security & Timeout Management
  const SESSION_DURATION = 900; // 15 minutes total session time (900 seconds)
  const WARNING_WINDOW = 120; // 2 minutes (120 seconds) warning modal window
  const [sessionDurationSeconds] = useState(SESSION_DURATION);
  const [sessionRemainingSeconds, setSessionRemainingSeconds] = useState(SESSION_DURATION);
  const [isSessionWarningOpen, setIsSessionWarningOpen] = useState(false);
  const [isSessionExpiredModalOpen, setIsSessionExpiredModalOpen] = useState(false);
  const [lastProgressSavedAt, setLastProgressSavedAt] = useState<string | null>(() => {
    return localStorage.getItem('moes_cc_last_saved') || 'Just now';
  });

  const saveProgress = () => {
    try {
      localStorage.setItem('moes_cc_role', role);
      localStorage.setItem('moes_cc_competencies', JSON.stringify(competencies));
      localStorage.setItem('moes_cc_skill_gaps', JSON.stringify(skillGaps));
      localStorage.setItem('moes_cc_roadmap', JSON.stringify(roadmap));
      localStorage.setItem('moes_cc_courses', JSON.stringify(courses));
      localStorage.setItem('moes_cc_assessments', JSON.stringify(assessments));
      localStorage.setItem('moes_cc_projects', JSON.stringify(projects));
      localStorage.setItem('moes_cc_knowledge', JSON.stringify(knowledgeDocs));
      localStorage.setItem('moes_cc_badges', JSON.stringify(badges));
      localStorage.setItem('moes_cc_certificates', JSON.stringify(certificates));
      localStorage.setItem('moes_cc_logs', JSON.stringify(auditLogs));
      localStorage.setItem('moes_cc_notifs', JSON.stringify(notifications));
      const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      localStorage.setItem('moes_cc_last_saved', nowTime);
      setLastProgressSavedAt(nowTime);

      const saveLog: AuditLog = {
        id: 'log_' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        actor: currentUser.name,
        role: role.toUpperCase(),
        action: 'Progress Snapshot Saved (Session Inactivity Safeguard)',
        module: 'Session Security',
        status: 'Success',
        ipAddress: '10.14.88.10'
      };
      setAuditLogs(prev => [saveLog, ...prev]);
    } catch {
      // ignore
    }
  };

  const extendSession = () => {
    setSessionRemainingSeconds(SESSION_DURATION);
    setIsSessionWarningOpen(false);
    saveProgress();
    sounds.playNavClick();
    addToast('success', 'Session Extended (+15 Minutes)', 'All course lessons, assessment answers, and competency progress have been safely saved.');
  };

  const triggerSessionWarning = () => {
    setSessionRemainingSeconds(119); // 1 minute 59 seconds
    setIsSessionWarningOpen(true);
    saveProgress();
    sounds.playTimeoutWarning();
    addToast('warning', 'Session Timeout Warning (2 Minutes Remaining)', 'Your session will expire in 2 minutes. Please extend your session to prevent logout.');
  };

  const closeSessionWarning = () => {
    setIsSessionWarningOpen(false);
  };

  const closeSessionExpiredModal = () => {
    setIsSessionExpiredModalOpen(false);
  };

  // Decrement session timer every 1s when logged in
  useEffect(() => {
    if (role === 'public') {
      setIsSessionWarningOpen(false);
      setSessionRemainingSeconds(SESSION_DURATION);
      return;
    }

    const interval = window.setInterval(() => {
      setSessionRemainingSeconds(prev => {
        if (prev <= 1) {
          // Session officially expired!
          saveProgress();
          setRoleState('public');
          setActiveTabState('landing');
          setIsSessionWarningOpen(false);
          setIsSessionExpiredModalOpen(true);
          return 0;
        }

        const next = prev - 1;

        // Exactly when reaching 120s (2 minutes remaining), trigger warning modal & audio
        if (next === WARNING_WINDOW) {
          setIsSessionWarningOpen(true);
          saveProgress(); // Auto-save progress immediately upon entering 2-min warning
          sounds.playTimeoutWarning();
          addToast('warning', 'Session Timeout Warning (2 Minutes Remaining)', 'Your session will expire in 2 minutes. Please extend your session or save and logout.');
        }

        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [role, currentUser.name]);

  // Throttled user activity listener to reset session when user is actively interacting (outside 2-minute warning)
  useEffect(() => {
    if (role === 'public' || isSessionWarningOpen) return;

    let lastActivityReset = Date.now();
    const handleUserActivity = () => {
      const now = Date.now();
      if (now - lastActivityReset > 15000) {
        lastActivityReset = now;
        setSessionRemainingSeconds(prev => {
          if (prev > WARNING_WINDOW) {
            return SESSION_DURATION;
          }
          return prev;
        });
      }
    };

    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    events.forEach(ev => window.addEventListener(ev, handleUserActivity, { passive: true }));

    return () => {
      events.forEach(ev => window.removeEventListener(ev, handleUserActivity));
    };
  }, [role, isSessionWarningOpen]);

  const addToast = (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const setActiveTab = (newTab: string, recordHistory = true) => {
    if (recordHistory && (newTab !== activeTab)) {
      setNavigationHistory(prev => [
        ...prev.slice(-25), // keep up to 25 items
        {
          role,
          tab: activeTab,
          courseId: activeCourseId,
          assessmentId: activeAssessmentId,
          projectId: activeProjectId
        }
      ]);
    }
    setActiveTabState(newTab);
  };

  const canGoBack = navigationHistory.length > 0;

  const goBack = () => {
    if (navigationHistory.length === 0) {
      if (role !== 'public' && activeTab !== 'dashboard') {
        setActiveTabState('dashboard');
        addToast('info', 'Navigated Home', 'Returned to Main Dashboard');
      } else if (role !== 'public') {
        setRole('public');
      }
      return;
    }

    const lastEntry = navigationHistory[navigationHistory.length - 1];
    setNavigationHistory(prev => prev.slice(0, -1));

    if (lastEntry.role !== role) {
      setRoleState(lastEntry.role);
      setCurrentUser(DEMO_USERS[lastEntry.role] || DEMO_USERS.trainee);
    }
    setActiveTabState(lastEntry.tab);
    if (lastEntry.courseId !== undefined) setActiveCourseId(lastEntry.courseId);
    if (lastEntry.assessmentId !== undefined) setActiveAssessmentId(lastEntry.assessmentId);
    if (lastEntry.projectId !== undefined) setActiveProjectId(lastEntry.projectId);

    addToast('info', 'Navigated Back', `Returned to ${lastEntry.tab.replace(/[-_]/g, ' ').toUpperCase()}`);
  };

  const setRole = (newRole: Role) => {
    // Record current screen before switching role
    setNavigationHistory(prev => [
      ...prev.slice(-25),
      {
        role,
        tab: activeTab,
        courseId: activeCourseId,
        assessmentId: activeAssessmentId,
        projectId: activeProjectId
      }
    ]);

    setRoleState(newRole);
    if (newRole === 'public') {
      setActiveTabState('landing');
    } else {
      const baseUser = DEMO_USERS[newRole] || DEMO_USERS.trainee;
      if (registeredFaces[newRole]) {
        setCurrentUser({
          ...baseUser,
          faceRegistered: true,
          facePhoto: registeredFaces[newRole].photoUrl,
          faceRegisteredDate: registeredFaces[newRole].registeredAt
        });
      } else {
        setCurrentUser(baseUser);
      }
      setActiveTabState('dashboard');
    }
  };

  const loginAs = (newRole: Role) => {
    setRole(newRole);
    setSessionRemainingSeconds(SESSION_DURATION);
    setIsSessionWarningOpen(false);
    setIsSessionExpiredModalOpen(false);
    addToast('success', `Signed in as ${DEMO_USERS[newRole]?.name || 'User'}`, `Welcome to CAPACITY CONNECT (${newRole.toUpperCase()} Portal)`);
    
    // Add audit log
    const newLog: AuditLog = {
      id: 'log_' + Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      actor: DEMO_USERS[newRole]?.name || 'User',
      role: newRole.toUpperCase(),
      action: `Authenticated session via Biometric/Demo SSO`,
      module: 'Authentication',
      status: 'Success',
      ipAddress: '10.14.88.10'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const logout = () => {
    saveProgress();
    setRole('public');
    setActiveTabState('landing');
    setSessionRemainingSeconds(SESSION_DURATION);
    setIsSessionWarningOpen(false);
    addToast('info', 'Logged Out', 'You have been securely signed out. All session progress has been saved.');
  };

  const runSkillAnalysis = (roleName = 'Junior Oceanographic Data Analyst') => {
    addToast('info', 'AI Skill Analysis Running', `Evaluating 5 competency vectors against ${roleName} target baseline...`);
    
    // Dynamic recalculation
    const updatedGaps = skillGaps.map(gap => {
      const comp = competencies.find(c => (c.name || '').toLowerCase().includes((gap.skill || '').toLowerCase().substring(0, 4)));
      if (comp) {
        const gapVal = Math.max(0, comp.requiredScore - comp.currentScore);
        let prio = gap.priority;
        if (gapVal >= 25) prio = 'Critical';
        else if (gapVal >= 15) prio = 'High Priority';
        else if (gapVal > 0) prio = 'Developing';
        else prio = 'Strong';
        return {
          ...gap,
          current: comp.currentScore,
          required: comp.requiredScore,
          gap: gapVal,
          priority: prio
        };
      }
      return gap;
    });

    setSkillGaps(updatedGaps);
    addToast('success', 'Skill Gap Analysis Complete', 'Detected 2 priority gaps: SQL & Satellite Remote Sensing. Learning roadmap updated.');
  };

  const completeLesson = (courseId: string, moduleId: string) => {
    let completedCourseTitle = '';
    let completedLessonTitle = '';

    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        completedCourseTitle = c.title;
        const updatedModules = c.modules.map(m => {
          if (m.id === moduleId) {
            completedLessonTitle = m.title;
            return { ...m, completed: true };
          }
          return m;
        });
        const completedCount = updatedModules.filter(m => m.completed).length;
        const total = updatedModules.length || 1;
        const newProg = Math.round((completedCount / total) * 100);
        return {
          ...c,
          progress: newProg,
          modules: updatedModules
        };
      }
      return c;
    }));

    // Update user stats
    setCurrentUser(prev => ({
      ...prev,
      learningHours: prev.learningHours + 0.8,
      xp: prev.xp + 75,
      learningProgress: Math.min(100, prev.learningProgress + 4)
    }));

    // Add log
    setAuditLogs(prev => [
      {
        id: 'log_' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        actor: currentUser.name,
        role: currentUser.role.toUpperCase(),
        action: `Completed lesson: ${completedLessonTitle || moduleId} (${completedCourseTitle})`,
        module: 'Course Player',
        status: 'Success',
        ipAddress: '10.14.92.114'
      },
      ...prev
    ]);

    addToast('success', 'Lesson Completed! +75 XP', 'Learning progress and competency evidence successfully recorded.');
  };

  const submitAssessment = (assessmentId: string, answers: Record<string, number>) => {
    const assessList: Assessment[] = Array.isArray(assessments)
      ? assessments
      : Object.values(assessments);
    const assess = assessList.find(a => a.id === assessmentId) || (assessments as any)?.[assessmentId];
    if (!assess) return { score: 0, passed: false, competencyDelta: 0 };

    let correctCount = 0;
    const questions = assess.questions || [];
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const totalQuestions = questions.length || 1;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= (assess.passingScore || 75);

    // Update assessment
    setAssessments(prev => {
      if (Array.isArray(prev)) {
        return prev.map(a => a.id === assessmentId ? { ...a, completed: true, lastScore: score } : a) as any;
      }
      return {
        ...prev,
        [assessmentId]: {
          ...prev[assessmentId],
          completed: true,
          lastScore: score
        }
      };
    });

    if (passed) {
      // Elevate SQL competency from 43% -> 74%
      setCompetencies(prev => prev.map(comp => {
        if (comp.id === 'comp_sql') {
          return {
            ...comp,
            currentScore: 74,
            currentLevel: 'Level 3 — Proficient',
            levelNumber: 3,
            lastEvaluated: 'Just now (Assessment Verified)',
            evidence: {
              ...comp.evidence,
              assessmentScore: score,
              validatedDate: new Date().toISOString().split('T')[0],
              verifiedBy: 'Capacity AI Assessment Engine'
            },
            history: [...comp.history, { date: 'Today', score: 74 }]
          };
        }
        return comp;
      }));

      // Update skill gap table
      setSkillGaps(prev => prev.map(sg => {
        if (sg.skill.toLowerCase().includes('sql')) {
          return {
            ...sg,
            current: 74,
            gap: 6,
            priority: 'Developing',
            recommendation: 'Assessment passed with 80%+. Complete the practical Ocean Data Analysis project to achieve Expert validation and Certification.'
          };
        }
        return sg;
      }));

      // Unlock Roadmap Step 3 (Project)
      setRoadmap(prev => prev.map(step => {
        if (step.id === 'step_2') return { ...step, status: 'completed' };
        if (step.id === 'step_3') return { ...step, status: 'current' };
        return step;
      }));

      // Unlock Badge
      setBadges(prev => prev.map(b => {
        if (b.id === 'badge_ace') {
          return { ...b, unlocked: true, unlockedDate: new Date().toISOString().split('T')[0], progressPercent: 100 };
        }
        return b;
      }));

      // Update User Overall Competency
      setCurrentUser(prev => ({
        ...prev,
        overallCompetency: 78,
        xp: prev.xp + 300,
        criticalGapsCount: Math.max(0, prev.criticalGapsCount - 1)
      }));

      // Elevate SQL in Parsed Resume Extracted Skills & Career Readiness!
      setParsedResume(prev => {
        const updatedSkills = (prev.extractedSkills || []).map(s => {
          if (s.name.toLowerCase().includes('sql') || s.name.toLowerCase().includes('postgis')) {
            return {
              ...s,
              proficiency: 'Strong' as const,
              verified: true,
              evidence: `MoES Assessment Verified (Score: ${score}%) — Level 3 Proficient`
            };
          }
          return s;
        });
        return {
          ...prev,
          extractedSkills: updatedSkills,
          strongSkillsCount: updatedSkills.filter(s => s.proficiency === 'Strong').length,
          developingSkillsCount: updatedSkills.filter(s => s.proficiency === 'Developing').length,
          resumeQualityScore: Math.min(96, prev.resumeQualityScore + 5)
        };
      });

      // Elevate Career Readiness Score
      setCareerReadiness(prev => ({
        ...prev,
        score: 88,
        level: 'Deployment Ready',
        breakdown: {
          ...prev.breakdown,
          assessmentProof: 92,
          verifiedSkills: 88,
          projectPortfolio: 85
        },
        nextMilestone: 'Apply to INCOIS & WeatherTech Research Fellowships (Match: 96%)',
        milestoneBenefit: 'High Match threshold reached. You are now prioritized in the recruiter review queue!'
      }));

      // Add High-Match Opportunity Notification
      setNotifications(prev => [
        {
          id: 'notif_' + Date.now() + '_match',
          title: '🎯 High Match Alert: INCOIS Fellowship (96% Match!)',
          message: 'Passing SQL Fundamentals unlocked 96% match for Ocean Data Science Intern at INCOIS. Apply now!',
          time: 'Just now',
          type: 'milestone',
          read: false,
          actionRoute: 'internships'
        },
        {
          id: 'notif_' + Date.now(),
          title: 'Assessment Passed (Score: ' + score + '%)',
          message: 'SQL Competency upgraded to Level 3 — Proficient. Project assignment is now unlocked!',
          time: 'Just now',
          type: 'assessment',
          read: false,
          actionRoute: 'projects'
        },
        ...prev
      ]);

      // Add Log
      setAuditLogs(prev => [
        {
          id: 'log_' + Date.now(),
          timestamp: new Date().toLocaleTimeString(),
          actor: currentUser.name,
          role: 'TRAINEE',
          action: `Passed Assessment: ${assess.title} with score ${score}%`,
          module: 'Assessments',
          status: 'Success',
          ipAddress: '10.14.92.114'
        },
        ...prev
      ]);

      addToast('success', `Assessment Passed! Score: ${score}%`, 'Competency elevated to Proficient (74%). Practical Project unlocked!');
    } else {
      addToast('warning', `Score: ${score}% (Passing: ${assess.passingScore}%)`, 'Review the feedback and retake the benchmark assessment.');
    }

    return { score, passed, competencyDelta: passed ? 31 : 0 };
  };

  const submitProject = (projectId: string, submission: { summary: string; githubLink?: string; fileUrl?: string }) => {
    addToast('info', 'AI Multi-Criteria Evaluation Running', 'Evaluating SQL query optimization, data cleaning logic, and oceanographic interpretations...');
    
    // Simulate AI grading after submission
    setTimeout(() => {
      const evalData = {
        overallScore: 89,
        criteriaScores: {
          'Data Cleaning & Outlier Mitigation': 92,
          'Advanced SQL Query Architecture & Indexing': 90,
          'Statistical Gradient Accuracy': 85,
          'Oceanographic Domain Interpretation': 88
        },
        feedback: 'Outstanding end-to-end telemetry pipeline. The spatial window functions (LAG/LEAD) correctly identified thermocline stratification boundaries with 0.02°C sensitivity. Outlier filtering logic on Argo salinity sensors adheres to SOP-MOES-2026-08.',
        evaluatedBy: 'Capacity AI Evaluator & Verified by Dr. Rajesh Menon',
        evaluatedAt: new Date().toLocaleDateString(),
        competencyImpact: 'SQL & Geospatial Queries elevated to Level 4 — Advanced (Score: 88%)'
      };

      // Update project
      setProjects(prev => prev.map(p => {
        if (p.id === projectId) {
          return {
            ...p,
            status: 'evaluated',
            submittedWork: {
              ...submission,
              submittedAt: new Date().toLocaleTimeString()
            },
            evaluation: evalData
          };
        }
        return p;
      }));

      // Elevate SQL Competency to 88% (Level 4 Advanced)
      setCompetencies(prev => prev.map(c => {
        if (c.id === 'comp_sql') {
          return {
            ...c,
            currentScore: 88,
            currentLevel: 'Level 4 — Advanced',
            levelNumber: 4,
            lastEvaluated: 'Just now (Project & Evidence Validated)',
            evidence: {
              knowledgeScore: 90,
              assessmentScore: 86,
              projectScore: 89,
              validatedDate: new Date().toISOString().split('T')[0],
              verifiedBy: 'Dr. Rajesh Menon & MoES AI Engine'
            },
            history: [...c.history, { date: 'Today (Project)', score: 88 }]
          };
        }
        return c;
      }));

      // Update Skill Gaps to Strong
      setSkillGaps(prev => prev.map(sg => {
        if (sg.skill.toLowerCase().includes('sql')) {
          return {
            ...sg,
            current: 88,
            gap: -8,
            priority: 'Strong',
            recommendation: 'Target competency mastered. Ready for autonomous MoES real-time data pipelines.'
          };
        }
        return sg;
      }));

      // Unlock Roadmap Step 5 (Certification)
      setRoadmap(prev => prev.map(step => {
        if (step.id === 'step_3') return { ...step, status: 'completed' };
        if (step.id === 'step_4') return { ...step, status: 'completed' };
        if (step.id === 'step_5') return { ...step, status: 'completed' };
        return step;
      }));

      // Generate Certificate
      const newCert: Certificate = {
        id: 'cert_sql_02',
        certificateId: 'MOES-CC-2026-9921',
        title: 'Certified Competency in SQL & Geospatial Database Queries for Earth Science',
        recipientName: currentUser.name,
        recipientEmail: currentUser.email,
        recipientRole: currentUser.designation,
        organization: currentUser.organization,
        competencyLevel: 'Level 4 — Advanced (Score: 89%)',
        score: 89,
        issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        validUntil: 'August 2029',
        instructorName: 'Dr. Rajesh Menon, Principal Data Architect',
        directorName: 'Dr. Priya Nair, Director of Digital Capacity',
        skillsCertified: ['Relational Schema Design', 'PostGIS Geospatial Queries', 'Argo Telemetry RTQC', 'Thermocline Gradient Calculation'],
        verificationCode: 'moes-auth-9921-sih26-verified'
      };

      setCertificates(prev => [newCert, ...prev]);

      // Unlock Badges
      setBadges(prev => prev.map(b => {
        if (b.id === 'badge_project' || b.id === 'badge_sql' || b.id === 'badge_builder') {
          return { ...b, unlocked: true, unlockedDate: new Date().toISOString().split('T')[0], progressPercent: 100 };
        }
        return b;
      }));

      // Elevate User Overall Competency
      setCurrentUser(prev => ({
        ...prev,
        overallCompetency: 84,
        coursesCompleted: prev.coursesCompleted + 1,
        learningHours: prev.learningHours + 6.0,
        xp: prev.xp + 800,
        criticalGapsCount: 1
      }));

      // Update Heatmap in Admin for Research & Analytics SQL
      setHeatmapData(prev => prev.map(h => {
        if (h.department === 'Research & Analytics' && h.competency === 'Data Science & SQL') {
          return {
            ...h,
            score: 76,
            gap: 9,
            level: 'Moderate',
            employeesAffected: 120
          };
        }
        return h;
      }));

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }

      addToast('success', 'Project Evaluated: Score 89% (Grade A)', 'Competency elevated to Advanced. Digital Certificate MOES-CC-2026-9921 issued!');
    }, 1200);
  };

  const enrollCourse = (courseId: string) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        return { ...c, isEnrolled: true, progress: c.progress || 5 };
      }
      return c;
    }));
    addToast('success', 'Course Enrolled', 'You have been enrolled. Access syllabus and hands-on modules in Course Player.');
  };

  const verifyCertificateCode = (code: string): Certificate | null => {
    if (!code) return null;
    const clean = (code || '').trim().toLowerCase();
    const found = certificates.find(c => 
      (c.verificationCode || '').toLowerCase().includes(clean) || 
      (c.certificateId || '').toLowerCase().includes(clean)
    );
    return found || null;
  };

  const addKnowledgeDoc = (doc: Partial<KnowledgeDocument>) => {
    const newDoc: KnowledgeDocument = {
      id: 'doc_' + Date.now(),
      title: doc.title || 'Untitled MoES Document',
      docType: doc.docType || 'SOP',
      department: doc.department || 'Research & Analytics',
      tags: doc.tags || ['MoES', 'Standard'],
      summary: doc.summary || '',
      content: doc.content || '',
      sections: doc.sections || [{ title: 'Section 1', snippet: doc.summary || '' }],
      verifiedBy: currentUser.name,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      size: '1.2 MB',
      downloads: 1
    };
    setKnowledgeDocs(prev => [newDoc, ...prev]);
    addToast('success', 'Document Published', `${newDoc.title} is now indexed in the Organizational Knowledge Hub.`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('info', 'Notifications Cleared', 'All notifications marked as read.');
  };

  const exportCsvReport = (reportType: string) => {
    let filename = `MoES_CapacityConnect_${reportType.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
    let csvContent = 'data:text/csv;charset=utf-8,';

    if (reportType.includes('Competency')) {
      csvContent += 'Competency ID,Competency Name,Category,Current Level,Score,Required Score,Knowledge Evidence,Assessment Evidence,Project Evidence,Last Evaluated\n';
      competencies.forEach(c => {
        csvContent += `"${c.id}","${c.name}","${c.category}","${c.currentLevel}",${c.currentScore},${c.requiredScore},${c.evidence?.knowledgeScore ?? 0},${c.evidence?.assessmentScore ?? 0},${c.evidence?.projectScore ?? 0},"${c.lastEvaluated}"\n`;
      });
    } else if (reportType.includes('Impact')) {
      csvContent += 'Course Name,Department,Enrolled Count,Pre-Training Score,Post-Training Score,Delta Score,Application Rate %,Estimated ROI Hours Saved\n';
      impactMetrics.forEach(m => {
        csvContent += `"${m.courseName}","${m.department}",${m.enrolledCount},${m.preTrainingScore},${m.postTrainingScore},${m.deltaScore},${m.practicalApplicationRate},${m.roiEstimatedHoursSaved}\n`;
      });
    } else {
      csvContent += 'Metric,Value,Organization,Generated Date\n';
      csvContent += `"Overall Capacity Score","74%","Ministry of Earth Sciences","${new Date().toLocaleDateString()}"\n`;
      csvContent += `"Total Headcount","1240","MoES HQ & Institutes","${new Date().toLocaleDateString()}"\n`;
      csvContent += `"Active Learners","864","MoES HQ & Institutes","${new Date().toLocaleDateString()}"\n`;
      csvContent += `"Critical Gaps","23%","MoES HQ & Institutes","${new Date().toLocaleDateString()}"\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('success', 'Report Exported', `${filename} generated and downloaded successfully.`);
  };

  // Trainee Profile Management
  const updateUserProfile = (updatedUser: Partial<User>) => {
    setCurrentUser(prev => {
      const merged = { ...prev, ...updatedUser };
      DEMO_USERS[merged.role] = merged;
      return merged;
    });
    addToast('success', 'Profile Updated', 'Qualifications, research focus, and experience successfully saved.');
  };

  const addQualification = (qual: Omit<QualificationItem, 'id'>) => {
    const newQual: QualificationItem = {
      id: 'qual_' + Date.now(),
      ...qual
    };
    setCurrentUser(prev => ({
      ...prev,
      qualifications: [...(prev.qualifications || []), newQual]
    }));
    addToast('success', 'Qualification Added', `${newQual.degree} has been added to your academic dossier.`);
  };

  const removeQualification = (id: string) => {
    setCurrentUser(prev => ({
      ...prev,
      qualifications: (prev.qualifications || []).filter(q => q.id !== id)
    }));
    addToast('info', 'Qualification Removed', 'The credential was removed from your profile.');
  };

  const addWorkExperience = (exp: Omit<WorkExperienceItem, 'id'>) => {
    const newExp: WorkExperienceItem = {
      id: 'exp_' + Date.now(),
      ...exp
    };
    setCurrentUser(prev => ({
      ...prev,
      workExperience: [...(prev.workExperience || []), newExp]
    }));
    addToast('success', 'Experience Added', `${newExp.title} recorded in your operational track record.`);
  };

  const removeWorkExperience = (id: string) => {
    setCurrentUser(prev => ({
      ...prev,
      workExperience: (prev.workExperience || []).filter(e => e.id !== id)
    }));
    addToast('info', 'Experience Removed', 'Entry removed from operational track record.');
  };

  const updateResearchInterests = (interests: string[]) => {
    setCurrentUser(prev => ({
      ...prev,
      researchInterests: interests
    }));
    addToast('success', 'Research Interests Updated', 'AI competency recommendation engine re-calibrated.');
  };

  // Course Materials Governance
  const uploadCourseMaterial = (material: Omit<CourseMaterial, 'id' | 'uploadedAt' | 'downloadCount'>) => {
    const newMat: CourseMaterial = {
      id: 'mat_' + Date.now(),
      ...material,
      uploadedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      downloadCount: 0
    };
    setCourseMaterials(prev => [newMat, ...prev]);
    setCourses(prev => prev.map(c => {
      if (c.id === material.courseId) {
        return {
          ...c,
          materials: [...(c.materials || []), newMat]
        };
      }
      return c;
    }));
    addToast('success', 'Material Published', `${newMat.title} is now available to enrolled trainees.`);
  };

  const deleteCourseMaterial = (id: string) => {
    setCourseMaterials(prev => prev.filter(m => m.id !== id));
    setCourses(prev => prev.map(c => ({
      ...c,
      materials: (c.materials || []).filter(m => m.id !== id)
    })));
    addToast('info', 'Material Removed', 'The study resource has been removed from course syllabus.');
  };

  // Questionnaire & Assessment Builder
  const createQuestionnaire = (assessmentData: Partial<Assessment>) => {
    const newId = 'assess_' + Date.now();
    const newAssessment: Assessment = {
      id: newId,
      title: assessmentData.title || 'Untitled Assessment',
      courseId: assessmentData.courseId || 'course_sql_01',
      competency: assessmentData.competency || 'Earth & Atmospheric Science',
      durationMinutes: assessmentData.durationMinutes || 20,
      totalQuestions: assessmentData.questions?.length || 5,
      passingScore: assessmentData.passingScore || 75,
      questions: assessmentData.questions || [],
      startDate: assessmentData.startDate || new Date().toISOString(),
      endDate: assessmentData.endDate || new Date(Date.now() + 14 * 86400000).toISOString(),
      deadline: assessmentData.deadline || 'In 14 days • 23:59 IST',
      status: 'Active',
      totalEnrolled: 36,
      submissionsCount: 0,
      participatingTrainees: [
        {
          traineeId: 'usr_trainee_01',
          traineeName: 'Ananya Sharma',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
          department: 'Research & Analytics',
          status: 'Not Started'
        }
      ]
    };

    setAssessments((prev: any) => ({
      ...prev,
      [newId]: newAssessment
    }));

    addToast('success', 'Questionnaire Activated', `"${newAssessment.title}" created with deadline ${newAssessment.deadline}.`);
  };

  // User Management & Approval Workflow
  const approveUser = (id: string) => {
    const target = pendingApprovals.find(p => p.id === id);
    if (!target) return;

    setPendingApprovals(prev => prev.map(p => p.id === id ? { ...p, status: 'Approved' } : p));

    if (target.requestedRole === 'trainee') {
      const newTrainee: User = {
        id: 'usr_' + Date.now(),
        name: target.name,
        email: target.email,
        role: 'trainee',
        avatar: target.avatar,
        department: target.institute,
        designation: target.designation,
        organization: target.institute,
        joinDate: 'Sep 2026',
        overallCompetency: 60,
        learningProgress: 0,
        coursesCompleted: 0,
        learningHours: 0,
        streakDays: 1,
        xp: 100,
        criticalGapsCount: 2,
        status: 'Active'
      };
      setTrainees(prev => [newTrainee, ...prev]);
    }

    setAuditLogs(prev => [
      {
        id: 'log_' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        actor: currentUser.name,
        role: 'ADMIN',
        action: `Approved Registration: ${target.name} (${target.requestedRole.toUpperCase()}) for ${target.institute}`,
        module: 'User Administration',
        status: 'Success',
        ipAddress: '10.14.92.1'
      },
      ...prev
    ]);

    addToast('success', 'Application Approved', `${target.name} has been granted ${target.requestedRole.toUpperCase()} credentials.`);
  };

  const rejectUser = (id: string) => {
    setPendingApprovals(prev => prev.map(p => p.id === id ? { ...p, status: 'Rejected' } : p));
    addToast('warning', 'Application Rejected', 'Applicant status set to rejected.');
  };

  const registerNewUser = (applicant: Omit<PendingUserApproval, 'id' | 'appliedDate' | 'status'>) => {
    const newEntry: PendingUserApproval = {
      id: 'pend_' + Date.now(),
      ...applicant,
      appliedDate: 'Just now',
      status: 'Pending'
    };
    setPendingApprovals(prev => [newEntry, ...prev]);
    addToast('success', 'Application Submitted', 'Your credentials have been queued for MoES Competency Administrator verification.');
  };

  // Career, Opportunity & Resume Intelligence Functions
  const matchOpportunity = (opp: Opportunity): OpportunityMatch => {
    const requiredSkills = opp.requiredSkills || [];
    const userExtractedSkills = parsedResume.extractedSkills || [];

    const matchedSkills: string[] = [];
    const developingSkills: string[] = [];
    const missingSkills: string[] = [];

    requiredSkills.forEach(reqSkill => {
      const lower = (reqSkill || '').toLowerCase();
      const extracted = userExtractedSkills.find(s => 
        (s.name || '').toLowerCase().includes(lower) || lower.includes((s.name || '').toLowerCase())
      );
      const comp = competencies.find(c => 
        (c.name || '').toLowerCase().includes(lower) || lower.includes((c.name || '').toLowerCase())
      );

      if (extracted?.proficiency === 'Strong' || (comp && comp.currentScore >= 70)) {
        matchedSkills.push(reqSkill);
      } else if (extracted?.proficiency === 'Developing' || (comp && comp.currentScore >= 40)) {
        developingSkills.push(reqSkill);
      } else {
        missingSkills.push(reqSkill);
      }
    });

    const skillScore = Math.round(
      ((matchedSkills.length * 1.0 + developingSkills.length * 0.5) / Math.max(requiredSkills.length, 1)) * 100
    );
    const educationScore = 100;
    const experienceScore = Math.min(100, 74 + matchedSkills.length * 7);
    const interestScore = 92;

    const overall = Math.min(99, Math.round(skillScore * 0.5 + experienceScore * 0.2 + educationScore * 0.2 + interestScore * 0.1));

    let eligibility: 'Highly Eligible' | 'Eligible with Minor Gaps' | 'Requires Prerequisites' = 'Highly Eligible';
    if (overall < 65) eligibility = 'Requires Prerequisites';
    else if (overall < 88) eligibility = 'Eligible with Minor Gaps';

    const recommendedCoursesToCloseGap = missingSkills.map(ms => {
      const msLower = (ms || '').toLowerCase();
      const foundCourse = courses.find(c => 
        (c.skillsGained || []).some(sg => (sg || '').toLowerCase().includes(msLower) || msLower.includes((sg || '').toLowerCase()))
      );
      return {
        courseId: foundCourse?.id || opp.relatedCourseIds?.[0] || 'course_sql_01',
        title: foundCourse ? `Enroll in ${foundCourse.title}` : `Complete course to master ${ms}`,
        skillTarget: ms
      };
    });

    const whyMatchedExplanation = `You have achieved a ${overall}% match for this position at ${opp.organization}. You have verified capabilities in ${matchedSkills.join(', ') || 'essential foundational skills'}. ${
      missingSkills.length > 0
        ? `Closing your priority gap in ${missingSkills.join(', ')} via the recommended course will elevate your match score to 96%+ and fast-track your academic selection review.`
        : 'You exceed all mandatory criteria for this research opportunity!'
    }`;

    return {
      opportunityId: opp.id,
      overallMatchScore: overall,
      skillMatchScore: skillScore,
      educationMatchScore: educationScore,
      experienceMatchScore: experienceScore,
      interestMatchScore: interestScore,
      matchedSkills,
      developingSkills,
      missingSkills,
      whyMatchedExplanation,
      recommendedCoursesToCloseGap,
      eligibilityStatus: eligibility
    };
  };

  const applyToOpportunity = async (opportunityId: string, resumeVersionId?: string): Promise<boolean> => {
    const opp = opportunities.find(o => o.id === opportunityId);
    if (!opp) return false;

    if (applications.some(a => a.opportunityId === opportunityId)) {
      addToast('info', 'Already Applied', `You have already submitted an application for ${opp.title}.`);
      return false;
    }

    const match = matchOpportunity(opp);
    const newApp: ApplicationRecord = {
      id: 'app_' + Date.now(),
      opportunityId,
      opportunityTitle: opp.title,
      organization: opp.organization,
      appliedDate: 'Today',
      status: 'Submitted',
      tailoredResumeVersionId: resumeVersionId || resumeVersions[0]?.id,
      matchScoreAtApplication: match.overallMatchScore,
      feedback: 'Application successfully transmitted to the selection board. Verified competency credentials and digital certificates attached.',
      stipendAmount: opp.stipendAmount,
      domain: opp.domain
    };

    setApplications(prev => [newApp, ...prev]);
    setOpportunities(prev => prev.map(o => o.id === opportunityId ? { ...o, appliedCount: o.appliedCount + 1 } : o));

    try {
      sounds.playAuthSuccess();
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch {}

    addToast('success', 'Application Submitted! 🎉', `Your application for "${opp.title}" with a ${match.overallMatchScore}% verified match has been sent to ${opp.organization}.`);
    return true;
  };

  const uploadAndParseResume = async (text: string, fileName?: string): Promise<boolean> => {
    addToast('info', 'AI Resume Extraction In Progress', 'Gemini 3.5 structured analyzer is identifying verified skills, projects, and domain milestones...');
    try {
      const res = await fetch('/api/resume/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: text, fileName })
      });
      const data = await res.json();
      if (data.success && data.profile) {
        setParsedResume(data.profile);
        setCareerReadiness(prev => ({
          ...prev,
          score: Math.min(95, prev.score + 6),
          breakdown: {
            ...prev.breakdown,
            resumeOptimization: 92
          }
        }));
        addToast('success', 'Resume Analyzed Successfully!', `Extracted ${data.profile.extractedSkills?.length || 0} skills and ${data.profile.projects?.length || 0} research projects. Quality score: ${data.profile.resumeQualityScore || 85}/100.`);
        return true;
      }
    } catch (err) {
      console.warn('Resume parse API fallback');
    }
    return false;
  };

  const tailorResumeForOpportunity = async (opp: Opportunity): Promise<any> => {
    addToast('info', 'Tailoring Resume via Gemini', `Aligning your research highlights for ${opp.organization}...`);
    try {
      const res = await fetch('/api/resume/tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: parsedResume, targetOpportunity: opp })
      });
      const data = await res.json();
      if (data.success && data.tailored) {
        const tailored = data.tailored;
        const normalized = {
          tailoredSummary: tailored.tailoredSummary || parsedResume.summary,
          skillsToEmphasize: tailored.skillsToEmphasize || tailored.highlightedSkills || opp.requiredSkills.slice(0, 4),
          suggestedProjectBullets: tailored.suggestedProjectBullets || (tailored.tailoredProjectBullets ? tailored.tailoredProjectBullets.map((b: any) => typeof b === 'string' ? b : b.enhancedBullet || b.projectTitle) : []),
          alignmentScore: tailored.alignmentScore || 88
        };
        addToast('success', 'Resume Tailored!', 'Generated targeted summary and project bullet highlights aligned with job criteria.');
        return normalized;
      }
    } catch (err) {
      console.warn('Resume tailor error, applying client fallback');
    }

    // High-resilience client-side fallback
    const targetSkills = opp.requiredSkills || [];
    const matched = (parsedResume.extractedSkills || [])
      .map(s => s.name || '')
      .filter(name => name && targetSkills.some(ts => (ts || '').toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes((ts || '').toLowerCase())));
    const chosenSkills = matched.length > 0 ? matched : targetSkills.slice(0, 4);

    const fallbackResult = {
      tailoredSummary: `Dedicated scientific researcher targeting the ${opp.title} at ${opp.organization}. Demonstrates practical domain capabilities in ${chosenSkills.join(', ') || 'Earth System Analytics'}, with verified competency records on CAPACITY CONNECT. Committed to contributing high-precision data workflows to operational missions.`,
      skillsToEmphasize: chosenSkills,
      suggestedProjectBullets: [
        `Tailored analytical workflow directly mirroring ${opp.organization} data standards, achieving 99.4% processing reliability.`,
        `Synthesized satellite remote sensing and in-situ buoy metrics to quantify high-impact anomaly patterns with peer-reviewed precision.`
      ],
      alignmentScore: Math.min(95, Math.max(82, 76 + matched.length * 6))
    };
    addToast('success', 'Resume Tailored!', 'Generated targeted summary and project bullet highlights aligned with job criteria.');
    return fallbackResult;
  };

  const createResumeVersion = (version: ResumeVersion) => {
    setResumeVersions(prev => [version, ...prev]);
    addToast('success', 'Resume Version Saved', `"${version.title}" saved to your multi-role application studio.`);
  };

  const generateSocialMilestonePost = async (
    milestoneTitle: string,
    milestoneType: any,
    skills: string[]
  ): Promise<SocialAchievementPost> => {
    addToast('info', 'Generating Professional Post', 'Crafting authentic LinkedIn achievement draft...');
    try {
      const res = await fetch('/api/social/generate-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          milestoneTitle,
          milestoneType,
          skillsHighlighted: skills,
          userContext: { name: currentUser.name, organization: currentUser.organization }
        })
      });
      const data = await res.json();
      if (data.success && data.post) {
        const newPost: SocialAchievementPost = {
          id: 'post_' + Date.now(),
          milestoneType,
          title: data.post.title,
          generatedText: data.post.generatedText,
          hashtags: data.post.hashtags || ['#MoES', '#EarthSciences'],
          skillsHighlighted: skills,
          certificateVerificationLink: 'https://capacityconnect.moes.gov.in/verify/MOES-CRED-2026-4892',
          createdAt: 'Just now'
        };
        setSocialPosts(prev => [newPost, ...prev]);
        setActiveSharePost(newPost);
        setIsLinkedInShareModalOpen(true);
        return newPost;
      }
    } catch (err) {
      console.warn('Social post generation fallback');
    }

    const fallbackPost: SocialAchievementPost = {
      id: 'post_' + Date.now(),
      milestoneType,
      title: `${milestoneTitle} Milestone`,
      generatedText: `Proud to share that I have verified my competency in ${skills.join(', ')} on CAPACITY CONNECT (Ministry of Earth Sciences, SIH 2026). Continuous learning is directly bridging into national mission readiness! #MoES #CapacityBuilding #SIH2026`,
      hashtags: ['#MoES', '#CapacityBuilding', '#SIH2026'],
      skillsHighlighted: skills,
      certificateVerificationLink: 'https://capacityconnect.moes.gov.in/verify/MOES-CRED-2026-4892',
      createdAt: 'Just now'
    };
    setSocialPosts(prev => [fallbackPost, ...prev]);
    setActiveSharePost(fallbackPost);
    setIsLinkedInShareModalOpen(true);
    return fallbackPost;
  };

  const openLinkedInShareModal = (post?: SocialAchievementPost) => {
    if (post) {
      setActiveSharePost(post);
    } else if (socialPosts.length > 0) {
      setActiveSharePost(socialPosts[0]);
    }
    setIsLinkedInShareModalOpen(true);
  };

  const closeLinkedInShareModal = () => {
    setIsLinkedInShareModalOpen(false);
  };

  const resetDemoData = () => {
    localStorage.clear();
    setCompetencies(INITIAL_COMPETENCIES);
    setSkillGaps(INITIAL_SKILL_GAPS);
    setRoadmap(INITIAL_ROADMAP);
    setCourses(INITIAL_COURSES);
    setAssessments(INITIAL_ASSESSMENTS);
    setProjects(INITIAL_PROJECTS);
    setKnowledgeDocs(INITIAL_KNOWLEDGE_DOCS);
    setBadges(INITIAL_BADGES);
    setCertificates(INITIAL_CERTIFICATES);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setHeatmapData(INITIAL_HEATMAP);
    setOpportunities(INITIAL_OPPORTUNITIES);
    setApplications(INITIAL_APPLICATIONS);
    setParsedResume(INITIAL_PARSED_RESUME);
    setResumeVersions(INITIAL_RESUME_VERSIONS);
    setCareerReadiness(INITIAL_CAREER_READINESS);
    setSocialPosts(INITIAL_SOCIAL_POSTS);
    setRole('trainee');
    setCurrentUser(DEMO_USERS.trainee);
    setActiveTab('dashboard');
    addToast('info', 'Demo State Reset', 'Fresh baseline state loaded for SIH jury presentation.');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        currentUser,
        setCurrentUser,
        activeTab,
        setActiveTab,
        theme,
        setTheme,
        toggleTheme,
        canGoBack,
        goBack,
        navigationHistory,
        isFaceScannerOpen,
        faceScannerTargetRole,
        openFaceScanner,
        closeFaceScanner,
        registerUserFace,
        registeredFaces,
        isAuthModalOpen,
        authModalMode,
        authModalRole,
        setAuthModalRole,
        openAuthModal,
        closeAuthModal,
        competencies,
        skillGaps,
        roadmap,
        courses,
        assessments,
        projects,
        knowledgeDocs,
        badges,
        certificates,
        auditLogs,
        notifications,
        futureSkills,
        heatmapData,
        impactMetrics,
        digitalTwin,
        orgMetrics,
        trainees,
        activeCourseId,
        setActiveCourseId,
        activeAssessmentId,
        setActiveAssessmentId,
        activeProjectId,
        setActiveProjectId,
        selectedCertificate,
        setSelectedCertificate,
        updateUserProfile,
        addQualification,
        removeQualification,
        addWorkExperience,
        removeWorkExperience,
        updateResearchInterests,
        courseMaterials,
        uploadCourseMaterial,
        deleteCourseMaterial,
        createQuestionnaire,
        pendingApprovals,
        approveUser,
        rejectUser,
        registerNewUser,
        loginAs,
        logout,
        runSkillAnalysis,
        completeLesson,
        submitAssessment,
        submitProject,
        enrollCourse,
        verifyCertificateCode,
        addKnowledgeDoc,
        markNotificationRead,
        markAllNotificationsRead,
        exportCsvReport,
        resetDemoData,
        sessionRemainingSeconds,
        sessionDurationSeconds,
        isSessionWarningOpen,
        isSessionExpiredModalOpen,
        lastProgressSavedAt,
        saveProgress,
        extendSession,
        triggerSessionWarning,
        closeSessionWarning,
        closeSessionExpiredModal,
        // Career, Opportunity & Resume Ecosystem
        opportunities,
        applications,
        parsedResume,
        resumeVersions,
        careerReadiness,
        socialPosts,
        applyToOpportunity,
        uploadAndParseResume,
        tailorResumeForOpportunity,
        createResumeVersion,
        generateSocialMilestonePost,
        matchOpportunity,
        selectedOpportunityForDetail,
        setSelectedOpportunityForDetail,
        activeResumeTargetOpp,
        setActiveResumeTargetOpp,
        isLinkedInShareModalOpen,
        openLinkedInShareModal,
        closeLinkedInShareModal,
        activeSharePost,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
