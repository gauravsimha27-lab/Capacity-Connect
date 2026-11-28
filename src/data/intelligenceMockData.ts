import {
  MissionItem,
  TrainerMatchItem,
  RoleCompetencySpec,
  CriticalRiskSkill,
  CompetencyPassportSkill
} from '../types';

export const MISSIONS_DATA: MissionItem[] = [
  {
    id: 'msn_cyclone',
    code: 'MOES-MSN-2026-CYC',
    name: 'Bay of Bengal Severe Tropical Cyclone Warning & Rapid Intensification Advisory',
    category: 'Atmospheric',
    description: 'National operational storm tracking, rapid pressure-drop modeling, WRF-ARW 3km telemetry assimilation, and coastal early advisory dissemination across Eastern Sea Board.',
    leadInstitute: 'India Meteorological Department (IMD HQ New Delhi)',
    readinessPercentage: 78,
    totalWorkforceAssigned: 103,
    qualifiedCount: 68,
    needsTrainingCount: 24,
    notQualifiedCount: 11,
    status: 'Critical Preparedness',
    requiredCompetencies: [
      { name: 'Tropical Cyclogenesis & Shear Analysis', category: 'Atmospheric', requiredLevel: 'Expert', minScore: 85 },
      { name: 'WRF-ARW Numerical Modeling', category: 'Atmospheric', requiredLevel: 'Advanced', minScore: 80 },
      { name: 'Doppler Radar Wind Velocity Inversion', category: 'Engineering', requiredLevel: 'Advanced', minScore: 78 },
      { name: 'Coastal Storm Surge Hydrodynamics', category: 'Oceanographic', requiredLevel: 'Proficient', minScore: 75 },
    ],
    requiredCertifications: [
      'WMO Certified Senior Tropical Cyclone Forecaster',
      'IMD Radar Doppler Telemetry Specialist',
      'INCOIS Coastal Storm Surge Modeler',
    ],
    criticalSkillGaps: [
      'Doppler Velocity De-aliasing under heavy squall conditions',
      'Rapid Intensification (RI) boundary layer turbulence parameterization',
      'PostGIS GeoJSON real-time coastal alert routing',
    ],
    availableExperts: [
      { id: 'exp_01', name: 'Dr. Rajesh Menon', designation: 'Chief Cyclogenesis Specialist', institute: 'IMD New Delhi' },
      { id: 'exp_02', name: 'Dr. Vandana Hegde', designation: 'Senior NWP Modeler', institute: 'NCMRWF Noida' },
      { id: 'exp_03', name: 'Dr. T. Mohapatra', designation: 'Coastal Surge Lead', institute: 'INCOIS Hyderabad' },
    ],
    recommendedCourses: [
      'crs_01', // Advanced Tropical Cyclone Genesis & Rapid Intensification
      'crs_02', // WRF-ARW Numerical Modeling
      'crs_04', // Coastal Hydrodynamics & Inundation
    ],
    recommendedTrainers: [
      {
        id: 'usr_trainer_01',
        name: 'Dr. Rajesh Menon',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        designation: 'Chief Cyclogenesis Specialist & WMO Lead',
        department: 'Atmospheric Sciences Directorate',
        organization: 'India Meteorological Department (IMD)',
        expertise: ['Tropical Cyclone Genesis', 'WRF-ARW Modeling', 'Doppler Radar Inversion', 'Rapid Intensification'],
        experienceYears: 8.5,
        certifications: ['WMO Senior Meteorologist', 'IMD Lead Forecaster', 'NCMRWF High-Perf Computing'],
        rating: 4.9,
        traineeCount: 52,
        trainingPerformanceScore: 98,
        availability: 'Immediate',
        matchPercentage: 96,
        matchRationale: '96% Match: Proven 8.5 years operational storm lead at IMD, 14 published advisories, 4.9★ trainee satisfaction, direct author of MoES 2026 Cyclone SOP.',
      },
      {
        id: 'usr_trainer_02',
        name: 'Dr. Vandana Hegde',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        designation: 'Principal Scientist (Coupled Modeling)',
        department: 'Numerical Modeling Group',
        organization: 'National Centre for Medium Range Weather Forecasting (NCMRWF)',
        expertise: ['Atmospheric Telemetry', 'Coupled Ocean-Atmosphere Models', 'Xarray & NetCDF Pipelines'],
        experienceYears: 7.2,
        certifications: ['NCMRWF Lead Modeler', 'Cray HPC Certified Scientist'],
        rating: 4.8,
        traineeCount: 38,
        trainingPerformanceScore: 92,
        availability: 'Immediate',
        matchPercentage: 91,
        matchRationale: '91% Match: Specialized in numerical boundary layer assimilation; verified author of NCMRWF Unified Model ensemble training module.',
      },
      {
        id: 'usr_trainer_03',
        name: 'Dr. K. Radhakrishnan',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        designation: 'Director of Coastal Modeling',
        department: 'Ocean Observation Services',
        organization: 'Indian National Centre for Ocean Information Services (INCOIS)',
        expertise: ['Storm Surge Simulation', 'ADCIRC Hydrodynamics', 'Coastal Inundation'],
        experienceYears: 11.0,
        certifications: ['INCOIS Senior Oceanographer', 'IOC/UNESCO Tsunami Specialist'],
        rating: 4.7,
        traineeCount: 64,
        trainingPerformanceScore: 90,
        availability: 'Partial',
        matchPercentage: 87,
        matchRationale: '87% Match: Superb hydrodynamic surge modeling expertise; slightly lower availability due to active UNESCO IOC working group commitments.',
      },
    ],
  },
  {
    id: 'msn_samudrayaan',
    code: 'MOES-MSN-2026-SAM',
    name: 'Samudrayaan Mission (MATSYA-6000 Abyssal Submersible Deployment)',
    category: 'Deep Sea',
    description: 'Deep ocean manned submersible exploration to 6,000 meters depth in Central Indian Ocean for polymetallic nodule reconnaissance and abyssal benthic biodiversity assessment.',
    leadInstitute: 'National Institute of Ocean Technology (NIOT Chennai)',
    readinessPercentage: 64,
    totalWorkforceAssigned: 91,
    qualifiedCount: 42,
    needsTrainingCount: 31,
    notQualifiedCount: 18,
    status: 'Critical Preparedness',
    requiredCompetencies: [
      { name: 'Titanium Pressure Hull Ultrasonics & Structural Safety', category: 'Engineering', requiredLevel: 'Expert', minScore: 90 },
      { name: 'Ultra-Short Baseline (USBL) Acoustic Positioning', category: 'Engineering', requiredLevel: 'Advanced', minScore: 82 },
      { name: 'Abyssal Hydrothermal & Benthic Sampling Protocols', category: 'Oceanographic', requiredLevel: 'Advanced', minScore: 80 },
      { name: 'Sub-surface Emergency Life Support Telemetry', category: 'Engineering', requiredLevel: 'Expert', minScore: 92 },
    ],
    requiredCertifications: [
      'NIOT Certified Deep Submersible Specialist',
      'IMO Underwater Acoustic Safety Standard',
      'MoES Deep Ocean Mission Mission-Ready Pass',
    ],
    criticalSkillGaps: [
      'USBL Acoustic calibration at >4,000m thermal thermocline inversion layer',
      'Real-time optical fiber tether telemetry troubleshooting',
    ],
    availableExperts: [
      { id: 'exp_04', name: 'Prof. Alok Mukherjee', designation: 'Lead Submersible Systems Engineer', institute: 'NIOT Chennai' },
      { id: 'exp_05', name: 'Dr. Geetha S.', designation: 'Marine Geophysicist', institute: 'NCAOR Goa' },
    ],
    recommendedCourses: [
      'crs_03', // Deep Ocean Acoustic Telemetry & USBL Systems
      'crs_05', // Oceanographic Big Data & Argo Floats
    ],
    recommendedTrainers: [
      {
        id: 'usr_trainer_04',
        name: 'Prof. Alok Mukherjee',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        designation: 'Chief Submersible Systems Lead',
        department: 'Deep Ocean Engineering Group',
        organization: 'National Institute of Ocean Technology (NIOT)',
        expertise: ['MATSYA-6000 Submersible', 'USBL Positioning', 'Pressure Hull Safety'],
        experienceYears: 14.0,
        certifications: ['Chief Marine Architect (DNV-GL)', 'NIOT Mission Commander'],
        rating: 4.95,
        traineeCount: 34,
        trainingPerformanceScore: 99,
        availability: 'Immediate',
        matchPercentage: 97,
        matchRationale: '97% Match: Primary engineering designer of MATSYA-6000 titanium personnel sphere with direct test dive experience.',
      },
    ],
  },
  {
    id: 'msn_tsunami',
    code: 'MOES-MSN-2026-TSU',
    name: 'Indian Ocean Tsunami Early Warning System (ITEWS 24/7 Operations)',
    category: 'Disaster Response',
    description: 'Round-the-clock seismic inversion, bottom pressure recorder (BPR) telemetry, and multi-sensor tsunami wave arrival time modeling for 28 Indian Ocean rim countries.',
    leadInstitute: 'Indian National Centre for Ocean Information Services (INCOIS Hyderabad)',
    readinessPercentage: 88,
    totalWorkforceAssigned: 112,
    qualifiedCount: 92,
    needsTrainingCount: 14,
    notQualifiedCount: 6,
    status: 'Deployment Ready',
    requiredCompetencies: [
      { name: 'Seismic Moment Tensor Inversion (<5 min turnaround)', category: 'Domain & Research', requiredLevel: 'Advanced', minScore: 85 },
      { name: 'BPR & Tide Gauge Sensor Network Real-Time QA/QC', category: 'Oceanographic', requiredLevel: 'Advanced', minScore: 82 },
      { name: 'TUNAMI-N2 Inundation Wave Propagation Modeling', category: 'Oceanographic', requiredLevel: 'Proficient', minScore: 78 },
    ],
    requiredCertifications: [
      'UNESCO-IOC Certified Tsunami Warning Focal Point (TWFP)',
      'INCOIS 24/7 Crisis Command Operator',
    ],
    criticalSkillGaps: [
      'Outer-rise earthquake fault geometry rapid classification',
    ],
    availableExperts: [
      { id: 'exp_06', name: 'Dr. Srinivasa Kumar', designation: 'Head ITEWS Center', institute: 'INCOIS Hyderabad' },
    ],
    recommendedCourses: [
      'crs_04', // Coastal Hydrodynamics & Inundation
      'crs_05', // Oceanographic Big Data
    ],
    recommendedTrainers: [
      {
        id: 'usr_trainer_03',
        name: 'Dr. K. Radhakrishnan',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        designation: 'Director of Coastal Modeling',
        department: 'Ocean Observation Services',
        organization: 'INCOIS Hyderabad',
        expertise: ['Tsunami Dynamics', 'BPR Buoy Networks', 'Crisis Alert Protocols'],
        experienceYears: 11.0,
        certifications: ['UNESCO-IOC Lead Observer', 'INCOIS Crisis Commander'],
        rating: 4.8,
        traineeCount: 64,
        trainingPerformanceScore: 94,
        availability: 'Immediate',
        matchPercentage: 94,
        matchRationale: '94% Match: Former operational duty officer with 10+ major mock drills coordinated across Andaman and Sunda trench.',
      },
    ],
  },
  {
    id: 'msn_cryosphere',
    code: 'MOES-MSN-2026-POL',
    name: 'Antarctic & Himalayan Cryosphere Mass Balance and Sea-Ice Dynamics',
    category: 'Climate & Cryosphere',
    description: 'Radar altimetry, ground-penetrating radar surveys, and glacial lake outburst flood (GLOF) monitoring across Bharati, Maitri, and Himalayan research stations.',
    leadInstitute: 'National Centre for Polar and Ocean Research (NCPOR Goa)',
    readinessPercentage: 72,
    totalWorkforceAssigned: 62,
    qualifiedCount: 35,
    needsTrainingCount: 18,
    notQualifiedCount: 9,
    status: 'Critical Preparedness',
    requiredCompetencies: [
      { name: 'SAR Interferometry & Ice Velocity Mapping', category: 'Domain & Research', requiredLevel: 'Advanced', minScore: 82 },
      { name: 'Glaciological Energy Balance & Mass Balance Modeling', category: 'Domain & Research', requiredLevel: 'Advanced', minScore: 80 },
      { name: 'Extreme Polar Survival & Telemetry Maintenance', category: 'Engineering', requiredLevel: 'Proficient', minScore: 75 },
    ],
    requiredCertifications: [
      'NCPOR Polar Expedition Certified Researcher',
      'ISRO SAR Remote Sensing Specialist',
    ],
    criticalSkillGaps: [
      'CryoSat-2 & ICESat-2 data fusion for sub-glacial lake detection',
      'GLOF early warning sensor telemetry in -35°C Himalayan passes',
    ],
    availableExperts: [
      { id: 'exp_07', name: 'Dr. Thamban Meloth', designation: 'Director NCPOR & Ice Core Lead', institute: 'NCPOR Goa' },
    ],
    recommendedCourses: [
      'crs_06', // Satellite Remote Sensing & SAR Altimetry
    ],
    recommendedTrainers: [
      {
        id: 'usr_trainer_05',
        name: 'Dr. Sunita Banerjee',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        designation: 'Senior Polar Scientist',
        department: 'Cryosphere & Polar Studies',
        organization: 'NCPOR Goa',
        expertise: ['Ice Sheet Mass Balance', 'SAR Interferometry', 'GLOF Modeling'],
        experienceYears: 9.0,
        certifications: ['NCPOR 3-Time Antarctic Expedition Leader', 'ESA Earth Engine Fellow'],
        rating: 4.85,
        traineeCount: 28,
        trainingPerformanceScore: 95,
        availability: 'Immediate',
        matchPercentage: 95,
        matchRationale: '95% Match: 3 Antarctic wintering expeditions; published 22 peer-reviewed papers on Bharati ice shelf calving mechanics.',
      },
    ],
  },
];

export const ROLE_COMPETENCY_SPECS: RoleCompetencySpec[] = [
  {
    roleId: 'role_cyclone_forecaster',
    roleTitle: 'Operational Tropical Cyclone Forecaster',
    department: 'India Meteorological Department (IMD)',
    description: 'Responsible for issuing cyclone watches, track warnings, intensity estimates (Dvorak technique), and landfall advisories.',
    requiredCompetencies: [
      { skillName: 'Tropical Cyclogenesis & Shear Analysis', requiredLevel: 'Expert', minScore: 85 },
      { skillName: 'Numerical Weather Prediction (WRF-ARW)', requiredLevel: 'Advanced', minScore: 80 },
      { skillName: 'Doppler Weather Radar Interpretation', requiredLevel: 'Advanced', minScore: 80 },
      { skillName: 'Coastal Storm Surge Hydrodynamics', requiredLevel: 'Intermediate', minScore: 70 },
      { skillName: 'Crisis Communications & SOP Protocols', requiredLevel: 'Advanced', minScore: 80 },
    ],
  },
  {
    roleId: 'role_physical_oceanographer',
    roleTitle: 'Physical Oceanographer & Data Assimilationist',
    department: 'INCOIS Hyderabad',
    description: 'Processes in-situ profiling floats (ARGO), gliders, and mooring arrays to construct ocean state forecasts and marine advisory bulletins.',
    requiredCompetencies: [
      { skillName: 'ARGO Profiling & CTD Sensor Quality Control', requiredLevel: 'Advanced', minScore: 80 },
      { skillName: 'Ocean Circulation & Ekman Dynamics', requiredLevel: 'Advanced', minScore: 82 },
      { skillName: 'Satellite Altimetry & Geostrophic Velocity', requiredLevel: 'Intermediate', minScore: 75 },
      { skillName: 'Spatial SQL & PostGIS Pipelines', requiredLevel: 'Intermediate', minScore: 72 },
      { skillName: 'Python for Oceanography (Xarray, Cartopy)', requiredLevel: 'Advanced', minScore: 80 },
    ],
  },
  {
    roleId: 'role_disaster_officer',
    roleTitle: 'Coastal Disaster Management Officer',
    department: 'Disaster Management Directorate (MoES)',
    description: 'Coordinates multi-agency emergency response, early warning dissemination, evacuation timing, and impact zone mapping.',
    requiredCompetencies: [
      { skillName: 'Coastal Storm Surge Hydrodynamics', requiredLevel: 'Intermediate', minScore: 70 },
      { skillName: 'Tsunami Hazard Inundation Mapping', requiredLevel: 'Advanced', minScore: 80 },
      { skillName: 'Multi-Hazard Risk Assessment', requiredLevel: 'Advanced', minScore: 85 },
      { skillName: 'Emergency Satellite Comms (INSAT/MSS)', requiredLevel: 'Intermediate', minScore: 72 },
      { skillName: 'Inter-Agency Coordination (NDRF, SDMA)', requiredLevel: 'Expert', minScore: 90 },
    ],
  },
  {
    roleId: 'role_climate_modeler',
    roleTitle: 'Climate Projection & Coupled Modeler',
    department: 'Indian Institute of Tropical Meteorology (IITM Pune)',
    description: 'Conducts high-resolution climate projections, CMIP6 multi-model ensemble validation, and monsoon teleconnection studies.',
    requiredCompetencies: [
      { skillName: 'Coupled Global Climate Models (IITM ESM)', requiredLevel: 'Expert', minScore: 88 },
      { skillName: 'Statistical & Dynamical Downscaling', requiredLevel: 'Advanced', minScore: 82 },
      { skillName: 'HPC Parallel Programming (MPI/OpenMP)', requiredLevel: 'Advanced', minScore: 80 },
      { skillName: 'Monsoon Intra-Seasonal Oscillation (MISO)', requiredLevel: 'Advanced', minScore: 85 },
      { skillName: 'NetCDF & Big Data Processing', requiredLevel: 'Advanced', minScore: 82 },
    ],
  },
];

export const CRITICAL_RISK_SKILLS: CriticalRiskSkill[] = [
  {
    id: 'crit_01',
    skillName: 'Coupled Ocean-Atmospheric HPC Kernel Tuning (MOM6 / WRF C-Grid)',
    category: 'Engineering & HPC',
    domain: 'High Performance Computing',
    expertCount: 2,
    riskLevel: 'CRITICAL',
    impactDescription: 'Only 2 senior scientists nationally possess low-level MPI Fortran domain-decomposition expertise for the MoES Pratyush & Mihir supercomputer kernels. Retirement within 3 years threatens monsoon forecast batch SLAs.',
    primaryExperts: [
      { id: 'exp_11', name: 'Dr. S. K. Roy', designation: 'Chief HPC Architect', institute: 'IITM Pune', yearsToRetirement: 1.5 },
      { id: 'exp_12', name: 'Dr. A. V. Rao', designation: 'Senior Parallel Modeling Lead', institute: 'NCMRWF Noida', yearsToRetirement: 2.8 },
    ],
    potentialSuccessors: [
      { id: 'usr_trainee_03', name: 'Meera Shah', designation: 'Meteorological AI Specialist', currentLevel: 'Proficient', readinessScore: 74 },
      { id: 'usr_trainee_02', name: 'Rahul Menon', designation: 'Atmospheric Data Scientist', currentLevel: 'Developing', readinessScore: 62 },
    ],
    recommendedActions: [
      'Enroll 4 high-potential scientists into 6-month intensive HPC kernel residency with Dr. Roy',
      'Record high-definition video walkthroughs and annotated source code repositories in MoES Knowledge Hub',
      'Establish dual-custody code review for all coupled model patches',
    ],
    preservationStatus: 'Urgent SOP Capture',
  },
  {
    id: 'crit_02',
    skillName: 'MATSYA-6000 Deep Titanium Pressure Hull Ultrasonic Diagnostics',
    category: 'Engineering',
    domain: 'Deep Sea Exploration',
    expertCount: 3,
    riskLevel: 'HIGH',
    impactDescription: 'Sub-surface acoustic and ultrasonic flaw detection at 600 bar hydrostatic pressure requires specialized ISO/DNV certification held by only 3 NIOT engineers.',
    primaryExperts: [
      { id: 'exp_13', name: 'Prof. Alok Mukherjee', designation: 'Chief Submersible Lead', institute: 'NIOT Chennai', yearsToRetirement: 4.0 },
      { id: 'exp_14', name: 'Dr. V. Murthy', designation: 'Materials & Non-Destructive Testing Lead', institute: 'NIOT Chennai', yearsToRetirement: 3.2 },
      { id: 'exp_15', name: 'Dr. P. Joshi', designation: 'Pressure Testing Facility Lead', institute: 'NIOT Chennai', yearsToRetirement: 5.5 },
    ],
    potentialSuccessors: [
      { id: 'usr_trainee_04', name: 'Arjun Rao', designation: 'Ocean Instrumentation Engineer', currentLevel: 'Developing', readinessScore: 68 },
    ],
    recommendedActions: [
      'Fund DNV-GL Non-Destructive Testing Level III certification for Arjun Rao and 2 additional junior engineers',
      'Archive detailed calibration manuals for hydrostatic testing chamber into Institutional Knowledge Hub',
    ],
    preservationStatus: 'Mentorship Underway',
  },
  {
    id: 'crit_03',
    skillName: 'Antarctic Ice-Core Gas Chromatography & Paleoclimate Inversion',
    category: 'Domain & Research',
    domain: 'Polar Paleoclimatology',
    expertCount: 2,
    riskLevel: 'HIGH',
    impactDescription: 'Continuous-flow methane and delta-O18 isotope extraction from 400m sub-polar ice cores relies on a custom mass spectrometer setup operated by 2 researchers.',
    primaryExperts: [
      { id: 'exp_16', name: 'Dr. Thamban Meloth', designation: 'Director NCPOR', institute: 'NCPOR Goa', yearsToRetirement: 3.0 },
      { id: 'exp_17', name: 'Dr. B. L. Reddy', designation: 'Chief Mass Spectrometry Lead', institute: 'NCPOR Goa', yearsToRetirement: 2.2 },
    ],
    potentialSuccessors: [
      { id: 'usr_trainee_01', name: 'Ananya Sharma', designation: 'Junior Oceanographic Data Analyst', currentLevel: 'Developing', readinessScore: 58 },
    ],
    recommendedActions: [
      'Schedule 8-week cross-training rotation at NCPOR Clean Room facility',
      'Create step-by-step SOP multimedia module for vacuum extraction manifold',
    ],
    preservationStatus: 'Secure Archive',
  },
];

export const PASSPORT_SAMPLE_DATA = {
  employeeId: 'MOES-EMP-2026-0489',
  nationalIdMasked: 'XXXX-XXXX-8921',
  wmoLicenseNo: 'WMO-IND-2026-A92',
  qualifications: [
    { degree: 'M.Tech in Physical Oceanography', institution: 'IIT Kharagpur & INCOIS Joint Program', year: '2023', distinction: 'First Class with Gold Medal' },
    { degree: 'B.Tech in Applied Geophysics', institution: 'Andhra University College of Engineering', year: '2021', distinction: 'University Rank #2' },
  ],
  experience: '3.8 Years in Operational Marine Observation & MoES Autonomous Fleet Management',
  securityClearance: 'Level-2 Confidential (MoES / Ocean Data Governance)',
  qrVerificationUrl: 'https://capacityconnect.moes.gov.in/verify/MOES-EMP-2026-0489',
  areasOfStrength: [
    'ARGO Float CTD Calibration & Temperature Profile Interpretation',
    'PostGIS & GeoJSON Spatial Telemetry Querying',
    'Python Marine Analytics (Xarray, NetCDF4, Cartopy)',
    'Rapid Data Pipeline Debugging & Sensor Drift Correction',
  ],
  areasRequiringImprovement: [
    'Mesoscale Cyclone Wind Field Inversion (WRF-ARW)',
    'Coastal Hydrodynamic Storm Surge Inundation Modeling (ADCIRC)',
    'High-Performance Computing MPI Domain Decomposition',
  ],
  verifiedSkills: [
    { skillName: 'ARGO Profiling & Ocean CTD Telemetry', category: 'Oceanographic', level: 'Expert', score: 94, verifiedDate: '14 Feb 2026', verifiedBy: 'INCOIS Validation Board' },
    { skillName: 'Spatial SQL & PostGIS Analytics', category: 'AI & Data', level: 'Advanced', score: 86, verifiedDate: '10 Jan 2026', verifiedBy: 'MoES Data Architecture Team' },
    { skillName: 'Ocean Circulation & Ekman Dynamics', category: 'Domain & Research', level: 'Advanced', score: 82, verifiedDate: '28 Nov 2025', verifiedBy: 'Prof. Alok Mukherjee' },
    { skillName: 'Python Scientific Stack (Xarray / MetPy)', category: 'AI & Data', level: 'Advanced', score: 88, verifiedDate: '15 Oct 2025', verifiedBy: 'MoES Tech Academy' },
  ] as CompetencyPassportSkill[],
  inProgressSkills: [
    { skillName: 'WRF-ARW Numerical Modeling', category: 'Atmospheric', level: 'Intermediate', score: 62, targetScore: 80, recommendation: 'Complete Module 4: High-Resolution Grid Nesting' },
    { skillName: 'Coastal Storm Surge Hydrodynamics', category: 'Oceanographic', level: 'Developing', score: 48, targetScore: 75, recommendation: 'Enroll in Coastal Inundation Modeling Masterclass' },
    { skillName: 'Tropical Cyclone Track Forecasting', category: 'Atmospheric', level: 'Intermediate', score: 58, targetScore: 85, recommendation: 'Take Adaptive Assessment on Cyclogenesis Mechanics' },
  ] as CompetencyPassportSkill[],
  skillGaps: [
    { skillName: 'Doppler Radar Velocity De-Aliasing', category: 'Engineering', level: 'Beginner', score: 32, targetScore: 78, recommendation: 'Critical Mission Requirement for Cyclone Advisory: Priority Training' },
    { skillName: 'Titanium Submersible Hull Diagnostics', category: 'Engineering', level: 'Beginner', score: 24, targetScore: 70, recommendation: 'Elective Deep Sea Mission Pathway' },
  ] as CompetencyPassportSkill[],
};

export const SKILL_GRAPH_NODES = [
  // Departments
  { id: 'dept_imd', label: 'IMD New Delhi', type: 'department', group: 'dept', count: 480 },
  { id: 'dept_incois', label: 'INCOIS Hyderabad', type: 'department', group: 'dept', count: 320 },
  { id: 'dept_niot', label: 'NIOT Chennai', type: 'department', group: 'dept', count: 240 },
  { id: 'dept_ncmrwf', label: 'NCMRWF Noida', type: 'department', group: 'dept', count: 180 },

  // Skills
  { id: 'sk_cyclone', label: 'Cyclone Forecasting', type: 'skill', group: 'skill', level: 'Critical Gap', demand: 'High' },
  { id: 'sk_argo', label: 'ARGO CTD Telemetry', type: 'skill', group: 'skill', level: 'Strong', demand: 'Moderate' },
  { id: 'sk_wrf', label: 'WRF-ARW Modeling', type: 'skill', group: 'skill', level: 'Developing', demand: 'High' },
  { id: 'sk_usbl', label: 'USBL Subsea Positioning', type: 'skill', group: 'skill', level: 'Critical Risk', demand: 'Specialized' },
  { id: 'sk_surge', label: 'Coastal Storm Surge', type: 'skill', group: 'skill', level: 'Moderate', demand: 'High' },

  // Trainers
  { id: 'tr_rajesh', label: 'Dr. Rajesh Menon', type: 'trainer', group: 'trainer', rating: '4.9★', role: 'Lead Mentor' },
  { id: 'tr_vandana', label: 'Dr. Vandana Hegde', type: 'trainer', group: 'trainer', rating: '4.8★', role: 'NWP Lead' },
  { id: 'tr_alok', label: 'Prof. Alok Mukherjee', type: 'trainer', group: 'trainer', rating: '4.95★', role: 'Deep Sea Lead' },

  // Courses
  { id: 'crs_cyc_adv', label: 'Adv. Cyclone Forecasting', type: 'course', group: 'course', enrolled: 142 },
  { id: 'crs_wrf_lab', label: 'WRF-ARW 3km Lab', type: 'course', group: 'course', enrolled: 98 },
  { id: 'crs_sam_ops', label: 'Samudrayaan Operations', type: 'course', group: 'course', enrolled: 34 },

  // Certifications
  { id: 'cert_wmo', label: 'WMO Senior Forecaster', type: 'certification', group: 'cert' },
  { id: 'cert_incois', label: 'INCOIS Marine Specialist', type: 'certification', group: 'cert' },
];

export const SKILL_GRAPH_LINKS = [
  { source: 'dept_imd', target: 'sk_cyclone', label: 'Primary Mission Domain' },
  { source: 'dept_imd', target: 'sk_wrf', label: 'Operational NWP' },
  { source: 'dept_incois', target: 'sk_argo', label: 'In-Situ Fleet Custodian' },
  { source: 'dept_incois', target: 'sk_surge', label: 'Surge Advisory Services' },
  { source: 'dept_niot', target: 'sk_usbl', label: 'Deep Ocean Mission Lead' },
  
  { source: 'tr_rajesh', target: 'sk_cyclone', label: 'Expert Author' },
  { source: 'tr_rajesh', target: 'crs_cyc_adv', label: 'Course Lead' },
  { source: 'tr_vandana', target: 'sk_wrf', label: 'Lead Specialist' },
  { source: 'tr_vandana', target: 'crs_wrf_lab', label: 'Course Lead' },
  { source: 'tr_alok', target: 'sk_usbl', label: 'Principal Architect' },
  { source: 'tr_alok', target: 'crs_sam_ops', label: 'Mission Commander' },

  { source: 'crs_cyc_adv', target: 'cert_wmo', label: 'Accreditation Pathway' },
  { source: 'crs_wrf_lab', target: 'cert_wmo', label: 'Technical Prerequisite' },
  { source: 'sk_argo', target: 'cert_incois', label: 'Verification Standard' },
];
