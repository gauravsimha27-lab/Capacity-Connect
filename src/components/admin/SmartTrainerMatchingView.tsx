import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MISSIONS_DATA } from '../../data/intelligenceMockData';
import { TrainerMatchItem } from '../../types';
import {
  Sparkles,
  Search,
  Star,
  CheckCircle2,
  Send,
  Calendar,
  Award,
  BookOpen,
  Users,
  Building2,
  Clock,
  ExternalLink,
  ChevronRight,
  Filter,
  Check
} from 'lucide-react';

export const SmartTrainerMatchingView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();
  const [selectedSkill, setSelectedSkill] = useState<string>('Cyclone Forecasting');
  const [minRating, setMinRating] = useState<number>(4.5);
  const [selectedTrainerModal, setSelectedTrainerModal] = useState<TrainerMatchItem | null>(null);

  const skillsList = [
    'Cyclone Forecasting',
    'WRF-ARW Numerical Weather Prediction',
    'Deep Ocean Submersible Operations (MATSYA-6000)',
    'Coastal Storm Surge Hydrodynamics',
    'Satellite Remote Sensing & Altimetry',
    'Tsunami Seismic Inversion (ITEWS)',
    'Coupled Ocean-Atmosphere HPC Kernels',
  ];

  // Candidates tailored to selection
  const candidateTrainers: TrainerMatchItem[] = [
    {
      id: 'usr_trainer_01',
      name: 'Dr. Rajesh Menon',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      designation: 'Chief Cyclogenesis Specialist & WMO Lead',
      department: 'Atmospheric Sciences Directorate',
      organization: 'India Meteorological Department (IMD)',
      expertise: ['Tropical Cyclone Genesis', 'WRF-ARW Modeling', 'Doppler Radar Inversion', 'Rapid Intensification'],
      experienceYears: 8.5,
      certifications: ['WMO Senior Meteorologist', 'IMD Lead Forecaster', 'NCMRWF HPC Fellow'],
      rating: 4.9,
      traineeCount: 52,
      trainingPerformanceScore: 98,
      availability: 'Immediate',
      matchPercentage: 96,
      matchRationale:
        '96% Match: Proven 8.5 years operational storm lead at IMD, 14 published advisories, 4.9★ trainee satisfaction, direct author of MoES 2026 Cyclone SOP.',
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
      matchRationale:
        '91% Match: Specialized in numerical boundary layer assimilation; verified author of NCMRWF Unified Model ensemble training module.',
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
      matchRationale:
        '87% Match: Superb hydrodynamic surge modeling expertise; slightly lower availability due to active UNESCO IOC working group commitments.',
    },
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
      matchPercentage: selectedSkill.includes('Submersible') ? 98 : 74,
      matchRationale:
        'Proven pioneer of deep ocean manned exploration engineering with 14 years field commissioning experience.',
    },
  ];

  const handleAssignCohort = (trainer: TrainerMatchItem) => {
    addToast(
      'success',
      'Cohort Assigned!',
      `${trainer.name} has been assigned as Primary Lead Trainer for "${selectedSkill}". Automated notification dispatched.`
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
                <Sparkles className="w-3 h-3 mr-1 text-cyan-300" />
                Capacity AI Matchmaker
              </span>
              <span className="text-slate-400 text-xs font-mono">Pedagogical Recommender</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
              Smart Trainer & Expert Matching
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mt-1">
              Finds, ranks, and matches top institutional trainers for any operational subject or emerging skill gap. Evaluates domain depth, field credentials, past trainee feedback ratings, and availability.
            </p>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
            <span className="text-cyan-400 font-bold block">42 Certified Trainers</span>
            <span className="text-[11px] text-slate-500">Across 6 MoES National Institutes</span>
          </div>
        </div>
      </div>

      {/* Requirement Selector */}
      <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Select Operational Requirement / Skill Domain:</span>
            </span>
            <p className="text-xs text-slate-400">System will instantly synthesize matching scores and justification</p>
          </div>

          {/* Quick Dropdown / Filter */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <select
              value={selectedSkill}
              onChange={e => setSelectedSkill(e.target.value)}
              className="bg-slate-950 text-slate-200 border border-slate-800 text-xs rounded-xl px-3 py-2 font-semibold focus:outline-none focus:border-cyan-500 cursor-pointer w-full sm:w-80"
            >
              {skillsList.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Requirement Pill summary */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase">Target Requirement</span>
              <h3 className="text-sm font-black text-white">{selectedSkill}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-400">Benchmarked: <strong className="text-emerald-400">3 Verified Experts</strong></span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Cohort Queue: <strong className="text-cyan-400">24 Trainees</strong></span>
          </div>
        </div>
      </div>

      {/* Ranked Trainer Matches Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
            <span>Ranked Recommendations for "{selectedSkill}"</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">Sorted by Match Index</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {candidateTrainers.map((trainer, idx) => (
            <div
              key={trainer.id}
              className="bg-slate-900 rounded-2xl border border-slate-800 hover:border-cyan-500/60 transition-all p-5 flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group"
            >
              <div className="space-y-3">
                {/* Header info & Match score */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={trainer.avatar}
                      alt={trainer.name}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-cyan-500/40"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {trainer.name}
                      </h4>
                      <p className="text-[11px] text-slate-400">{trainer.designation}</p>
                      <span className="text-[10px] text-slate-500 font-medium">{trainer.organization}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 text-xs font-black px-2.5 py-1 rounded-lg shadow-sm block">
                      {trainer.matchPercentage}% Match
                    </span>
                    <span className="text-[9.5px] text-slate-400 font-mono mt-0.5 block">Rank #{idx + 1}</span>
                  </div>
                </div>

                {/* AI Match Rationale */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 text-[11px] text-slate-300 leading-relaxed italic">
                  “{trainer.matchRationale}”
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">Experience</span>
                    <strong className="text-white font-bold">{trainer.experienceYears} Yrs</strong>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">Rating</span>
                    <strong className="text-amber-400 font-bold flex items-center justify-center space-x-0.5">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{trainer.rating}★</span>
                    </strong>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">Trainees</span>
                    <strong className="text-cyan-400 font-bold">{trainer.traineeCount}</strong>
                  </div>
                </div>

                {/* Certifications & Badges */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                    Accreditations & Specializations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {trainer.certifications.map((cert, cIdx) => (
                      <span
                        key={cIdx}
                        className="bg-slate-950 text-slate-300 text-[10px] px-2 py-0.5 rounded-lg border border-slate-800 flex items-center space-x-1"
                      >
                        <Award className="w-3 h-3 text-amber-400" />
                        <span>{cert}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] text-emerald-400 font-mono font-semibold">
                  ● {trainer.availability}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleAssignCohort(trainer)}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center space-x-1 cursor-pointer shadow-md shadow-blue-600/20"
                  >
                    <Send className="w-3 h-3" />
                    <span>Assign to Cohort</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
