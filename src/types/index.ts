export type Role = 'trainee' | 'trainer' | 'admin' | 'public';

export type CompetencyLevelName = 'Level 1 — Beginner' | 'Level 2 — Developing' | 'Level 3 — Proficient' | 'Level 4 — Advanced' | 'Level 5 — Expert';

export type PriorityLevel = 'Strong' | 'Developing' | 'High Priority' | 'Critical';

export interface QualificationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  year: string;
  gradeOrCgpa: string;
  wmoAccredited?: boolean;
}

export interface WorkExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  expeditionOrProject?: string;
  achievements: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  department: string;
  designation: string;
  organization: string;
  joinDate: string;
  overallCompetency: number; // percentage e.g. 72
  learningProgress: number; // percentage e.g. 68
  coursesCompleted: number;
  learningHours: number;
  streakDays: number;
  xp: number;
  criticalGapsCount: number;
  faceRegistered?: boolean;
  facePhoto?: string;
  faceRegisteredDate?: string;
  qualifications?: QualificationItem[];
  workExperience?: WorkExperienceItem[];
  researchInterests?: string[];
  skillsList?: { name: string; level: string; verified: boolean }[];
  wmoLicenseNumber?: string;
  status?: 'Active' | 'Pending Approval' | 'Suspended';
}

export interface CompetencyEvidence {
  knowledgeScore: number;
  assessmentScore: number;
  projectScore: number;
  validatedDate: string;
  verifiedBy: string;
}

export interface CompetencyItem {
  id: string;
  name: string;
  category: 'AI & Data' | 'Domain & Research' | 'Engineering' | 'Management' | 'Atmospheric';
  currentLevel: CompetencyLevelName;
  levelNumber: number; // 1 to 5
  currentScore: number; // 0-100
  requiredScore: number; // 0-100
  evidence: CompetencyEvidence;
  lastEvaluated: string;
  history: { date: string; score: number }[];
}

export interface SkillGapItem {
  skill: string;
  category: string;
  current: number; // e.g. 43
  required: number; // e.g. 80
  gap: number; // required - current
  priority: PriorityLevel;
  recommendation: string;
  targetCourseId: string;
}

export interface RoadmapStep {
  id: string;
  order: number;
  title: string;
  type: 'course' | 'assessment' | 'project' | 'validation' | 'certificate';
  status: 'completed' | 'current' | 'locked' | 'recommended';
  duration: string;
  competencyGained: string;
  description: string;
  actionId?: string; // id of course or assessment
}

export interface LessonModule {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'interactive' | 'reading' | 'lab';
  videoUrl?: string;
  content: string;
  keyTakeaways: string[];
  interactivePrompt?: {
    instruction: string;
    starterCode: string;
    solutionKeyword: string;
    explanation: string;
  };
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  title: string;
  type: 'lecture_video' | 'presentation' | 'study_material' | 'dataset';
  format: 'mp4' | 'pdf' | 'pptx' | 'nc' | 'doc' | string;
  url: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  description?: string;
  downloadCount?: number;
  duration?: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  instructorTitle: string;
  instructorAvatar: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  rating: number;
  learnerCount: number;
  skillsGained: string[];
  progress: number; // 0 - 100
  isEnrolled: boolean;
  thumbnailGradient: string;
  badge: string;
  description: string;
  department: string;
  modules: LessonModule[];
  assessmentId?: string;
  projectId?: string;
  materials?: CourseMaterial[];
  isTrainerCurated?: boolean;
  curatedByTrainer?: string;
}

export interface Question {
  id: string;
  text: string;
  type: 'mcq' | 'scenario';
  options: string[];
  correctAnswer: number; // index 0-3
  explanation: string;
  competencyAffected: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface TraineeParticipationRecord {
  traineeId: string;
  traineeName: string;
  avatar: string;
  department: string;
  status: 'Completed' | 'In Progress' | 'Overdue' | 'Not Started';
  score?: number;
  submittedAt?: string;
  competencyUplift?: string;
}

export interface Assessment {
  id: string;
  title: string;
  courseId: string;
  competency: string;
  durationMinutes: number;
  totalQuestions: number;
  passingScore: number;
  questions: Question[];
  completed?: boolean;
  lastScore?: number;
  startDate?: string;
  endDate?: string;
  deadline?: string;
  status?: 'Active' | 'Scheduled' | 'Closed';
  totalEnrolled?: number;
  submissionsCount?: number;
  participatingTrainees?: TraineeParticipationRecord[];
}

export interface PendingUserApproval {
  id: string;
  name: string;
  email: string;
  requestedRole: Role;
  institute: string;
  designation: string;
  qualifications: string;
  appliedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  avatar: string;
}

export interface ProjectRubric {
  criteria: string;
  weight: number; // e.g. 25%
  score?: number; // 0-100
  feedback?: string;
}

export interface Project {
  id: string;
  title: string;
  department: string;
  organizationContext: string;
  scenario: string;
  deliverables: string[];
  datasetName: string;
  datasetSize: string;
  skillsEvaluated: string[];
  rubrics: ProjectRubric[];
  status: 'not_started' | 'in_progress' | 'submitted' | 'evaluated';
  submittedWork?: {
    fileUrl?: string;
    githubLink?: string;
    summary: string;
    submittedAt: string;
  };
  evaluation?: {
    overallScore: number;
    criteriaScores: { [key: string]: number };
    feedback: string;
    evaluatedBy: string;
    evaluatedAt: string;
    competencyImpact: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  citations?: { title: string; docId: string; section: string }[];
  suggestedActions?: { label: string; action: () => void }[];
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  docType?: 'SOP' | 'Manual' | 'Research' | 'Policy' | 'Standard' | 'Best Practice' | string;
  category?: string;
  department?: string;
  author?: string;
  publishedDate?: string;
  tags: string[];
  summary: string;
  content?: string;
  sections?: { title: string; snippet: string }[];
  verifiedBy?: string;
  lastUpdated?: string;
  size?: string;
  downloads?: number;
  downloadCount?: number;
}

export type KnowledgeDoc = KnowledgeDocument;

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'competency' | 'streak' | 'project' | 'assessment';
  unlocked: boolean;
  unlockedDate?: string;
  xpValue: number;
  progressPercent: number;
}

export interface CertificateEvidenceBreakdown {
  assessmentScore: number;
  projectScore: number;
  trainerVerified: string;
}

export interface Certificate {
  id: string;
  certificateId: string;
  title: string;
  competencyName?: string;
  levelAwarded?: string;
  recipientName: string;
  recipientEmail: string;
  recipientRole: string;
  organization: string;
  competencyLevel: string;
  score: number;
  issueDate: string;
  validUntil: string;
  instructorName: string;
  directorName: string;
  skillsCertified: string[];
  verificationCode: string;
  evidenceBreakdown?: CertificateEvidenceBreakdown;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  module: string;
  status: 'Success' | 'Info' | 'Warning';
  ipAddress: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'gap' | 'assessment' | 'course' | 'project' | 'certificate' | 'announcement';
  read: boolean;
  actionRoute?: string;
}

export interface FutureSkillForecast {
  id: string;
  skillName: string;
  domain: string;
  currentCapability: number; // 0-100
  projectedRequirement2027: number; // 0-100
  gapPercent: number;
  urgency: 'Immediate' | 'Medium Term' | 'Strategic Watch';
  growthDriver: string;
  recommendedPath: string[];
  confidenceScore: number;
}

export interface HeatmapCell {
  department: string;
  competency: string;
  level: 'Strong' | 'Moderate' | 'Weak' | 'Critical';
  score: number;
  required: number;
  gap: number;
  employeesAffected: number;
  recommendedCourse: string;
}

export interface TrainingImpactMetric {
  courseName: string;
  department: string;
  enrolledCount: number;
  preTrainingScore: number;
  postTrainingScore: number;
  deltaScore: number;
  practicalApplicationRate: number;
  roiEstimatedHoursSaved: number;
}

// ----------------------------------------------------
// New Organizational Skill & Intelligence Types (SIH 2026)
// ----------------------------------------------------

export interface TrainerMatchItem {
  id: string;
  name: string;
  avatar: string;
  designation: string;
  department: string;
  organization: string;
  expertise: string[];
  experienceYears: number;
  certifications: string[];
  rating: number; // e.g. 4.9
  traineeCount: number;
  trainingPerformanceScore: number; // 0-100 e.g. 96
  availability: 'Immediate' | 'Partial' | 'From Next Week' | 'In Mission';
  matchPercentage: number; // e.g. 96
  matchRationale: string;
}

export interface MissionCompetencyReq {
  name: string;
  category: string;
  requiredLevel: string; // e.g. 'Advanced' | 'Expert'
  minScore: number; // e.g. 80
}

export interface MissionItem {
  id: string;
  code: string;
  name: string;
  category: 'Atmospheric' | 'Oceanographic' | 'Disaster Response' | 'Climate & Cryosphere' | 'Deep Sea';
  description: string;
  leadInstitute: string;
  readinessPercentage: number; // e.g. 78
  totalWorkforceAssigned: number; // e.g. 103
  qualifiedCount: number; // e.g. 68
  needsTrainingCount: number; // e.g. 24
  notQualifiedCount: number; // e.g. 11
  status: 'Critical Preparedness' | 'Deployment Ready' | 'Training Active';
  requiredCompetencies: MissionCompetencyReq[];
  requiredCertifications: string[];
  criticalSkillGaps: string[];
  availableExperts: { id: string; name: string; designation: string; institute: string }[];
  recommendedCourses: string[];
  recommendedTrainers: TrainerMatchItem[];
}

export interface RoleCompetencySpec {
  roleId: string;
  roleTitle: string;
  department: string;
  description: string;
  requiredCompetencies: {
    skillName: string;
    requiredLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    minScore: number;
  }[];
}

export interface CriticalRiskSkill {
  id: string;
  skillName: string;
  category: string;
  domain: string;
  expertCount: number; // e.g. 2
  riskLevel: 'HIGH' | 'CRITICAL' | 'MODERATE';
  impactDescription: string;
  primaryExperts: {
    id: string;
    name: string;
    designation: string;
    institute: string;
    yearsToRetirement?: number;
  }[];
  potentialSuccessors: {
    id: string;
    name: string;
    designation: string;
    currentLevel: string;
    readinessScore: number;
  }[];
  recommendedActions: string[];
  preservationStatus: 'Urgent SOP Capture' | 'Mentorship Underway' | 'Secure Archive';
}

export interface CompetencyPassportSkill {
  skillName: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  score: number;
  status: 'verified' | 'in_progress' | 'gap';
  verifiedDate?: string;
  verifiedBy?: string;
  targetScore?: number;
  recommendation?: string;
}

// ==========================================
// CAREER & INTERNSHIP ECOSYSTEM TYPES
// ==========================================

export type VerificationBadge = 'VERIFIED_GOVT' | 'VERIFIED_PARTNER' | 'COMMUNITY_DEMO';

export type OpportunityCompensation = 'Paid Stipend' | 'Government Fellowship' | 'Research Grant' | 'Unpaid (Mentorship & Experience)';

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  organizationLogo?: string;
  organizationType: 'Ministry Institute' | 'Autonomous Research Centre' | 'Govt Enterprise' | 'Industry Partner' | 'Academic Lab';
  domain: 'Oceanography' | 'Numerical Weather Prediction' | 'AI/ML & Climate Data' | 'Polar Sciences' | 'Remote Sensing & GIS' | 'Deep Ocean Technology';
  location: string;
  workMode: 'Remote' | 'On-Site' | 'Hybrid';
  duration: string;
  compensationType: OpportunityCompensation;
  stipendAmount?: string;
  benefits: string[];
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  minEducation: string;
  verificationBadge: VerificationBadge;
  verificationSource: string;
  verificationDate: string;
  deadline: string;
  openPositions: number;
  appliedCount: number;
  contactEmail: string;
  relatedCourseIds?: string[];
}

export interface OpportunityMatch {
  opportunityId: string;
  overallMatchScore: number; // 0-100
  skillMatchScore: number;
  educationMatchScore: number;
  experienceMatchScore: number;
  interestMatchScore: number;
  matchedSkills: string[];
  developingSkills: string[];
  missingSkills: string[];
  whyMatchedExplanation: string;
  recommendedCoursesToCloseGap: {
    courseId: string;
    title: string;
    skillTarget: string;
  }[];
  eligibilityStatus: 'Highly Eligible' | 'Eligible with Minor Gaps' | 'Requires Prerequisites';
}

export interface ApplicationRecord {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organization: string;
  appliedDate: string;
  status: 'Submitted' | 'Under Review' | 'Interview Scheduled' | 'Accepted' | 'Completed';
  tailoredResumeVersionId?: string;
  matchScoreAtApplication: number;
  feedback?: string;
  stipendAmount?: string;
  domain: string;
}

export interface ExtractedSkill {
  name: string;
  category: string;
  proficiency: 'Strong' | 'Developing' | 'Basic';
  verified: boolean;
  evidence?: string;
}

export interface ParsedResume {
  fullName: string;
  email: string;
  phone?: string;
  summary: string;
  extractedSkills: ExtractedSkill[];
  education: {
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
  }[];
  projects: {
    title: string;
    techStack: string[];
    description: string;
    impact?: string;
  }[];
  experience: {
    role: string;
    organization: string;
    period: string;
    details: string[];
  }[];
  certifications: string[];
  strongSkillsCount: number;
  developingSkillsCount: number;
  missingDomainKeywords: string[];
  resumeQualityScore: number;
  lastParsedAt: string;
}

export interface ResumeVersion {
  id: string;
  title: string;
  targetDomain?: string;
  lastUpdated?: string;
  summary?: string;
  highlightedSkills?: string[];
  selectedProjects?: string[];
  template?: 'Modern Scientific' | 'Minimalist Academic' | 'Industry Technical';
  targetOpportunityId?: string;
  targetRole?: string;
  tailoredSummary?: string;
  skillsToEmphasize?: string[];
  projectBullets?: string[];
  createdAt?: string;
  alignmentScore?: number;
}

export interface SocialAchievementPost {
  id: string;
  milestoneType: 'course_completion' | 'competency_uplift' | 'assessment_mastery' | 'internship_selected';
  title: string;
  generatedText: string;
  hashtags: string[];
  skillsHighlighted: string[];
  certificateVerificationLink?: string;
  createdAt: string;
}

export interface ResumeSkillEvidence {
  name: string;
  category: 'Technical Skills' | 'Domain & Research' | 'Tools & Technologies' | 'Professional & Soft Skills';
  confidence: number;
  evidenceLevel: 'Verified' | 'Demonstrated' | 'Developing';
  evidence: string[];
  provenanceSummary: string;
}

export interface ResumeQualityScore {
  overall: number;
  profileCompleteness: number;
  skillsEvidence: number;
  education: number;
  projects: number;
  experience: number;
  certifications: number;
  atsReadiness: number;
  actionableTips: string[];
}

export interface TargetRoleProfile {
  roleId: string;
  title: string;
  matchScore: number;
  skillsYouHave: string[];
  skillsToDevelop: { name: string; courseRecommendation?: string; courseId?: string }[];
  tailoredSummary: string;
}

export interface EvidenceBackedResume {
  id: string;
  version: string;
  title: string;
  targetRole: string;
  lastModified: string;
  createdAt: string;
  header: {
    fullName: string;
    professionalTitle: string;
    email: string;
    phone: string;
    location: string;
    linkedIn?: string;
    github?: string;
    portfolio?: string;
  };
  summary: string;
  skills: ResumeSkillEvidence[];
  education: QualificationItem[];
  certifications: {
    id: string;
    name: string;
    organization: string;
    issueDate: string;
    certificateId: string;
    verificationCode?: string;
    skillsCertified: string[];
    score?: number;
  }[];
  projects: {
    id: string;
    title: string;
    organizationContext?: string;
    description: string;
    techStack: string[];
    skillsDemonstrated: string[];
    outcome: string;
    highlights: string[];
  }[];
  experience: WorkExperienceItem[];
  achievements: {
    id: string;
    title: string;
    category: string;
    description: string;
    date: string;
  }[];
  sectionOrder: Array<'summary' | 'skills' | 'education' | 'certifications' | 'projects' | 'experience' | 'achievements'>;
  hiddenSections: string[];
  qualityScore: ResumeQualityScore;
}

export interface CareerReadinessIndicator {
  score: number; // 0-100
  level: 'Emerging Scholar' | 'Research Apprentice' | 'Operational Practitioner' | 'Deployment Ready';
  breakdown: {
    courseWork: number;
    assessmentProof: number;
    verifiedSkills: number;
    projectPortfolio: number;
    resumeOptimization: number;
  };
  nextMilestone: string;
  milestoneBenefit: string;
}
