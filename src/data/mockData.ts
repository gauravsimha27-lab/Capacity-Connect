import {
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
  Opportunity,
  OpportunityMatch,
  ApplicationRecord,
  ParsedResume,
  ResumeVersion,
  CareerReadinessIndicator,
  SocialAchievementPost
} from '../types';

export const DEMO_USERS: Record<string, User> = {
  trainee: {
    id: 'usr_trainee_01',
    name: 'Ananya Sharma',
    email: 'trainee@capacityconnect.demo',
    role: 'trainee',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    department: 'Research & Analytics',
    designation: 'Junior Oceanographic Data Analyst',
    organization: 'National Earth & Ocean Research Institute (MoES)',
    joinDate: 'Jan 2025',
    overallCompetency: 72,
    learningProgress: 68,
    coursesCompleted: 8,
    learningHours: 42,
    streakDays: 7,
    xp: 2850,
    criticalGapsCount: 2,
    wmoLicenseNumber: 'WMO-MET-IN-4892',
    qualifications: [
      {
        id: 'qual_01',
        degree: 'M.Sc. Atmospheric Sciences & Meteorology',
        field: 'Physical Oceanography & Numerical Modeling',
        institution: 'Indian Institute of Technology (IIT) Delhi',
        year: '2024',
        gradeOrCgpa: '9.2 CGPA (Gold Medalist)',
        wmoAccredited: true
      },
      {
        id: 'qual_02',
        degree: 'B.Tech Earth & Environmental Sciences',
        field: 'Geospatial Engineering & Hydrography',
        institution: 'Banaras Hindu University (BHU)',
        year: '2022',
        gradeOrCgpa: '8.8 CGPA (First Class with Distinction)',
        wmoAccredited: false
      },
      {
        id: 'qual_03',
        degree: 'WMO Class-I Aeronautical Forecaster Certification',
        field: 'Severe Weather Warning & Terminal Aerodrome Forecasts',
        institution: 'India Meteorological Department (IMD) Training School, Pune',
        year: '2024',
        gradeOrCgpa: 'Certified Grade A',
        wmoAccredited: true
      }
    ],
    workExperience: [
      {
        id: 'exp_01',
        title: 'Junior Oceanographic Data Analyst',
        organization: 'Indian National Centre for Ocean Information Services (INCOIS)',
        period: 'Jan 2025 — Present',
        location: 'Hyderabad, Telangana',
        expeditionOrProject: 'Indian Ocean Argo Autonomous Profiling Mission',
        achievements: [
          'Calibrated real-time salinity and thermohaline sensor data across 35 Indian Ocean Argo floats',
          'Developed automated Python pipeline using Xarray and Cartopy for mixed-layer depth calculations',
          'Supported operational Ocean State Forecast (OSF) bulletins during severe cyclonic disturbance'
        ]
      },
      {
        id: 'exp_02',
        title: 'Polar Science Research Trainee',
        organization: 'National Centre for Polar and Ocean Research (NCPOR)',
        period: 'Nov 2023 — Apr 2024',
        location: 'Bharati Station, Larsemann Hills, Antarctica',
        expeditionOrProject: '43rd Indian Scientific Expedition to Antarctica (ISEA)',
        achievements: [
          'Maintained cryogenic air-sampling spectrometers and recorded surface ozone fluctuations',
          'Processed high-resolution Sentinel-1 SAR imagery to track Fast Ice detachment dynamics'
        ]
      },
      {
        id: 'exp_03',
        title: 'Doppler Radar Operations Intern',
        organization: 'India Meteorological Department (IMD)',
        period: 'May 2022 — Dec 2022',
        location: 'Cyclone Warning Centre, Chennai Coastal Radar Station',
        expeditionOrProject: 'Bay of Bengal Tropical Cyclone Rapid Intensification Program',
        achievements: [
          'Executed S-band Doppler Weather Radar (DWR) volume scans during active monsoon depressions',
          'Implemented velocity de-aliasing algorithms to eliminate range-folding artifacts in radial wind fields'
        ]
      }
    ],
    researchInterests: [
      'Numerical Weather Modeling (WRF-ARW)',
      'Doppler Radar Velocity De-Aliasing',
      'Argo Robotic Float Telemetry',
      'Satellite Sea Surface Salinity',
      'Physics-Informed Neural Networks (PINNs)',
      'Cyclone Genesis & Track Ensemble',
      'Southern Ocean Air-Sea Fluxes'
    ],
    skillsList: [
      { name: 'Python (Xarray, MetPy, Cartopy)', level: 'Advanced', verified: true },
      { name: 'Doppler Radar Reflectivity Interpretation', level: 'Developing', verified: true },
      { name: 'PostGIS Oceanographic Spatial Queries', level: 'Proficient', verified: true },
      { name: 'NetCDF-4 & GRIB2 Data Wrangling', level: 'Advanced', verified: true },
      { name: 'Deep Sea Sonar & Subsea Telemetry', level: 'Beginner', verified: false }
    ]
  },
  trainer: {
    id: 'usr_trainer_01',
    name: 'Dr. Rajesh Menon',
    email: 'trainer@capacityconnect.demo',
    role: 'trainer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Information Technology & AI Division',
    designation: 'Chief Capacity Lead & AI Mentor',
    organization: 'National Earth & Ocean Research Institute (MoES)',
    joinDate: 'Mar 2021',
    overallCompetency: 94,
    learningProgress: 100,
    coursesCompleted: 24,
    learningHours: 320,
    streakDays: 45,
    xp: 14200,
    criticalGapsCount: 0,
    wmoLicenseNumber: 'WMO-INST-IN-1002',
    qualifications: [
      {
        id: 'tqual_01',
        degree: 'Ph.D. in Computational Ocean Dynamics',
        field: 'Coupled Ocean-Atmosphere High Performance Computing',
        institution: 'Indian Institute of Science (IISc) Bangalore',
        year: '2012',
        gradeOrCgpa: 'Distinguished Thesis Award',
        wmoAccredited: true
      }
    ],
    workExperience: [
      {
        id: 'texp_01',
        title: 'Lead Scientific Officer & WMO Master Trainer',
        organization: 'Ministry of Earth Sciences / IMD Training Academy',
        period: '2016 — Present',
        location: 'New Delhi / Pune',
        achievements: [
          'Trained over 450 Class-I Meteorologists and Ocean Analysts across South Asian basin',
          'Authored National Standard Operating Procedures (SOPs) for Doppler Radar Network operations'
        ]
      }
    ],
    researchInterests: [
      'High-Performance Supercomputing (Pratyush & Mihir Clusters)',
      '4D-Var Data Assimilation',
      'Sub-Seasonal to Seasonal (S2S) Prediction'
    ]
  },
  admin: {
    id: 'usr_admin_01',
    name: 'Dr. Priya Nair',
    email: 'admin@capacityconnect.demo',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    department: 'Executive Capacity & HR Directorate',
    designation: 'Director of Digital Capacity Building',
    organization: 'Ministry of Earth Sciences (MoES HQ)',
    joinDate: 'Aug 2019',
    overallCompetency: 96,
    learningProgress: 98,
    coursesCompleted: 30,
    learningHours: 450,
    streakDays: 60,
    xp: 21000,
    criticalGapsCount: 0,
  }
};

export const INITIAL_ORG_METRICS = {
  overallOrgScore: 74,
  totalEmployees: 1240,
  activeLearners: 864,
  criticalGapsCount: 18,
  competencyUpliftAverage: 14.8,
};

export const INITIAL_TRAINEES: User[] = [
  DEMO_USERS.trainee,
  {
    id: 'usr_trainee_02',
    name: 'Rahul Menon',
    email: 'rahul.m@incois.gov.in',
    role: 'trainee',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    department: 'Research & Analytics',
    designation: 'Atmospheric Data Scientist',
    organization: 'Indian National Centre for Ocean Information Services (INCOIS)',
    joinDate: 'Nov 2024',
    overallCompetency: 78,
    learningProgress: 75,
    coursesCompleted: 11,
    learningHours: 56,
    streakDays: 14,
    xp: 3400,
    criticalGapsCount: 1,
  },
  {
    id: 'usr_trainee_03',
    name: 'Meera Shah',
    email: 'meera.s@imd.gov.in',
    role: 'trainee',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    department: 'Information Technology & AI Division',
    designation: 'Meteorological AI Specialist',
    organization: 'India Meteorological Department (IMD)',
    joinDate: 'Jul 2024',
    overallCompetency: 84,
    learningProgress: 88,
    coursesCompleted: 14,
    learningHours: 72,
    streakDays: 21,
    xp: 4900,
    criticalGapsCount: 0,
  },
  {
    id: 'usr_trainee_04',
    name: 'Arjun Rao',
    email: 'arjun.r@niot.res.in',
    role: 'trainee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    department: 'Operations & Deep Ocean Mission',
    designation: 'Ocean Instrumentation Engineer',
    organization: 'National Institute of Ocean Technology (NIOT)',
    joinDate: 'Mar 2024',
    overallCompetency: 76,
    learningProgress: 80,
    coursesCompleted: 9,
    learningHours: 48,
    streakDays: 9,
    xp: 3100,
    criticalGapsCount: 2,
  },
  {
    id: 'usr_trainee_05',
    name: 'Pooja Hegde',
    email: 'pooja.h@ncpor.res.in',
    role: 'trainee',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    department: 'Research & Analytics',
    designation: 'Polar Glaciology Analyst',
    organization: 'National Centre for Polar and Ocean Research (NCPOR)',
    joinDate: 'Dec 2024',
    overallCompetency: 89,
    learningProgress: 94,
    coursesCompleted: 16,
    learningHours: 85,
    streakDays: 30,
    xp: 6200,
    criticalGapsCount: 0,
  }
];

export const INITIAL_COMPETENCIES: CompetencyItem[] = [
  {
    id: 'comp_python',
    name: 'Python for Ocean & Climate Data',
    category: 'AI & Data',
    currentLevel: 'Level 4 — Advanced',
    levelNumber: 4,
    currentScore: 82,
    requiredScore: 90,
    evidence: {
      knowledgeScore: 85,
      assessmentScore: 82,
      projectScore: 80,
      validatedDate: '2026-02-15',
      verifiedBy: 'Dr. Rajesh Menon (Trainer)'
    },
    lastEvaluated: 'Feb 15, 2026',
    history: [
      { date: '2025-10', score: 65 },
      { date: '2025-12', score: 74 },
      { date: '2026-02', score: 82 }
    ]
  },
  {
    id: 'comp_sql',
    name: 'SQL & Geospatial Database Queries',
    category: 'AI & Data',
    currentLevel: 'Level 2 — Developing',
    levelNumber: 2,
    currentScore: 43,
    requiredScore: 80,
    evidence: {
      knowledgeScore: 50,
      assessmentScore: 42,
      projectScore: 38,
      validatedDate: '2026-01-10',
      verifiedBy: 'System Diagnostic Baseline'
    },
    lastEvaluated: 'Jan 10, 2026',
    history: [
      { date: '2025-10', score: 35 },
      { date: '2025-12', score: 40 },
      { date: '2026-01', score: 43 }
    ]
  },
  {
    id: 'comp_stats',
    name: 'Statistical Modeling & Time Series',
    category: 'Domain & Research',
    currentLevel: 'Level 3 — Proficient',
    levelNumber: 3,
    currentScore: 73,
    requiredScore: 80,
    evidence: {
      knowledgeScore: 78,
      assessmentScore: 72,
      projectScore: 70,
      validatedDate: '2026-02-01',
      verifiedBy: 'Dr. Rajesh Menon'
    },
    lastEvaluated: 'Feb 01, 2026',
    history: [
      { date: '2025-10', score: 60 },
      { date: '2025-12', score: 68 },
      { date: '2026-02', score: 73 }
    ]
  },
  {
    id: 'comp_ml',
    name: 'Machine Learning & Predictive Forecasting',
    category: 'AI & Data',
    currentLevel: 'Level 2 — Developing',
    levelNumber: 2,
    currentScore: 61,
    requiredScore: 75,
    evidence: {
      knowledgeScore: 66,
      assessmentScore: 60,
      projectScore: 58,
      validatedDate: '2026-01-20',
      verifiedBy: 'System Diagnostic'
    },
    lastEvaluated: 'Jan 20, 2026',
    history: [
      { date: '2025-10', score: 45 },
      { date: '2025-12', score: 55 },
      { date: '2026-01', score: 61 }
    ]
  },
  {
    id: 'comp_vis',
    name: 'Geospatial Visualization & Dashboards',
    category: 'Domain & Research',
    currentLevel: 'Level 3 — Proficient',
    levelNumber: 3,
    currentScore: 75,
    requiredScore: 70,
    evidence: {
      knowledgeScore: 76,
      assessmentScore: 74,
      projectScore: 75,
      validatedDate: '2026-02-18',
      verifiedBy: 'MoES Evaluation Panel'
    },
    lastEvaluated: 'Feb 18, 2026',
    history: [
      { date: '2025-10', score: 62 },
      { date: '2025-12', score: 70 },
      { date: '2026-02', score: 75 }
    ]
  },
  {
    id: 'comp_remote_sensing',
    name: 'Satellite Remote Sensing & GIS',
    category: 'Atmospheric',
    currentLevel: 'Level 2 — Developing',
    levelNumber: 2,
    currentScore: 52,
    requiredScore: 85,
    evidence: {
      knowledgeScore: 55,
      assessmentScore: 50,
      projectScore: 50,
      validatedDate: '2026-01-25',
      verifiedBy: 'Dr. Rajesh Menon'
    },
    lastEvaluated: 'Jan 25, 2026',
    history: [
      { date: '2025-10', score: 40 },
      { date: '2025-12', score: 48 },
      { date: '2026-01', score: 52 }
    ]
  }
];

export const INITIAL_SKILL_GAPS: SkillGapItem[] = [
  {
    skill: 'SQL & Geospatial Queries',
    category: 'AI & Data',
    current: 43,
    required: 80,
    gap: 37,
    priority: 'Critical',
    recommendation: 'Your highest priority competency gap is SQL for Oceanographic Datasets. We recommend starting SQL Fundamentals for Earth Scientists, followed by the Ocean Data Analysis practical project.',
    targetCourseId: 'course_sql_01'
  },
  {
    skill: 'Satellite Remote Sensing',
    category: 'Atmospheric & Space',
    current: 52,
    required: 85,
    gap: 33,
    priority: 'Critical',
    recommendation: 'Complete INSAT-3D & Sentinel Satellite Data Processing modules to handle high-frequency coastal telemetry streams.',
    targetCourseId: 'course_remote_01'
  },
  {
    skill: 'Machine Learning Foundations',
    category: 'AI & Data',
    current: 61,
    required: 75,
    gap: 14,
    priority: 'High Priority',
    recommendation: 'Focus on time-series anomaly detection for Argo float salinity and temperature sensor drift.',
    targetCourseId: 'course_ml_01'
  },
  {
    skill: 'Python for Ocean Science',
    category: 'AI & Data',
    current: 82,
    required: 90,
    gap: 8,
    priority: 'Developing',
    recommendation: 'Refine multi-threaded NetCDF4 and XArray processing pipelines.',
    targetCourseId: 'course_python_01'
  },
  {
    skill: 'Statistical Modeling',
    category: 'Domain & Research',
    current: 73,
    required: 80,
    gap: 7,
    priority: 'Developing',
    recommendation: 'Review Bayesian multivariate regressions for monsoon precipitation indices.',
    targetCourseId: 'course_stats_01'
  },
  {
    skill: 'Geospatial Visualization',
    category: 'Domain & Research',
    current: 75,
    required: 70,
    gap: -5,
    priority: 'Strong',
    recommendation: 'Competency meets and exceeds role threshold. Ready to mentor peer cohort.',
    targetCourseId: 'course_vis_01'
  }
];

export const INITIAL_ROADMAP: RoadmapStep[] = [
  {
    id: 'step_1',
    order: 1,
    title: 'SQL Fundamentals for Earth Scientists',
    type: 'course',
    status: 'current',
    duration: '4.5 Hours',
    competencyGained: 'SQL & Geospatial Database Queries (+25 pts)',
    description: 'Master relational schema designs, ocean observation tables, joins, and spatial windowing functions.',
    actionId: 'course_sql_01'
  },
  {
    id: 'step_2',
    order: 2,
    title: 'SQL Competency Benchmark Assessment',
    type: 'assessment',
    status: 'recommended',
    duration: '25 Mins',
    competencyGained: 'Verified Assessment Score (+15 pts)',
    description: 'Test your understanding of complex joins, aggregate filters, and spatial geo-indexes.',
    actionId: 'assess_sql_01'
  },
  {
    id: 'step_3',
    order: 3,
    title: 'Ocean Data Analysis & Buoy Telemetry Project',
    type: 'project',
    status: 'recommended',
    duration: '6 Hours',
    competencyGained: 'Practical Competency Validation (+20 pts)',
    description: 'Clean, query, and synthesize 100,000+ Argo Float oceanographic telemetry data rows to extract thermocline shifts.',
    actionId: 'proj_ocean_01'
  },
  {
    id: 'step_4',
    order: 4,
    title: 'Advanced Machine Learning for Earth Observation',
    type: 'course',
    status: 'locked',
    duration: '8.0 Hours',
    competencyGained: 'ML & Predictive Modeling (+18 pts)',
    description: 'Apply deep neural networks and XGBoost on historical monsoon and ocean surface anomaly data.',
    actionId: 'course_ml_01'
  },
  {
    id: 'step_5',
    order: 5,
    title: 'Final MoES Competency Validation & Certification',
    type: 'certificate',
    status: 'locked',
    duration: 'Formal Review',
    competencyGained: 'Level 3 / 4 Certified Competency Credentials',
    description: 'Automatic verification and issue of MoES Digital Capability Credential with anti-tamper verification hash.',
    actionId: 'cert_moes_01'
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course_sql_01',
    title: 'SQL Fundamentals & Geospatial Queries for Ocean Data',
    category: 'Data Science & SQL',
    instructor: 'Dr. Rajesh Menon',
    instructorTitle: 'Principal Data Architect, MoES',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    level: 'Beginner',
    duration: '4h 30m',
    rating: 4.9,
    learnerCount: 384,
    skillsGained: ['SQL', 'PostGIS', 'Oceanographic Indexing', 'Time-Series Queries', 'Window Functions'],
    progress: 25,
    isEnrolled: true,
    isTrainerCurated: true,
    curatedByTrainer: 'Dr. Rajesh Menon (Lead Faculty)',
    thumbnailGradient: 'from-blue-600 to-indigo-800',
    badge: 'Recommended for Gap',
    description: 'A purpose-built course tailored specifically for Ministry of Earth Sciences researchers. Learn relational queries, NetCDF table staging, Argo buoy coordinate queries, and spatial joins.',
    department: 'Research & Analytics',
    assessmentId: 'assess_sql_01',
    projectId: 'proj_ocean_01',
    modules: [
      {
        id: 'mod_1',
        title: 'Module 1: Relational Architecture in Earth Observation',
        duration: '25 min',
        completed: true,
        type: 'video',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        content: `### Welcome to MoES Relational Data Architecture
In the Ministry of Earth Sciences, our observation networks ingest millions of time-series records per hour from Indian Ocean buoys, coastal radars, and AWS weather stations.

#### Key Principles Covered:
1. **Normalized Table Structures**: Separating spatial coordinates, instrument telemetry metadata, and physical parameters (salinity, sea surface temperature, dissolved oxygen).
2. **Primary & Foreign Keys**: Ensuring referential integrity between buoy deployments and continuous sensor logs.
3. **Data Integrity & Imputation**: Handling sensor dropouts and null flags in high-sea observational arrays.`,
        keyTakeaways: [
          'Relational tables isolate station identifiers from high-frequency time series readings',
          'Coordinate indexing using EPSG:4326 standardizes ocean spatial queries',
          'Handling sensor null flags is required before running multivariate aggregations'
        ]
      },
      {
        id: 'mod_2',
        title: 'Module 2: Advanced JOINs & Ocean Station Aggregation',
        duration: '45 min',
        completed: false,
        type: 'interactive',
        content: `### Querying Multi-Table Oceanographic Data
When analyzing marine heatwaves, analysts must combine buoy telemetry (\`ocean_telemetry\`) with station metadata (\`stations\`) and calibration logs.

#### Syntax Guide:
\`\`\`sql
SELECT 
    s.station_id,
    s.location_name,
    AVG(t.sea_surface_temp) as avg_sst,
    MAX(t.salinity_psu) as max_salinity
FROM stations s
INNER JOIN ocean_telemetry t ON s.station_id = t.station_id
WHERE t.recorded_at >= '2026-01-01'
GROUP BY s.station_id, s.location_name
HAVING AVG(t.sea_surface_temp) > 28.5;
\`\`\`

Interactive Lesson Goal: Connect sensor tables to compute 7-day rolling sea surface temperature anomalies!`,
        keyTakeaways: [
          'INNER JOIN filters stations with verified active telemetry packets',
          'GROUP BY enables spatial aggregation by coastal zones and deep sea coordinates',
          'HAVING clauses filter aggregated anomaly thresholds across specific depth layers'
        ],
        interactivePrompt: {
          instruction: 'Write a query to SELECT station_id and calculate the AVERAGE salinity from `ocean_telemetry` grouped by station_id where sea_surface_temp is greater than 28.0.',
          starterCode: '-- Type your SQL query here\nSELECT station_id, AVG(salinity_psu) AS avg_salinity\nFROM ocean_telemetry\nWHERE sea_surface_temp > 28.0\nGROUP BY station_id;',
          solutionKeyword: 'GROUP BY',
          explanation: 'Grouping by station_id allows the calculation of the aggregate mean salinity per unique ocean station.'
        }
      },
      {
        id: 'mod_3',
        title: 'Module 3: Geospatial Window Functions & Thermocline Tracking',
        duration: '50 min',
        completed: false,
        type: 'reading',
        content: `### Spatial Window Functions
Window functions (\`OVER (PARTITION BY ... ORDER BY ...)\`) allow earth science researchers to calculate depth gradient deltas without expensive self-joins.

\`\`\`sql
SELECT 
    station_id,
    depth_meters,
    temperature_celsius,
    temperature_celsius - LAG(temperature_celsius, 1) OVER (
        PARTITION BY station_id 
        ORDER BY depth_meters ASC
    ) as vertical_temp_gradient
FROM ctd_casts;
\`\`\`

When the gradient exceeds -0.05°C/meter, we identify the permanent ocean thermocline layer.`,
        keyTakeaways: [
          'LAG/LEAD functions compute vertical and temporal gradients seamlessly',
          'PARTITION BY maintains station isolation while processing millions of depth slices',
          'PostGIS ST_DWithin accelerates coastal proximity queries by 400%'
        ]
      },
      {
        id: 'mod_4',
        title: 'Module 4: Practical Laboratory — SQL Pipeline Setup',
        duration: '60 min',
        completed: false,
        type: 'lab',
        content: `### Hands-on Environment
In this lab, you will configure a sandbox database with INCOIS sample buoy data. You will test indexing strategies to reduce query latency on a 500,000-row NetCDF extract from 12 seconds to under 85 milliseconds.`,
        keyTakeaways: [
          'B-Tree and BRIN indexes for time-series timestamps dramatically reduce query cost',
          'Prepared statements prevent database connection saturation during cyclone alert broadcasts'
        ]
      }
    ]
  },
  {
    id: 'course_remote_01',
    title: 'Satellite Remote Sensing & GIS with INSAT-3D & Sentinel',
    category: 'Atmospheric & Space',
    instructor: 'Dr. Sunita Das',
    instructorTitle: 'Senior Scientist, Atmospheric Sciences',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    level: 'Intermediate',
    duration: '6h 15m',
    rating: 4.8,
    learnerCount: 290,
    skillsGained: ['Remote Sensing', 'INSAT-3D', 'QGIS', 'Raster Processing', 'Cloud Masking'],
    progress: 0,
    isEnrolled: false,
    thumbnailGradient: 'from-cyan-600 to-teal-800',
    badge: 'Critical Gap',
    description: 'Learn hyperspectral and thermal infrared imagery processing from INSAT-3D and Sentinel-3 satellites for cyclonic tracking and ocean chlorophyll-a estimates.',
    department: 'Atmospheric Sciences',
    modules: []
  },
  {
    id: 'course_ml_01',
    title: 'Applied Machine Learning for Climate & Extreme Weather Forecasting',
    category: 'AI & Machine Learning',
    instructor: 'Dr. Rajesh Menon',
    instructorTitle: 'Principal Data Architect, MoES',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    level: 'Intermediate',
    duration: '8h 00m',
    rating: 4.95,
    learnerCount: 512,
    skillsGained: ['Python', 'PyTorch', 'Extreme Weather ML', 'XGBoost', 'Physics-Informed Neural Networks'],
    progress: 10,
    isEnrolled: true,
    thumbnailGradient: 'from-indigo-600 to-purple-800',
    badge: 'Trending AI',
    description: 'Train deep learning architectures and physics-guided surrogate models for precipitation nowcasting, sea surface temperature anomaly prediction, and extreme storm surge forecasts.',
    department: 'Information Technology & AI Division',
    modules: []
  },
  {
    id: 'course_python_01',
    title: 'High-Performance Python for Earth Data: Xarray, Dask & NetCDF',
    category: 'Programming & Data',
    instructor: 'Vivek Sen',
    instructorTitle: 'Lead Scientific Software Engineer',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    level: 'Advanced',
    duration: '5h 45m',
    rating: 4.9,
    learnerCount: 410,
    skillsGained: ['Python', 'Xarray', 'Dask', 'Parallel Computing', 'NetCDF4'],
    progress: 80,
    isEnrolled: true,
    thumbnailGradient: 'from-emerald-600 to-teal-900',
    badge: 'Certified Path',
    description: 'Scale Python scientific pipelines to gigabytes of gridded multidimensional climate model arrays using parallel Dask clusters.',
    department: 'Research & Analytics',
    modules: []
  },
  {
    id: 'course_deep_ocean_01',
    title: 'Deep Ocean Mission: Autonomous Submersible Telemetry & Sonar AI',
    category: 'Engineering & Ocean Tech',
    instructor: 'Dr. Arjun Rao',
    instructorTitle: 'Chief Ocean Technologist, NIOT',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    level: 'Advanced',
    duration: '7h 10m',
    rating: 4.88,
    learnerCount: 195,
    skillsGained: ['Deep Ocean Tech', 'Sonar AI', 'Acoustic Processing', 'Benthic Mapping'],
    progress: 0,
    isEnrolled: false,
    thumbnailGradient: 'from-slate-800 to-blue-950',
    badge: 'MoES Priority',
    description: 'Technical framework and signal analysis for autonomous underwater vehicles (AUV) and deep-sea mineral resource acoustic surveys.',
    department: 'Operations',
    modules: []
  },
  {
    id: 'course_governance_01',
    title: 'Digital Governance, Cyber Defense & Critical Earth Data Infrastructure',
    category: 'Cybersecurity & Governance',
    instructor: 'Meera Shah',
    instructorTitle: 'CISO & Governance Specialist',
    instructorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    level: 'All Levels',
    duration: '3h 30m',
    rating: 4.75,
    learnerCount: 650,
    skillsGained: ['Cybersecurity', 'Critical Infrastructure', 'Data Privacy', 'Zero Trust'],
    progress: 100,
    isEnrolled: true,
    thumbnailGradient: 'from-amber-600 to-orange-800',
    badge: 'Mandatory MoES',
    description: 'National guidelines and ISO 27001 standards for protecting meteorological dissemination networks and early warning tsunami gateways.',
    department: 'Administration',
    modules: []
  }
];

export const INITIAL_ASSESSMENTS: Record<string, Assessment> = {
  assess_sql_01: {
    id: 'assess_sql_01',
    title: 'SQL & Geospatial Queries Competency Benchmark',
    courseId: 'course_sql_01',
    competency: 'SQL & Geospatial Database Queries',
    durationMinutes: 15,
    totalQuestions: 5,
    passingScore: 75,
    completed: false,
    startDate: '2026-09-01T00:00:00Z',
    endDate: '2026-09-18T23:59:59Z',
    deadline: 'Sep 18, 2026 • 23:59 IST',
    status: 'Active',
    totalEnrolled: 42,
    submissionsCount: 31,
    participatingTrainees: [
      {
        traineeId: 'usr_trainee_01',
        traineeName: 'Ananya Sharma',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'Research & Analytics (INCOIS)',
        status: 'Completed',
        score: 88,
        submittedAt: 'Sep 4, 2026',
        competencyUplift: '+16% Bloom Application'
      },
      {
        traineeId: 'usr_trainee_02',
        traineeName: 'Suresh Raina',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'Atmospheric Sciences (IMD)',
        status: 'Completed',
        score: 92,
        submittedAt: 'Sep 5, 2026',
        competencyUplift: '+20% Advanced'
      },
      {
        traineeId: 'usr_trainee_03',
        traineeName: 'Pooja Iyer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        department: 'Polar Research (NCPOR)',
        status: 'In Progress',
        score: undefined,
        submittedAt: undefined,
        competencyUplift: 'Pending'
      },
      {
        traineeId: 'usr_trainee_04',
        traineeName: 'Manish Verma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Deep Sea Mission (NIOT)',
        status: 'Overdue',
        score: undefined,
        submittedAt: undefined,
        competencyUplift: 'Action Needed'
      }
    ],
    questions: [
      {
        id: 'q1',
        text: 'In an oceanographic database storing CTD (Conductivity, Temperature, Depth) casts, which SQL clause is best suited to find only those ocean stations where the maximum recorded depth exceeds 2,500 meters?',
        type: 'mcq',
        options: [
          'WHERE MAX(depth_meters) > 2500',
          'HAVING MAX(depth_meters) > 2500 combined with GROUP BY station_id',
          'ORDER BY depth_meters > 2500',
          'PARTITION BY depth_meters WHERE depth_meters > 2500'
        ],
        correctAnswer: 1,
        explanation: 'Aggregate functions like MAX() must be filtered using the HAVING clause after data is grouped by the entity (station_id), since WHERE filters rows before aggregation.',
        competencyAffected: 'SQL Aggregate Filtering',
        difficulty: 'Intermediate'
      },
      {
        id: 'q2',
        text: 'You need to compute the 7-day rolling average of Sea Surface Temperature (SST) for each buoy without eliminating individual daily observation rows. Which SQL pattern achieves this?',
        type: 'mcq',
        options: [
          'AVG(sst) OVER (PARTITION BY buoy_id ORDER BY record_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)',
          'GROUP BY buoy_id, record_date HAVING COUNT(*) <= 7',
          'INNER JOIN telemetry t ON t.date BETWEEN date - 7 AND date',
          'CROSS APPLY (SELECT AVG(sst) FROM telemetry)'
        ],
        correctAnswer: 0,
        explanation: 'Window functions with OVER (PARTITION BY ... ORDER BY ... ROWS BETWEEN ...) calculate rolling moving averages over sliding frames while keeping row-level granularity intact.',
        competencyAffected: 'Window Functions & Time-Series',
        difficulty: 'Advanced'
      },
      {
        id: 'q3',
        text: 'Scenario: Indian Ocean Tsunami Warning Center receives 10,000 seismic sensor readings per second. Which database indexing structure is optimal for queries fetching the latest timestamped telemetry?',
        type: 'scenario',
        options: [
          'Hash Index on sensor serial numbers',
          'B-Tree composite index on (station_id, timestamp DESC)',
          'No index to speed up raw INSERT speeds',
          'Full-text search inverted index'
        ],
        correctAnswer: 1,
        explanation: 'A composite B-Tree index on (station_id, timestamp DESC) allows sub-millisecond retrieval of the most recent reading for any specific station.',
        competencyAffected: 'Database Indexing & Performance',
        difficulty: 'Advanced'
      },
      {
        id: 'q4',
        text: 'What is the primary operational difference between INNER JOIN and LEFT OUTER JOIN when combining station metadata with sensor logs?',
        type: 'mcq',
        options: [
          'INNER JOIN returns all stations even if they have produced 0 telemetry records',
          'LEFT OUTER JOIN keeps all stations in the result, placing NULLs for stations with no telemetry packets',
          'LEFT JOIN is 100x faster than INNER JOIN in PostgreSQL',
          'INNER JOIN deletes unmatched records from the underlying table'
        ],
        correctAnswer: 1,
        explanation: 'LEFT OUTER JOIN guarantees that all rows from the left table (stations) are retained, identifying dormant or disconnected sensors with NULL values.',
        competencyAffected: 'Relational Integrity & Joins',
        difficulty: 'Beginner'
      },
      {
        id: 'q5',
        text: 'Which spatial SQL query finds all ocean observation buoys located within 50 nautical miles (~92.6 km) of the Andaman & Nicobar seismic trench line using PostGIS?',
        type: 'mcq',
        options: [
          'ST_Distance(buoy.geom, trench.geom) < 92600',
          'ST_DWithin(buoy.geom::geography, trench.geom::geography, 92600)',
          'ST_Contains(buoy.geom, 92600)',
          'ST_Intersects(buoy.geom, trench.geom) = TRUE'
        ],
        correctAnswer: 1,
        explanation: 'ST_DWithin with geography data type computes geodesic distance on the Earth spheroid in meters efficiently utilizing spatial R-Tree GiST indexes.',
        competencyAffected: 'PostGIS & Spatial SQL',
        difficulty: 'Advanced'
      }
    ]
  }
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_ocean_01',
    title: 'Practical Project: Indian Ocean Argo Buoy Telemetry & Thermocline Dynamics',
    department: 'Research & Analytics (MoES / INCOIS)',
    organizationContext: 'National Earth & Ocean Research Institute (NEORI)',
    scenario: 'You are tasked with processing a live telemetry snapshot containing 120,000 oceanographic profile observations from the Bay of Bengal and Arabian Sea. You must write an end-to-end data pipeline in SQL/Python to cleanse erroneous spikes, compute depth-stratified salinity gradients, calculate the mixed layer depth (MLD), and visualize thermocline variability for climate risk reports.',
    deliverables: [
      'SQL Staging script with appropriate indexing & constraint validations',
      'Anomaly detection script identifying conductivity sensor drift (> 0.05 PSU/month)',
      'Thermocline gradient summary table grouped by Latitude-Longitude 1-degree ocean grid bins',
      'Executive technical memo (300 words) summarizing coastal upwelling indicators'
    ],
    datasetName: 'moes_argo_bay_of_bengal_2026_q1.parquet / .csv',
    datasetSize: '48.2 MB (124,500 observation rows, 14 sensor channels)',
    skillsEvaluated: [
      'Data Cleaning & Quality Flags',
      'SQL Joins & Window Aggregations',
      'Oceanographic Interpretation',
      'Statistical Gradient Analysis',
      'Reproducible Documentation'
    ],
    rubrics: [
      { criteria: 'Data Cleaning & Outlier Mitigation', weight: 25 },
      { criteria: 'Advanced SQL Query Architecture & Indexing', weight: 30 },
      { criteria: 'Statistical Gradient Accuracy', weight: 25 },
      { criteria: 'Oceanographic Domain Interpretation', weight: 20 }
    ],
    status: 'not_started'
  }
];

export const INITIAL_KNOWLEDGE_DOCS: KnowledgeDocument[] = [
  {
    id: 'doc_sop_01',
    title: 'SOP-MOES-2026-08: Standard Operating Procedure for Argo Float Sensor Calibration & NetCDF Staging',
    docType: 'SOP',
    department: 'Research & Analytics',
    tags: ['Argo Float', 'Calibration', 'NetCDF', 'Quality Control', 'INCOIS'],
    summary: 'Official protocol for calibrating SeaBird CTD salinity sensors, applying Real-Time Quality Control (RTQC) flags, and publishing compliant NetCDF-4 files to the national earth data portal.',
    content: `# SOP-MOES-2026-08: Standard Operating Procedure for Argo Float Sensor Calibration

## 1. Purpose & Scope
This Standard Operating Procedure (SOP) defines the mandatory steps for ingesting, validating, and staging ocean temperature-salinity profile data collected by autonomous profiling floats deployed by the Ministry of Earth Sciences across the Northern Indian Ocean.

## 2. Ingestion & Quality Control (QC) Flags
All raw telemetry packets received via Iridium satellite gateway must be processed within 120 minutes of surfacing.
- **Flag 1 (Good Data)**: Measurement within physical climatology thresholds (-2.0°C to 35.0°C SST, 0 to 42 PSU salinity).
- **Flag 2 (Probably Good)**: Minor gradient anomaly verified against adjacent climatological profiles.
- **Flag 3 (Bad Data / Correctable)**: Known sensor bio-fouling or pressure sensor zero-drift. Apply delayed-mode thermal lag correction.
- **Flag 4 (Bad Data / Irrecoverable)**: Total sensor failure or inverted salinity profiles.

## 3. Database Ingestion Protocols
SQL tables must record both raw sensor readings (\`val_raw\`) and calibrated readings (\`val_calibrated\`) with the corresponding operator or pipeline ID.`,
    sections: [
      {
        title: 'Section 2.1 — RTQC Climatology Limits',
        snippet: 'Defines acceptable boundaries: Sea Surface Temp -2.0°C to 35.0°C, Salinity 0.0 to 42.0 PSU, Pressure 0 to 6000 dbar.'
      },
      {
        title: 'Section 3.4 — SQL Staging Constraints',
        snippet: 'Mandates table level foreign key validation to prevent orphan observation packets during Iridium satellite handshake latency.'
      }
    ],
    verifiedBy: 'Dr. Priya Nair (Director of Digital Capacity)',
    lastUpdated: 'Jan 15, 2026',
    size: '1.4 MB',
    downloads: 342
  },
  {
    id: 'doc_policy_02',
    title: 'National Early Warning Protocol & Cyclone Telemetry Dissemination Manual (2026 Edition)',
    docType: 'Manual',
    department: 'Atmospheric Sciences',
    tags: ['Cyclone Alert', 'IMD', 'Dissemination', 'API Gateway', 'SOP'],
    summary: 'Comprehensive operational manual detailing radar ingest, numerical weather model ensembles, and multi-agency broadcast protocols during Arabian Sea and Bay of Bengal cyclonic events.',
    content: `# National Early Warning Protocol & Cyclone Telemetry Dissemination Manual

## 1. Early Warning Dissemination Architecture
During severe cyclonic storms (wind speeds > 48 knots), the data pipeline switches to Priority Tier-1 High Availability Mode.

### 1.1 Ingest Frequency
- Doppler Weather Radars (DWR): 10-minute volume scan cycle.
- High-Resolution Rapid Refresh (HRRR) Numerical Model runs: Hourly updates.
- Automated Coastal Tide Gauges: 1-minute real-time telemetry streaming via LoRaWAN and 4G/Satellite backup.`,
    sections: [
      {
        title: 'Section 1.2 — API Latency SLA',
        snippet: 'Dissemination API must deliver cyclone track forecast vectors to state disaster management authorities within 180 seconds of model convergence.'
      }
    ],
    verifiedBy: 'MoES Scientific Advisory Board',
    lastUpdated: 'Feb 02, 2026',
    size: '3.8 MB',
    downloads: 512
  },
  {
    id: 'doc_research_03',
    title: 'MoES Technical Brief: Deep Ocean Mission Benthic Acoustic Mapping Standards',
    docType: 'Research',
    department: 'Operations',
    tags: ['Deep Ocean', 'Benthic Mapping', 'NIOT', 'Submersible', 'Acoustics'],
    summary: 'Research and technical specifications for multibeam echosounder data processing in the Central Indian Ocean Basin polymetallic nodule exploration zones.',
    content: `# MoES Technical Brief: Deep Ocean Mission Benthic Acoustic Mapping Standards

## 1. High-Resolution Bathymetry Workflow
Processing of 12 kHz deep-water multibeam sonar arrays requires systematic sound velocity profiling (SVP) every 6 hours to correct for seawater density and thermal stratification.`,
    sections: [
      {
        title: 'Section 4 — Sonar Noise Filtration',
        snippet: 'Applies automated CUBE (Combined Uncertainty and Bathymetry Estimator) algorithms to filter water-column fish school scatter.'
      }
    ],
    verifiedBy: 'Dr. Arjun Rao',
    lastUpdated: 'Jan 28, 2026',
    size: '2.1 MB',
    downloads: 218
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge_sql',
    name: 'SQL Explorer',
    description: 'Master relational queries and spatial joins for oceanographic datasets.',
    icon: 'Database',
    category: 'competency',
    unlocked: false,
    xpValue: 250,
    progressPercent: 60
  },
  {
    id: 'badge_project',
    name: 'Project Practitioner',
    description: 'Successfully complete and pass a practical MoES scientific project with AI evaluation.',
    icon: 'FolderGit2',
    category: 'project',
    unlocked: false,
    xpValue: 500,
    progressPercent: 0
  },
  {
    id: 'badge_ace',
    name: 'Assessment Ace',
    description: 'Score above 80% on a rigorous competency benchmark evaluation.',
    icon: 'Award',
    category: 'assessment',
    unlocked: false,
    xpValue: 300,
    progressPercent: 40
  },
  {
    id: 'badge_navigator',
    name: 'Knowledge Navigator',
    description: 'Perform 10+ verified semantic queries in the Organizational Knowledge Hub.',
    icon: 'Compass',
    category: 'competency',
    unlocked: true,
    unlockedDate: '2026-02-20',
    xpValue: 150,
    progressPercent: 100
  },
  {
    id: 'badge_streak',
    name: '7-Day Learning Streak',
    description: 'Consistently engage in capacity building modules for 7 consecutive days.',
    icon: 'Flame',
    category: 'streak',
    unlocked: true,
    unlockedDate: '2026-02-28',
    xpValue: 200,
    progressPercent: 100
  },
  {
    id: 'badge_builder',
    name: 'Competency Builder',
    description: 'Elevate an organizational critical competency gap into Strong status.',
    icon: 'TrendingUp',
    category: 'competency',
    unlocked: false,
    xpValue: 400,
    progressPercent: 75
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'cert_python_01',
    certificateId: 'MOES-CC-2026-8841',
    title: 'Certified Competency in High-Performance Python for Earth Data',
    competencyName: 'High-Performance Python for Earth Data',
    levelAwarded: 'Level 4 — Advanced',
    recipientName: 'Ananya Sharma',
    recipientEmail: 'trainee@capacityconnect.demo',
    recipientRole: 'Junior Oceanographic Data Analyst',
    organization: 'National Earth & Ocean Research Institute (MoES)',
    competencyLevel: 'Level 4 — Advanced',
    score: 88,
    issueDate: 'February 15, 2026',
    validUntil: 'February 15, 2029',
    instructorName: 'Vivek Sen, Scientific Software Lead',
    directorName: 'Dr. Priya Nair, Director of Digital Capacity',
    skillsCertified: ['Python', 'Xarray', 'NetCDF4', 'Parallel Processing', 'Time-Series Grids'],
    verificationCode: 'a8f9-44bc-9912-moes-auth',
    evidenceBreakdown: {
      assessmentScore: 88,
      projectScore: 92,
      trainerVerified: 'Verified & Signed by Vivek Sen'
    }
  },
  {
    id: 'cert_sql_01',
    certificateId: 'MOES-CC-2026-7210',
    title: 'Certified Competency in Oceanographic GIS & Spatial SQL',
    competencyName: 'Oceanographic GIS & Spatial SQL',
    levelAwarded: 'Level 3 — Intermediate',
    recipientName: 'Ananya Sharma',
    recipientEmail: 'trainee@capacityconnect.demo',
    recipientRole: 'Junior Oceanographic Data Analyst',
    organization: 'National Earth & Ocean Research Institute (MoES)',
    competencyLevel: 'Level 3 — Intermediate',
    score: 82,
    issueDate: 'January 28, 2026',
    validUntil: 'January 28, 2029',
    instructorName: 'Dr. Rajesh Varma, GIS Specialist',
    directorName: 'Dr. Priya Nair, Director of Digital Capacity',
    skillsCertified: ['PostGIS', 'Spatial Indexing', 'Bathymetry Querying', 'QGIS'],
    verificationCode: 'e3c7-12bd-7801-moes-auth',
    evidenceBreakdown: {
      assessmentScore: 82,
      projectScore: 86,
      trainerVerified: 'Verified & Signed by Dr. Rajesh Varma'
    }
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log_01',
    timestamp: '19:12:44',
    actor: 'Dr. Priya Nair',
    role: 'Admin',
    action: 'Approved & Published Course: Applied ML for Extreme Weather',
    module: 'Course Management',
    status: 'Success',
    ipAddress: '10.14.88.12'
  },
  {
    id: 'log_02',
    timestamp: '18:47:10',
    actor: 'Dr. Rajesh Menon',
    role: 'Trainer',
    action: 'Created & Published Assessment: SQL & Geospatial Queries Benchmark',
    module: 'Assessments Builder',
    status: 'Success',
    ipAddress: '10.14.88.45'
  },
  {
    id: 'log_03',
    timestamp: '18:31:05',
    actor: 'Ananya Sharma',
    role: 'Trainee',
    action: 'Completed Lesson Module 1: Relational Architecture in Earth Observation',
    module: 'Course Player',
    status: 'Success',
    ipAddress: '10.14.92.114'
  },
  {
    id: 'log_04',
    timestamp: '17:52:19',
    actor: 'Dr. Priya Nair',
    role: 'Admin',
    action: 'Updated Organizational Competency Framework 2026-Q1 Matrix',
    module: 'Competency Framework',
    status: 'Info',
    ipAddress: '10.14.88.12'
  },
  {
    id: 'log_05',
    timestamp: '16:20:00',
    actor: 'System AI Engine',
    role: 'System',
    action: 'Recalculated Future Skills Forecast for Satellite Remote Sensing Domain',
    module: 'AI Forecasting',
    status: 'Success',
    ipAddress: '127.0.0.1'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_01',
    title: 'High Priority Skill Gap Detected',
    message: 'Your SQL & Geospatial Database Queries score is 43% (Role threshold: 80%). Start recommended learning path.',
    time: '10m ago',
    type: 'gap',
    read: false,
    actionRoute: 'skill-gap'
  },
  {
    id: 'notif_02',
    title: 'Assessment Unlocked',
    message: 'SQL Competency Benchmark is available. Take the assessment to validate your progress.',
    time: '1h ago',
    type: 'assessment',
    read: false,
    actionRoute: 'assessments'
  },
  {
    id: 'notif_03',
    title: 'New MoES SOP Published',
    message: 'SOP-MOES-2026-08: Argo Float Sensor Calibration is now live in Knowledge Hub.',
    time: '3h ago',
    type: 'announcement',
    read: true,
    actionRoute: 'knowledge'
  }
];

export const INITIAL_FUTURE_SKILLS: FutureSkillForecast[] = [
  {
    id: 'fs_01',
    skillName: 'AI-Based Satellite Telemetry & Hyperspectral Processing',
    domain: 'Atmospheric & Space Observation',
    currentCapability: 48,
    projectedRequirement2027: 78,
    gapPercent: 30,
    urgency: 'Immediate',
    growthDriver: 'Deployment of Next-Gen INSAT-3DS & NISAR satellite observation constellation.',
    recommendedPath: [
      'Foundations of Satellite Radiometry',
      'Hyperspectral Feature Extraction',
      'NISAR InSAR Cloud Computing Pipelines',
      'Automated Cyclonic Intensity Estimators'
    ],
    confidenceScore: 94
  },
  {
    id: 'fs_02',
    skillName: 'Autonomous Underwater Robotics & Deep Benthic Sonar AI',
    domain: 'Deep Ocean Mission',
    currentCapability: 36,
    projectedRequirement2027: 82,
    gapPercent: 46,
    urgency: 'Immediate',
    growthDriver: 'Samudrayaan manned submersible exploration to 6,000 meters depth.',
    recommendedPath: [
      'Acoustic Doppler Current Profiler (ADCP) Telemetry',
      'Benthic Image Semantic Segmentation',
      'Autonomous Submersible Control Systems',
      'Hydrothermal Vent Geochemical Sensor Fusion'
    ],
    confidenceScore: 91
  },
  {
    id: 'fs_03',
    skillName: 'Physics-Informed Neural Networks (PINNs) for Monsoon Dynamics',
    domain: 'Climate & Atmospheric Modeling',
    currentCapability: 55,
    projectedRequirement2027: 85,
    gapPercent: 30,
    urgency: 'Immediate',
    growthDriver: 'Shift from pure numerical partial differential equations to hybrid AI climate surrogates.',
    recommendedPath: [
      'Navier-Stokes Equations in Deep Learning',
      'PINNs for Atmospheric Boundary Layers',
      'Coupled Ocean-Atmosphere Surrogate Models'
    ],
    confidenceScore: 89
  },
  {
    id: 'fs_04',
    skillName: 'Polar Cryosphere Drone Photogrammetry & Ice Sheet AI',
    domain: 'Polar & Antarctic Research (NCPOR)',
    currentCapability: 42,
    projectedRequirement2027: 70,
    gapPercent: 28,
    urgency: 'Medium Term',
    growthDriver: 'Continuous monitoring of Antarctic ice shelf calving and Arctic sea ice thickness.',
    recommendedPath: [
      'Drone LiDAR & Thermal Sensors in Sub-Zero Climates',
      'Ice Crack Propagation Computer Vision',
      'Cryospheric Mass Balance Numerical Simulations'
    ],
    confidenceScore: 86
  }
];

export const INITIAL_HEATMAP: HeatmapCell[] = [
  // Research & Analytics
  { department: 'Research & Analytics', competency: 'AI & Machine Learning', level: 'Moderate', score: 62, required: 80, gap: 18, employeesAffected: 142, recommendedCourse: 'Applied Machine Learning for Climate' },
  { department: 'Research & Analytics', competency: 'Data Science & SQL', level: 'Critical', score: 45, required: 85, gap: 40, employeesAffected: 186, recommendedCourse: 'SQL Fundamentals & Geospatial Queries' },
  { department: 'Research & Analytics', competency: 'Cybersecurity', level: 'Strong', score: 82, required: 70, gap: -12, employeesAffected: 12, recommendedCourse: 'Digital Governance & Defense' },
  { department: 'Research & Analytics', competency: 'Cloud Architecture', level: 'Moderate', score: 64, required: 75, gap: 11, employeesAffected: 95, recommendedCourse: 'High-Performance Python & Dask' },
  { department: 'Research & Analytics', competency: 'Leadership', level: 'Strong', score: 88, required: 75, gap: -13, employeesAffected: 8, recommendedCourse: 'Scientific Program Management' },
  { department: 'Research & Analytics', competency: 'Domain Science', level: 'Strong', score: 91, required: 85, gap: -6, employeesAffected: 6, recommendedCourse: 'Advanced Ocean Dynamics' },

  // Information Technology
  { department: 'Information Technology', competency: 'AI & Machine Learning', level: 'Strong', score: 86, required: 85, gap: -1, employeesAffected: 18, recommendedCourse: 'Physics-Informed Neural Networks' },
  { department: 'Information Technology', competency: 'Data Science & SQL', level: 'Strong', score: 89, required: 85, gap: -4, employeesAffected: 14, recommendedCourse: 'PostGIS & Geo-Server Scaling' },
  { department: 'Information Technology', competency: 'Cybersecurity', level: 'Critical', score: 51, required: 90, gap: 39, employeesAffected: 112, recommendedCourse: 'Zero-Trust Architecture for Earth Data' },
  { department: 'Information Technology', competency: 'Cloud Architecture', level: 'Strong', score: 84, required: 80, gap: -4, employeesAffected: 22, recommendedCourse: 'Kubernetes for Climate Models' },
  { department: 'Information Technology', competency: 'Leadership', level: 'Moderate', score: 68, required: 70, gap: 2, employeesAffected: 35, recommendedCourse: 'Agile Government Tech Delivery' },
  { department: 'Information Technology', competency: 'Domain Science', level: 'Weak', score: 58, required: 70, gap: 12, employeesAffected: 68, recommendedCourse: 'Introduction to Earth Systems Science' },

  // Operations
  { department: 'Operations', competency: 'AI & Machine Learning', level: 'Weak', score: 54, required: 75, gap: 21, employeesAffected: 130, recommendedCourse: 'Deep Ocean Sonar AI' },
  { department: 'Operations', competency: 'Data Science & SQL', level: 'Moderate', score: 65, required: 75, gap: 10, employeesAffected: 94, recommendedCourse: 'SQL for Operational Telemetry' },
  { department: 'Operations', competency: 'Cybersecurity', level: 'Moderate', score: 71, required: 80, gap: 9, employeesAffected: 76, recommendedCourse: 'Critical Infrastructure Hardening' },
  { department: 'Operations', competency: 'Cloud Architecture', level: 'Weak', score: 56, required: 75, gap: 19, employeesAffected: 105, recommendedCourse: 'Hybrid Cloud Edge Computing' },
  { department: 'Operations', competency: 'Leadership', level: 'Strong', score: 84, required: 80, gap: -4, employeesAffected: 15, recommendedCourse: 'Crisis & Cyclone Operational Leadership' },
  { department: 'Operations', competency: 'Domain Science', level: 'Strong', score: 89, required: 85, gap: -4, employeesAffected: 20, recommendedCourse: 'Deep Ocean Mission Vessel Operations' },

  // Administration
  { department: 'Administration', competency: 'AI & Machine Learning', level: 'Critical', score: 38, required: 60, gap: 22, employeesAffected: 210, recommendedCourse: 'AI Literacy for Public Administration' },
  { department: 'Administration', competency: 'Data Science & SQL', level: 'Weak', score: 52, required: 65, gap: 13, employeesAffected: 165, recommendedCourse: 'Data-Driven Procurement & Analytics' },
  { department: 'Administration', competency: 'Cybersecurity', level: 'Strong', score: 85, required: 75, gap: -10, employeesAffected: 18, recommendedCourse: 'Government Security Compliance' },
  { department: 'Administration', competency: 'Cloud Architecture', level: 'Moderate', score: 62, required: 65, gap: 3, employeesAffected: 45, recommendedCourse: 'Digital Workplace Modernization' },
  { department: 'Administration', competency: 'Leadership', level: 'Strong', score: 92, required: 85, gap: -7, employeesAffected: 10, recommendedCourse: 'Strategic Ministry HR Governance' },
  { department: 'Administration', competency: 'Domain Science', level: 'Moderate', score: 64, required: 60, gap: -4, employeesAffected: 25, recommendedCourse: 'Overview of MoES Scientific Institutions' }
];

export const INITIAL_IMPACT_METRICS: TrainingImpactMetric[] = [
  {
    courseName: 'SQL Fundamentals & Geospatial Queries',
    department: 'Research & Analytics',
    enrolledCount: 186,
    preTrainingScore: 45,
    postTrainingScore: 82,
    deltaScore: 37,
    practicalApplicationRate: 91,
    roiEstimatedHoursSaved: 1420
  },
  {
    courseName: 'Applied ML for Climate & Extreme Weather',
    department: 'Research & Analytics',
    enrolledCount: 142,
    preTrainingScore: 52,
    postTrainingScore: 84,
    deltaScore: 32,
    practicalApplicationRate: 88,
    roiEstimatedHoursSaved: 2100
  },
  {
    courseName: 'Zero-Trust Architecture for Earth Data',
    department: 'Information Technology',
    enrolledCount: 112,
    preTrainingScore: 51,
    postTrainingScore: 89,
    deltaScore: 38,
    practicalApplicationRate: 96,
    roiEstimatedHoursSaved: 850
  },
  {
    courseName: 'Deep Ocean Submersible Sonar AI',
    department: 'Operations',
    enrolledCount: 95,
    preTrainingScore: 41,
    postTrainingScore: 78,
    deltaScore: 37,
    practicalApplicationRate: 85,
    roiEstimatedHoursSaved: 1680
  },
  {
    courseName: 'AI Literacy for Public Administration',
    department: 'Administration',
    enrolledCount: 210,
    preTrainingScore: 38,
    postTrainingScore: 74,
    deltaScore: 36,
    practicalApplicationRate: 79,
    roiEstimatedHoursSaved: 940
  }
];

export const ORG_DIGITAL_TWIN_NODES = {
  name: 'Ministry of Earth Sciences (MoES)',
  code: 'MOES-HQ',
  capacityScore: 74,
  targetScore: 85,
  departments: [
    {
      name: 'Research & Analytics',
      code: 'DEPT-RA',
      capacityScore: 71,
      headcount: 380,
      director: 'Dr. S. K. Bhattacharya',
      roles: [
        {
          title: 'Oceanographic Data Analyst',
          headcount: 85,
          competencyAverage: 68,
          requiredAverage: 82,
          competencies: [
            { name: 'SQL & Geospatial Queries', current: 43, required: 80, critical: true },
            { name: 'Python for Climate Data', current: 82, required: 90, critical: false },
            { name: 'Statistical Modeling', current: 73, required: 80, critical: false }
          ],
          employees: [
            { name: 'Ananya Sharma', competency: 72, target: 85, gapStatus: 'Critical SQL Gap' },
            { name: 'Rahul Menon', competency: 78, target: 85, gapStatus: 'Moderate Gap' },
            { name: 'Arjun Rao', competency: 84, target: 85, gapStatus: 'Proficient' }
          ]
        },
        {
          title: 'Atmospheric Research Scientist',
          headcount: 65,
          competencyAverage: 76,
          requiredAverage: 85,
          competencies: [
            { name: 'Satellite Remote Sensing', current: 52, required: 85, critical: true },
            { name: 'Monsoon Dynamics Modeling', current: 84, required: 88, critical: false }
          ],
          employees: [
            { name: 'Meera Shah', competency: 79, target: 88, gapStatus: 'Developing' },
            { name: 'Dr. Vivek Sen', competency: 88, target: 88, gapStatus: 'Master' }
          ]
        }
      ]
    },
    {
      name: 'Information Technology & AI Division',
      code: 'DEPT-IT',
      capacityScore: 78,
      headcount: 240,
      director: 'Dr. Rajesh Menon',
      roles: [
        {
          title: 'AI & Data Infrastructure Engineer',
          headcount: 55,
          competencyAverage: 82,
          requiredAverage: 88,
          competencies: [
            { name: 'Machine Learning Pipelines', current: 86, required: 85, critical: false },
            { name: 'Zero-Trust Cybersecurity', current: 51, required: 90, critical: true }
          ],
          employees: [
            { name: 'Karthik Raman', competency: 74, target: 88, gapStatus: 'Security Gap' },
            { name: 'Pooja Hegde', competency: 89, target: 88, gapStatus: 'Proficient' }
          ]
        }
      ]
    },
    {
      name: 'Operations & Deep Ocean Mission',
      code: 'DEPT-OPS',
      capacityScore: 69,
      headcount: 320,
      director: 'Capt. R. K. Varma',
      roles: [
        {
          title: 'Ocean Tech & Sonar Engineer',
          headcount: 48,
          competencyAverage: 65,
          requiredAverage: 80,
          competencies: [
            { name: 'Deep Ocean Sonar AI', current: 41, required: 80, critical: true },
            { name: 'Vessel Operations', current: 89, required: 85, critical: false }
          ],
          employees: [
            { name: 'Siddharth Roy', competency: 66, target: 82, gapStatus: 'Sonar Gap' }
          ]
        }
      ]
    },
    {
      name: 'Executive Capacity & HR Directorate',
      code: 'DEPT-HR',
      capacityScore: 79,
      headcount: 140,
      director: 'Dr. Priya Nair',
      roles: [
        {
          title: 'Capacity & Talent Development Officer',
          headcount: 30,
          competencyAverage: 78,
          requiredAverage: 85,
          competencies: [
            { name: 'Digital HR Analytics', current: 62, required: 80, critical: false },
            { name: 'Government Competency Frameworks', current: 92, required: 85, critical: false }
          ],
          employees: [
            { name: 'Suman Joshi', competency: 81, target: 85, gapStatus: 'Proficient' }
          ]
        }
      ]
    }
  ]
};

export const INITIAL_PENDING_APPROVALS: PendingUserApproval[] = [
  {
    id: 'pend_01',
    name: 'Kavita Sundaram',
    email: 'kavita.sundaram@imd.gov.in',
    requestedRole: 'trainee',
    institute: 'India Meteorological Department (IMD)',
    designation: 'Meteorological Observer Grade II',
    qualifications: 'M.Sc. Physics (Specialization in Atmospheric Waves), Pune University (2025)',
    appliedDate: 'Sep 7, 2026',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pend_02',
    name: 'Dr. Alok Nath Mukherjee',
    email: 'an.mukherjee@ncmrwf.gov.in',
    requestedRole: 'trainer',
    institute: 'National Centre for Medium Range Weather Forecasting (NCMRWF)',
    designation: 'Senior Scientist - Global Assimilation',
    qualifications: 'Ph.D. Numerical Weather Prediction, IIT Kharagpur (12 Yrs HPC Experience)',
    appliedDate: 'Sep 8, 2026',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pend_03',
    name: 'Tarun Tejpal',
    email: 'tarun.t@niot.res.in',
    requestedRole: 'trainee',
    institute: 'National Institute of Ocean Technology (NIOT)',
    designation: 'Submersible Systems Engineer',
    qualifications: 'B.Tech Marine Mechatronics, Andhra University (2024)',
    appliedDate: 'Sep 9, 2026',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_COURSE_MATERIALS: CourseMaterial[] = [
  {
    id: 'mat_01',
    courseId: 'course_sql_01',
    title: 'Lecture 1: Spatio-Temporal Queries on CTD Oceanographic Profiles',
    type: 'lecture_video',
    format: 'mp4',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    size: '184 MB',
    uploadedBy: 'Dr. Rajesh Menon',
    uploadedAt: 'Sep 1, 2026',
    duration: '45 mins',
    description: 'Covers PostGIS geometry vs geography, 3D trajectory indexing, and spatial boundary intersects with Indian EEZ maritime zones.',
    downloadCount: 142
  },
  {
    id: 'mat_02',
    courseId: 'course_sql_01',
    title: 'Presentation Slide Deck: PostGIS Advanced Indexing for MoES Telemetry',
    type: 'presentation',
    format: 'pdf',
    url: '#',
    size: '14.2 MB',
    uploadedBy: 'Dr. Rajesh Menon',
    uploadedAt: 'Sep 2, 2026',
    description: 'Complete slide presentation with R-Tree, GiST, and BRIN indexing strategies for 100M+ sensor row databases.',
    downloadCount: 218
  },
  {
    id: 'mat_03',
    courseId: 'course_sql_01',
    title: 'MoES Standard Dataset: Indian Ocean Argo Float Salinity Subset (NetCDF-4)',
    type: 'dataset',
    format: 'nc',
    url: '#',
    size: '48.6 MB',
    uploadedBy: 'Dr. Rajesh Menon',
    uploadedAt: 'Sep 3, 2026',
    description: 'Gridded 0.25-degree resolution salinity and temperature profile NetCDF sample for classroom SQL ingestion exercises.',
    downloadCount: 305
  },
  {
    id: 'mat_04',
    courseId: 'course_radar_01',
    title: 'Lecture 2: Doppler Radar Velocity De-Aliasing & Dual-Pol Reflectivity',
    type: 'lecture_video',
    format: 'mp4',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    size: '220 MB',
    uploadedBy: 'Dr. Rajesh Menon',
    uploadedAt: 'Sep 4, 2026',
    duration: '52 mins',
    description: 'Step-by-step breakdown of Nyquist velocity folding, differential phase shift (Kdp), and hydrometeor classification.',
    downloadCount: 189
  },
  {
    id: 'mat_05',
    courseId: 'course_radar_01',
    title: 'Technical Manual: IMD S-Band Doppler Weather Radar Calibration SOP 2026',
    type: 'study_material',
    format: 'pdf',
    url: '#',
    size: '8.4 MB',
    uploadedBy: 'Dr. Rajesh Menon',
    uploadedAt: 'Sep 5, 2026',
    description: 'Official Ministry manual for antenna pedestal alignment, transmitter power monitoring, and sun-calibration checks.',
    downloadCount: 412
  }
];

// ==========================================
// OPPORTUNITIES & INTERNSHIPS DATA
// ==========================================

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp_incois_01',
    title: 'Ocean Data Science & Argo Telemetry Research Intern',
    organization: 'Indian National Centre for Ocean Information Services (INCOIS)',
    organizationType: 'Autonomous Research Centre',
    domain: 'Oceanography',
    location: 'Hyderabad, Telangana / Hybrid',
    workMode: 'Hybrid',
    duration: '6 Months',
    compensationType: 'Government Fellowship',
    stipendAmount: '₹25,000 / month + MoES JRF Pathway Credits',
    benefits: [
      'Official MoES & INCOIS Government Research Fellowship Certificate',
      'Direct computational access to the PARAM Ananta Supercomputer for ocean models',
      'Field deployment opportunity on Ocean Research Vessel (ORV) Sagar Nidhi',
      'Direct eligibility for Junior Research Fellow (JRF) absorption interview'
    ],
    description: 'Work with the INCOIS Operational Oceanography Division to process, quality-control, and analyze real-time trajectory and hydrographic profiles from 450+ autonomous Argo floats across the Indian Ocean basin.',
    responsibilities: [
      'Implement automated data ingestion pipelines for CTD (Conductivity, Temperature, Depth) profiles in NetCDF-4 format.',
      'Query spatial ocean databases using PostGIS and Python to identify anomalous marine heatwave signatures.',
      'Develop interactive visualization dashboards for maritime stakeholders and coastal warning teams.',
      'Contribute to bi-weekly Indian Ocean climate bulletin reports.'
    ],
    requiredSkills: ['Python', 'NetCDF4', 'Ocean Data Analysis', 'SQL / PostGIS'],
    preferredSkills: ['Dask', 'Xarray', 'Machine Learning', 'WMO Metadata Standards'],
    minEducation: "M.Sc. or B.Tech in Oceanography, Meteorology, Data Science, or Geospatial Engineering (Enrolled or Graduated)",
    verificationBadge: 'VERIFIED_GOVT',
    verificationSource: 'MoES Autonomous Institute Fellowship Gazette 2026/INCOIS-OOD-09',
    verificationDate: 'Sep 01, 2026',
    deadline: 'Oct 15, 2026',
    openPositions: 4,
    appliedCount: 28,
    contactEmail: 'fellowships@incois.gov.in',
    relatedCourseIds: ['course_sql_01', 'course_python_01']
  },
  {
    id: 'opp_imd_01',
    title: 'Extreme Weather Nowcasting & Doppler Radar AI Fellow',
    organization: 'India Meteorological Department (IMD)',
    organizationType: 'Ministry Institute',
    domain: 'Numerical Weather Prediction',
    location: 'Mausam Bhavan, Lodhi Road, New Delhi',
    workMode: 'On-Site',
    duration: '3 Months',
    compensationType: 'Paid Stipend',
    stipendAmount: '₹28,000 / month',
    benefits: [
      'Ministry of Earth Sciences Official Internship Credential',
      'Hands-on experience with IMD National Radar Network data feeds',
      '1-on-1 mentorship with IMD Senior Meteorological Officers'
    ],
    description: 'Join the National Weather Forecasting Centre (NWFC) at IMD HQ to train deep learning and nowcasting models on dual-polarization S-band Doppler radar returns for convective storm and flash flood warnings.',
    responsibilities: [
      'Preprocess raw radar reflectivity and Doppler velocity volume scans.',
      'Implement machine learning classifiers for hydrometeor discrimination (hail vs heavy rain).',
      'Validate model outputs against automated rain gauge networks across Northern India.'
    ],
    requiredSkills: ['Python', 'Doppler Weather Radar Interpretation', 'Machine Learning', 'NumPy & SciPy'],
    preferredSkills: ['Py-ART', 'Cartopy', 'XGBoost', 'Nowcasting Algorithms'],
    minEducation: "Graduate / Post-graduate student in Atmospheric Physics, Computer Science, or Geoinformatics",
    verificationBadge: 'VERIFIED_GOVT',
    verificationSource: 'IMD HRD Scientific Recruitment Division Order IMD-NWFC-2026',
    verificationDate: 'Aug 28, 2026',
    deadline: 'Sep 30, 2026',
    openPositions: 3,
    appliedCount: 42,
    contactEmail: 'radar.internships@imd.gov.in',
    relatedCourseIds: ['course_radar_01', 'course_ml_01']
  },
  {
    id: 'opp_iitm_01',
    title: 'Monsoon Climate AI & Physics-Informed ML Research Apprentice',
    organization: 'Indian Institute of Tropical Meteorology (IITM Pune)',
    organizationType: 'Autonomous Research Centre',
    domain: 'AI/ML & Climate Data',
    location: 'Pashan, Pune / Remote Flexible',
    workMode: 'Remote',
    duration: '6 Months',
    compensationType: 'Research Grant',
    stipendAmount: '₹31,000 / month (DST-SERB Sponsored)',
    benefits: [
      'National Monsoon Mission (NMM-III) Research Fellowship Title',
      'GPU cluster compute grant (NVIDIA H100 partitions at Pratyush HPC)',
      'Potential co-authorship in high-impact climate journals (Nature Climate / JGR)'
    ],
    description: 'Design physics-informed neural network (PINN) surrogate models to augment the coupled dynamical climate forecast system (CFSv2) for extended range monsoon rainfall predictions.',
    responsibilities: [
      'Construct multivariate spatiotemporal datasets from ECMWF ERA5 and IMD gridded reanalysis.',
      'Benchmark Transformer and Graph Neural Network architectures against traditional numerical ensembles.',
      'Document model uncertainty and physical constraint conservation (mass & energy balance).'
    ],
    requiredSkills: ['Python', 'PyTorch', 'Physics-Informed Neural Networks', 'Xarray'],
    preferredSkills: ['Climate Dynamics', 'High-Performance Computing', 'Dask', 'Git'],
    minEducation: "B.Tech / M.Sc / M.Tech in CS, AI, Applied Math, or Atmospheric Sciences",
    verificationBadge: 'VERIFIED_GOVT',
    verificationSource: 'IITM Pune Climate Modeling Cell Project Notice IITM-NMM-2026',
    verificationDate: 'Sep 02, 2026',
    deadline: 'Oct 20, 2026',
    openPositions: 2,
    appliedCount: 56,
    contactEmail: 'careers.monsoon@tropmet.res.in',
    relatedCourseIds: ['course_ml_01', 'course_python_01']
  },
  {
    id: 'opp_ncpor_01',
    title: 'Polar Cryosphere & Antarctic Telemetry Project Intern',
    organization: 'National Centre for Polar and Ocean Research (NCPOR Goa)',
    organizationType: 'Autonomous Research Centre',
    domain: 'Polar Sciences',
    location: 'Headland Sada, Vasco da Gama, Goa',
    workMode: 'Hybrid',
    duration: '4 Months',
    compensationType: 'Paid Stipend',
    stipendAmount: '₹22,000 / month + Field Station Expedition Allowance',
    benefits: [
      'Polar Operations Training Certificate from National Cryosphere Laboratory',
      'Access to Maitri & Bharati Antarctic station sensor telemetry feeds',
      'Priority consideration for 46th Indian Antarctic Expedition logistical team'
    ],
    description: 'Analyze satellite altimetry and automatic weather station (AWS) feeds from Queen Maud Land, Antarctica, tracking ice sheet mass balance and katabatic wind dynamics.',
    responsibilities: [
      'Process CryoSat-2 and ICESat-2 elevation datasets over Schirmacher Oasis.',
      'Detect anomalous surface melt events using synthetic aperture radar (SAR) backscatter.',
      'Maintain automated data synchronization scripts with remote Antarctic telemetry servers.'
    ],
    requiredSkills: ['Satellite Remote Sensing', 'Python', 'GIS Mapping', 'Data Analysis'],
    preferredSkills: ['GDAL', 'NetCDF4', 'Cryospheric Modeling', 'Ice Core Stratigraphy'],
    minEducation: "Students in Earth Sciences, Geophysics, Environmental Engineering, or Geoinformatics",
    verificationBadge: 'VERIFIED_GOVT',
    verificationSource: 'NCPOR Polar Science Division Circular NCPOR-POLAR-26',
    verificationDate: 'Aug 20, 2026',
    deadline: 'Oct 05, 2026',
    openPositions: 2,
    appliedCount: 19,
    contactEmail: 'polar.fellows@ncpor.res.in',
    relatedCourseIds: ['course_remote_sensing_01', 'course_python_01']
  },
  {
    id: 'opp_niot_01',
    title: 'Deep Ocean Mission: Submersible Sensor Systems Intern',
    organization: 'National Institute of Ocean Technology (NIOT Chennai)',
    organizationType: 'Autonomous Research Centre',
    domain: 'Deep Ocean Technology',
    location: 'Pallikaranai, Chennai, Tamil Nadu',
    workMode: 'On-Site',
    duration: '6 Months',
    compensationType: 'Government Fellowship',
    stipendAmount: '₹26,000 / month (Samudrayaan Mission Fund)',
    benefits: [
      'Samudrayaan National Mission (Deep Ocean 6000m) Project Certificate',
      'Direct laboratory access to hyperbaric acoustic pressure testing chambers',
      'Mentorship from senior marine robotics engineers and oceanographers'
    ],
    description: 'Support the development and testing of underwater acoustic telemetry and multibeam sonar data streams for the Matsya-6000 human-occupied submersible.',
    responsibilities: [
      'Analyze deep-sea sonar echoes to generate high-resolution bathymetric maps.',
      'Calibrate CTD sensors under high-pressure simulation conditions.',
      'Write embedded telemetry parsers in Python and C++ for subsea communication transponders.'
    ],
    requiredSkills: ['Deep Ocean Tech', 'Sonar AI & Signal Processing', 'Python', 'Ocean Instrumentation'],
    preferredSkills: ['C++', 'MATLAB', 'Acoustic Propagation Modeling', 'Benthic Mapping'],
    minEducation: "B.Tech / M.Tech in Electronics, Robotics, Ocean Engineering, or Marine Geophysics",
    verificationBadge: 'VERIFIED_GOVT',
    verificationSource: 'Deep Ocean Mission Directorate Approval NIOT-DOM-2026-B',
    verificationDate: 'Aug 15, 2026',
    deadline: 'Oct 12, 2026',
    openPositions: 3,
    appliedCount: 31,
    contactEmail: 'samudrayaan.interns@niot.res.in',
    relatedCourseIds: ['course_deep_ocean_01']
  },
  {
    id: 'opp_industry_01',
    title: 'Climate Risk & Geospatial Analytics Industry Intern',
    organization: 'WeatherTech Geospatial Solutions (MoES Industry Partner)',
    organizationType: 'Industry Partner',
    domain: 'Remote Sensing & GIS',
    location: 'Bengaluru, Karnataka / Remote',
    workMode: 'Remote',
    duration: '3 Months',
    compensationType: 'Paid Stipend',
    stipendAmount: '₹35,000 / month',
    benefits: [
      'Industry Production Certificate with Commercial Client Exposure',
      'Letter of Recommendation & Pre-Placement Interview (PPI) for Top Performers',
      'Access to proprietary high-resolution commercial weather radar APIs'
    ],
    description: 'Collaborate with enterprise risk teams to build extreme weather impact models for agricultural insurance, renewable wind farms, and maritime shipping lines.',
    responsibilities: [
      'Ingest IMD and global open weather feeds into PostGIS spatial clusters.',
      'Build automated risk assessment reports using Python and Deck.gl.',
      'Optimize API query response times for multi-terabyte weather tile overlays.'
    ],
    requiredSkills: ['Python', 'SQL / PostGIS', 'GIS Mapping', 'Data Analysis'],
    preferredSkills: ['Docker', 'AWS / Cloud GIS', 'FastAPI', 'Pandas'],
    minEducation: "Penultimate or Final year engineering / postgraduate student",
    verificationBadge: 'VERIFIED_PARTNER',
    verificationSource: 'MoES Public-Private Industry Partner Verification Registry #WTS-2026-IN',
    verificationDate: 'Aug 25, 2026',
    deadline: 'Oct 30, 2026',
    openPositions: 5,
    appliedCount: 78,
    contactEmail: 'campus@weathertechgeo.example.com',
    relatedCourseIds: ['course_sql_01', 'course_python_01']
  },
  {
    id: 'opp_csir_01',
    title: 'Marine Benthic Ecosystem Ecology Research Scholar',
    organization: 'CSIR - National Institute of Oceanography (NIO Goa)',
    organizationType: 'Academic Lab',
    domain: 'Oceanography',
    location: 'Dona Paula, Goa',
    workMode: 'On-Site',
    duration: '2 Months',
    compensationType: 'Unpaid (Mentorship & Experience)',
    stipendAmount: 'Unpaid — High Academic Credit & Publication Co-Authorship',
    benefits: [
      'Official CSIR-NIO Academic Research Apprenticeship Certificate',
      'Direct co-authorship on peer-reviewed Marine Biology paper',
      '1-on-1 daily laboratory guidance under Chief Ocean Biologist',
      'Free shared accommodation at CSIR-NIO Scholars Hostel'
    ],
    description: 'An intensive research apprenticeship focusing on Arabian Sea oxygen minimum zones (OMZ) and benthic sediment microbial ecology.',
    responsibilities: [
      'Conduct statistical analysis on ocean core biological samples.',
      'Compile species richness indices and environmental metadata.',
      'Draft literature reviews and methods chapters for journal submission.'
    ],
    requiredSkills: ['Ocean Data Analysis', 'Python or R', 'Statistical Modeling'],
    preferredSkills: ['Marine Biology', 'Sediment Sampling', 'Scientific Writing'],
    minEducation: "Enrolled in M.Sc / BS-MS in Marine Sciences, Chemistry, or Environmental Science",
    verificationBadge: 'VERIFIED_PARTNER',
    verificationSource: 'CSIR-NIO Academic Apprenticeship Board Notification 2026',
    verificationDate: 'Jul 15, 2026',
    deadline: 'Nov 15, 2026',
    openPositions: 2,
    appliedCount: 14,
    contactEmail: 'apprenticeships@nio.res.in',
    relatedCourseIds: ['course_python_01']
  }
];

// ==========================================
// PARSED RESUME FOR ANANYA SHARMA (DEMO)
// ==========================================

export const INITIAL_PARSED_RESUME: ParsedResume = {
  fullName: 'Ananya Sharma',
  email: 'trainee@capacityconnect.demo',
  phone: '+91 98765 43210',
  summary: 'M.Sc. Atmospheric Sciences researcher specialized in oceanographic data systems, satellite telemetry, and physical oceanography. Demonstrates strong skills in Python, NetCDF multidimensional arrays, and statistical time series analysis. Seeking research fellowship and internship roles across MoES institutions to apply computational data pipelines to marine and meteorological operations.',
  extractedSkills: [
    { name: 'Python', category: 'Programming', proficiency: 'Strong', verified: true, evidence: 'Completed Course: High-Performance Python (Score 80%) & 2 Verified Projects' },
    { name: 'NetCDF4 & Xarray', category: 'Data Science', proficiency: 'Strong', verified: true, evidence: 'Argo Float Salinity Pipeline Project (Passed with Distinction)' },
    { name: 'Ocean Data Analysis', category: 'Domain Science', proficiency: 'Strong', verified: true, evidence: 'WMO Level 3 Oceanographic Competency Passport' },
    { name: 'Doppler Weather Radar Interpretation', category: 'Domain Science', proficiency: 'Developing', verified: true, evidence: 'Course in progress (65% finished)' },
    { name: 'Machine Learning & PyTorch', category: 'AI & ML', proficiency: 'Developing', verified: false, evidence: 'Self-reported on resume; assessment pending on portal' },
    { name: 'SQL & PostGIS', category: 'Databases & Spatial', proficiency: 'Developing', verified: false, evidence: 'Enrolled in SQL Fundamentals course; assessment pending' },
    { name: 'Satellite Remote Sensing', category: 'Geospatial', proficiency: 'Developing', verified: true, evidence: 'B.Tech course credit and INSAT-3D processing workshop' },
    { name: 'Git & Version Control', category: 'DevOps', proficiency: 'Strong', verified: true, evidence: 'GitHub project repository linked' },
    { name: 'Scientific Writing & SOPs', category: 'Communication', proficiency: 'Strong', verified: true, evidence: 'MoES Antarctic Mission Field Report submission' }
  ],
  education: [
    {
      degree: 'M.Sc. Atmospheric Sciences & Meteorology',
      institution: 'Indian Institute of Technology (IIT) Delhi',
      year: '2024 - 2026',
      gpa: '9.2 / 10.0 (Gold Medal Candidate)'
    },
    {
      degree: 'B.Tech Earth & Environmental Sciences',
      institution: 'Banaras Hindu University (BHU)',
      year: '2020 - 2024',
      gpa: '8.8 / 10.0'
    }
  ],
  projects: [
    {
      title: 'Indian Ocean Argo Float Salinity & Thermocline Analysis',
      techStack: ['Python', 'Xarray', 'NetCDF4', 'Matplotlib'],
      description: 'Ingested and synthesized 120,000+ depth profiles from autonomous buoys to calculate seasonal thermocline variation in the Bay of Bengal.',
      impact: 'Detected localized marine heatwave precursors 12 days prior to surface manifestation.'
    },
    {
      title: 'Cyclone Track Ensemble Visualizer (INSAT-3D Telemetry)',
      techStack: ['Python', 'Cartopy', 'NumPy', 'GeoPandas'],
      description: 'Built automated script processing infrared brightness temperatures to estimate cyclonic storm core intensity and track propagation.',
      impact: 'Presented at the National Meteorological Symposium 2025.'
    }
  ],
  experience: [
    {
      role: 'Junior Oceanographic Data Analyst',
      organization: 'National Earth & Ocean Research Institute (MoES)',
      period: 'Jan 2025 - Present',
      details: [
        'Curate observational datasets from high-sea moored buoys and coastal AWS units.',
        'Collaborate with Senior Scientists on WMO-No. 1083 competency compliance.',
        'Earned 2,850 XP and 7-day learning streak across CAPACITY CONNECT modules.'
      ]
    }
  ],
  certifications: [
    'WMO Accredited Meteorological Personnel Certificate (WMO-MET-IN-4892)',
    'CAPACITY CONNECT Verified Level 3 Oceanographic Data Specialist',
    'MoES High-Performance Scientific Computing Workshop 2025'
  ],
  strongSkillsCount: 5,
  developingSkillsCount: 4,
  missingDomainKeywords: ['PostGIS', 'Sonar AI', 'PINNs', 'Dask Clusters'],
  resumeQualityScore: 86,
  lastParsedAt: 'Today, 10:45 AM'
};

// ==========================================
// RESUME VERSIONS FOR MULTI-ROLE APPLICATION
// ==========================================

export const INITIAL_RESUME_VERSIONS: ResumeVersion[] = [
  {
    id: 'res_ver_01',
    title: 'General Oceanographic & Climate Data Resume',
    targetDomain: 'Oceanography',
    lastUpdated: 'Sep 06, 2026',
    summary: 'M.Sc. Atmospheric Sciences researcher with proven competencies in processing multi-dimensional oceanographic datasets (NetCDF4, Argo buoys) and Python scientific computing.',
    highlightedSkills: ['Python', 'NetCDF4', 'Ocean Data Analysis', 'Git', 'Scientific Writing'],
    selectedProjects: ['Indian Ocean Argo Float Salinity & Thermocline Analysis', 'Cyclone Track Ensemble Visualizer'],
    template: 'Modern Scientific'
  },
  {
    id: 'res_ver_02',
    title: 'AI/ML & Weather Forecasting Tailored Resume',
    targetDomain: 'AI/ML & Climate Data',
    lastUpdated: 'Sep 08, 2026',
    summary: 'Data-driven researcher focusing on the application of predictive machine learning and time-series models to extreme weather nowcasting and cyclone trajectory projections.',
    highlightedSkills: ['Python', 'PyTorch', 'Doppler Weather Radar Interpretation', 'Machine Learning', 'Xarray'],
    selectedProjects: ['Cyclone Track Ensemble Visualizer (INSAT-3D Telemetry)'],
    template: 'Industry Technical'
  }
];

// ==========================================
// INITIAL APPLICATIONS PIPELINE
// ==========================================

export const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: 'app_rec_01',
    opportunityId: 'opp_incois_01',
    opportunityTitle: 'Ocean Data Science & Argo Telemetry Research Intern',
    organization: 'Indian National Centre for Ocean Information Services (INCOIS)',
    appliedDate: 'Sep 05, 2026',
    status: 'Under Review',
    tailoredResumeVersionId: 'res_ver_01',
    matchScoreAtApplication: 88,
    feedback: 'Application dossier verified by INCOIS Academic Committee. Pending practical SQL assessment verification for final selection call.',
    stipendAmount: '₹25,000 / month',
    domain: 'Oceanography'
  }
];

// ==========================================
// CAREER READINESS INDICATOR
// ==========================================

export const INITIAL_CAREER_READINESS: CareerReadinessIndicator = {
  score: 76,
  level: 'Operational Practitioner',
  breakdown: {
    courseWork: 82,
    assessmentProof: 75,
    verifiedSkills: 78,
    projectPortfolio: 72,
    resumeOptimization: 86
  },
  nextMilestone: 'Complete SQL Fundamentals Assessment & Field Project',
  milestoneBenefit: 'Will increase overall Career Readiness to 88% and unlock 96% match for INCOIS & WeatherTech Internships!'
};

// ==========================================
// SOCIAL ACHIEVEMENT POSTS (LINKEDIN DRAFTS)
// ==========================================

export const INITIAL_SOCIAL_POSTS: SocialAchievementPost[] = [
  {
    id: 'post_01',
    milestoneType: 'competency_uplift',
    title: 'Level 3 Oceanographic Data Competency Milestone',
    generatedText: `🌊 Excited to share a major milestone in my scientific journey!

I have demonstrated Level 3 (Proficient) Competency in Physical Oceanography & Satellite Telemetry on CAPACITY CONNECT, verified under Ministry of Earth Sciences (MoES) & World Meteorological Organization (WMO-No. 1083) standards.

Through hands-on processing of 120,000+ Argo Float CTD profiles and high-performance Python pipelines, I've deepened my practical capabilities in climate anomaly detection.

Next up: Closing my spatial SQL query gap and applying for the upcoming INCOIS Ocean Data Science Research Fellowship!

#MinistryOfEarthSciences #MoES #Oceanography #DataScience #WMO #AtmosphericSciences #ArgoFloats #CAPACITYCONNECT #ContinuousLearning`,
    hashtags: ['#MoES', '#Oceanography', '#DataScience', '#WMO', '#ContinuousLearning'],
    skillsHighlighted: ['Python', 'NetCDF4', 'Argo Telemetry', 'Ocean Anomaly Detection'],
    certificateVerificationLink: 'https://capacityconnect.moes.gov.in/verify/MOES-CRED-2026-4892',
    createdAt: 'Sep 06, 2026'
  }
];

