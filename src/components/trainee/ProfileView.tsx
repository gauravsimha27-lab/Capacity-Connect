import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Mail,
  Building2,
  Award,
  Calendar,
  Shield,
  FileCheck2,
  Clock,
  Sparkles,
  Zap,
  AlertTriangle,
  Save,
  RefreshCw,
  Lock,
  CheckCircle2,
  Plus,
  Trash2,
  Edit3,
  GraduationCap,
  Briefcase,
  Globe2,
  BookOpen,
  Tag,
  CheckCircle,
  ExternalLink,
  X
} from 'lucide-react';
import { QualificationItem, WorkExperienceItem } from '../../types';

export const ProfileView: React.FC = () => {
  const {
    currentUser,
    role,
    competencies,
    updateUserProfile,
    addQualification,
    removeQualification,
    addWorkExperience,
    removeWorkExperience,
    updateResearchInterests,
    sessionRemainingSeconds,
    triggerSessionWarning,
    extendSession,
    saveProgress,
    lastProgressSavedAt
  } = useApp();

  const [isEditingBasics, setIsEditingBasics] = useState(false);
  const [basicForm, setBasicForm] = useState({
    name: currentUser.name || '',
    designation: currentUser.designation || '',
    department: currentUser.department || '',
    organization: currentUser.organization || '',
    wmoLicenseNumber: currentUser.wmoLicenseNumber || 'WMO-MET-IN-4892'
  });

  // Qualification Form Modal State
  const [isQualModalOpen, setIsQualModalOpen] = useState(false);
  const [qualForm, setQualForm] = useState<Omit<QualificationItem, 'id'>>({
    degree: '',
    field: '',
    institution: '',
    year: '2025',
    gradeOrCgpa: '',
    wmoAccredited: true
  });

  // Experience Form Modal State
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [expForm, setExpForm] = useState<{
    title: string;
    organization: string;
    period: string;
    location: string;
    expeditionOrProject: string;
    achievementsText: string;
  }>({
    title: '',
    organization: '',
    period: '',
    location: '',
    expeditionOrProject: '',
    achievementsText: ''
  });

  // Research Interests State
  const [interestInput, setInterestInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(Math.max(0, totalSeconds) / 60);
    const secs = Math.max(0, totalSeconds) % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleManualSave = () => {
    saveProgress();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleSaveBasics = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(basicForm);
    setIsEditingBasics(false);
  };

  const handleAddQualification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qualForm.degree.trim() || !qualForm.institution.trim()) return;
    addQualification(qualForm);
    setQualForm({
      degree: '',
      field: '',
      institution: '',
      year: '2025',
      gradeOrCgpa: '',
      wmoAccredited: true
    });
    setIsQualModalOpen(false);
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expForm.title.trim() || !expForm.organization.trim()) return;
    const achievements = expForm.achievementsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    addWorkExperience({
      title: expForm.title,
      organization: expForm.organization,
      period: expForm.period,
      location: expForm.location,
      expeditionOrProject: expForm.expeditionOrProject,
      achievements: achievements.length > 0 ? achievements : ['Executed observational research protocols aligned with MoES quality standards.']
    });

    setExpForm({
      title: '',
      organization: '',
      period: '',
      location: '',
      expeditionOrProject: '',
      achievementsText: ''
    });
    setIsExpModalOpen(false);
  };

  const handleAddInterest = () => {
    if (!interestInput.trim()) return;
    const current = currentUser.researchInterests || [];
    if (!current.includes(interestInput.trim())) {
      updateResearchInterests([...current, interestInput.trim()]);
    }
    setInterestInput('');
  };

  const handleRemoveInterest = (interest: string) => {
    const current = currentUser.researchInterests || [];
    updateResearchInterests(current.filter(i => i !== interest));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Profile Header Card */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-cyan-500/50 shadow-lg"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold text-white">{currentUser.name}</h2>
                <span className="bg-blue-950 text-cyan-300 border border-blue-800/60 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {role.toUpperCase()}
                </span>
                <button
                  id="profile-edit-basics-toggle-btn"
                  onClick={() => setIsEditingBasics(!isEditingBasics)}
                  className="p-1 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition cursor-pointer"
                  title="Edit Designation and Department"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-300 font-semibold mt-0.5">{currentUser.designation}</p>
              <p className="text-xs text-slate-400 mt-0.5">{currentUser.department} • {currentUser.organization}</p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 text-xs text-left sm:text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400">MoES Scientist ID</span>
              <div className="font-mono text-cyan-400 font-bold mt-0.5">MOES-INCOIS-7294</div>
            </div>
            <div className="bg-emerald-950/40 border border-emerald-800/40 px-3 py-1 rounded-xl text-[11px] text-emerald-300 flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>WMO License: {currentUser.wmoLicenseNumber || 'WMO-MET-IN-4892'}</span>
            </div>
          </div>
        </div>

        {/* Inline Basic Edit Form */}
        {isEditingBasics && (
          <form onSubmit={handleSaveBasics} className="p-4 bg-slate-950 rounded-xl border border-cyan-800/40 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-2">
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Identity & Organizational Details</span>
              </span>
              <button
                type="button"
                onClick={() => setIsEditingBasics(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  value={basicForm.name}
                  onChange={e => setBasicForm({ ...basicForm, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Designation</label>
                <input
                  type="text"
                  value={basicForm.designation}
                  onChange={e => setBasicForm({ ...basicForm, designation: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Division / Department</label>
                <input
                  type="text"
                  value={basicForm.department}
                  onChange={e => setBasicForm({ ...basicForm, department: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-medium">WMO License ID</label>
                <input
                  type="text"
                  value={basicForm.wmoLicenseNumber}
                  onChange={e => setBasicForm({ ...basicForm, wmoLicenseNumber: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingBasics(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Overall Competency</span>
            <div className="text-xl font-extrabold text-cyan-400 mt-1">{currentUser.overallCompetency}%</div>
            <span className="text-[10px] text-emerald-400 font-semibold">+14% Growth this cycle</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Total Learning Hours</span>
            <div className="text-xl font-extrabold text-white mt-1">{currentUser.learningHours.toFixed(1)}h</div>
            <span className="text-[10px] text-slate-400">Target: 50.0h / Year</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Courses Completed</span>
            <div className="text-xl font-extrabold text-emerald-400 mt-1">{currentUser.coursesCompleted}</div>
            <span className="text-[10px] text-cyan-400">2 Certifications Active</span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Accumulated XP</span>
            <div className="text-xl font-extrabold text-amber-400 mt-1">{currentUser.xp} XP</div>
            <span className="text-[10px] text-amber-400/80">Rank: Senior Scholar</span>
          </div>
        </div>
      </div>

      {/* Academic Qualifications Section */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Academic Qualifications & Meteorological Degrees
            </h3>
          </div>
          <button
            id="profile-add-qual-btn"
            onClick={() => setIsQualModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Qualification</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(currentUser.qualifications || []).map(q => (
            <div
              key={q.id}
              className="p-4 bg-slate-950 rounded-xl border border-slate-800 relative hover:border-slate-700 transition flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-extrabold text-white leading-snug">{q.degree}</span>
                  <button
                    onClick={() => removeQualification(q.id)}
                    className="text-slate-500 hover:text-rose-400 transition cursor-pointer p-1"
                    title="Remove Qualification"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-cyan-400 font-semibold mt-1">{q.field}</p>
                <p className="text-[11px] text-slate-300 mt-1 flex items-center space-x-1">
                  <Building2 className="w-3 h-3 text-slate-400 inline shrink-0" />
                  <span>{q.institution}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                <div className="text-slate-400">
                  <span>Class of {q.year}</span> • <span className="text-emerald-400 font-semibold">{q.gradeOrCgpa}</span>
                </div>
                {q.wmoAccredited && (
                  <span className="px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50 font-bold">
                    WMO Verified
                  </span>
                )}
              </div>
            </div>
          ))}

          {(!currentUser.qualifications || currentUser.qualifications.length === 0) && (
            <div className="col-span-full py-8 text-center bg-slate-950 rounded-xl border border-dashed border-slate-800">
              <GraduationCap className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No academic qualifications recorded yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Operational Work Experience & Expeditions */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Work Experience, Research Postings & Scientific Expeditions
            </h3>
          </div>
          <button
            id="profile-add-exp-btn"
            onClick={() => setIsExpModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Experience / Mission</span>
          </button>
        </div>

        <div className="space-y-4">
          {(currentUser.workExperience || []).map(exp => (
            <div
              key={exp.id}
              className="p-5 bg-slate-950 rounded-xl border border-slate-800 relative hover:border-slate-700 transition space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-extrabold text-white">{exp.title}</h4>
                    <span className="text-xs text-slate-400 font-semibold">• {exp.organization}</span>
                  </div>
                  {exp.expeditionOrProject && (
                    <div className="flex items-center space-x-1.5 text-xs text-cyan-400 font-semibold mt-0.5">
                      <Globe2 className="w-3.5 h-3.5" />
                      <span>{exp.expeditionOrProject}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                    {exp.period} • {exp.location}
                  </span>
                  <button
                    onClick={() => removeWorkExperience(exp.id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition cursor-pointer"
                    title="Remove Experience"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Achievements Bullet Points */}
              <ul className="space-y-1.5 text-xs text-slate-300 pl-4 list-disc marker:text-cyan-500">
                {exp.achievements.map((ach, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {(!currentUser.workExperience || currentUser.workExperience.length === 0) && (
            <div className="py-8 text-center bg-slate-950 rounded-xl border border-dashed border-slate-800">
              <Briefcase className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No operational postings or expedition track records logged.</p>
            </div>
          )}
        </div>
      </div>

      {/* Research Specializations & Scientific Focus Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Research Specializations & Focus Domains
              </h3>
            </div>
            <span className="text-[10px] text-slate-400">AI Recommendation Tags</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            These focus areas feed directly into the Capacity Connect AI recommendation engine to pair you with specialized MoES live radar feeds and training modules.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {(currentUser.researchInterests || []).map(interest => (
              <span
                key={interest}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-950/70 text-cyan-300 border border-cyan-800/60"
              >
                <span>{interest}</span>
                <button
                  onClick={() => handleRemoveInterest(interest)}
                  className="hover:text-rose-400 transition cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-2 pt-3">
            <input
              type="text"
              placeholder="e.g. Cyclone Track Ensemble Modeling..."
              value={interestInput}
              onChange={e => setInterestInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddInterest(); } }}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={handleAddInterest}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tag</span>
            </button>
          </div>
        </div>

        {/* Verified Core Competency Skills Checklist */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Verified Skills & Technical Competencies
              </h3>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">Bloom Taxonomy Aligned</span>
          </div>

          <div className="space-y-2.5">
            {(currentUser.skillsList || [
              { name: 'Python (Xarray, MetPy, Cartopy)', level: 'Advanced', verified: true },
              { name: 'Doppler Radar Reflectivity Interpretation', level: 'Developing', verified: true },
              { name: 'PostGIS Oceanographic Spatial Queries', level: 'Proficient', verified: true },
              { name: 'NetCDF-4 & GRIB2 Data Wrangling', level: 'Advanced', verified: true },
              { name: 'Deep Sea Sonar & Subsea Telemetry', level: 'Beginner', verified: false }
            ]).map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-xs"
              >
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className={`w-4 h-4 ${skill.verified ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span className="font-semibold text-white">{skill.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    skill.level === 'Advanced' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                    skill.level === 'Proficient' ? 'bg-blue-950 text-cyan-300 border border-blue-800' :
                    'bg-slate-800 text-slate-300'
                  }`}>
                    {skill.level}
                  </span>
                  {skill.verified ? (
                    <span className="text-[10px] text-emerald-400 font-bold">Verified</span>
                  ) : (
                    <span className="text-[10px] text-amber-400 font-bold">Unverified</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Account & Institutional Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-3">
            Institutional Affiliation Details
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Institutional Email:</span>
              <span className="text-white font-mono">{currentUser.email}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Primary Division:</span>
              <span className="text-white">{currentUser.department}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Reporting Officer:</span>
              <span className="text-white">Dr. Rajesh Menon (Trainer Lead)</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Security Clearance:</span>
              <span className="text-emerald-400 font-bold">Level 2 (Scientific Telemetry)</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-3">
            Active Capacity Track
          </h3>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-[10px] font-bold uppercase bg-blue-950 text-cyan-300 px-2 py-0.5 rounded">
              National Priority Track
            </span>
            <h4 className="font-extrabold text-white text-sm">
              Ocean Data & Climate Modeling Specialization (2026)
            </h4>
            <p className="text-slate-400 leading-relaxed">
              Targeted to build specialized Indian workforce capacity across high-resolution satellite remote sensing, autonomous Argo float telemetry, and deep learning PINNs.
            </p>
          </div>
        </div>
      </div>

      {/* MoES Session Security & Inactivity Safeguard Card */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Session Security & Inactivity Safeguard (MoES Sec 4.2)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-full self-start sm:self-auto">
            Auto-Save Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-[10.5px] text-slate-400 uppercase font-semibold">Session Lifetime</span>
            <div className="text-base font-bold text-white mt-1">15 Minutes</div>
            <p className="text-[10.5px] text-slate-400 mt-0.5">Mandated maximum idle duration</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-[10.5px] text-slate-400 uppercase font-semibold">Warning Notification</span>
            <div className="text-base font-bold text-amber-400 mt-1">2 Minutes Prior</div>
            <p className="text-[10.5px] text-slate-400 mt-0.5">Triggers interactive warning modal</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-[10.5px] text-slate-400 uppercase font-semibold">Current Time Remaining</span>
            <div className={`text-base font-mono font-black mt-1 ${sessionRemainingSeconds <= 120 ? 'text-rose-400 animate-pulse' : 'text-cyan-400'}`}>
              {formatTime(sessionRemainingSeconds)}
            </div>
            <p className="text-[10.5px] text-slate-400 mt-0.5">Last saved: {lastProgressSavedAt || 'Just now'}</p>
          </div>
        </div>

        {/* Interactive Controls for Session Management */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            id="profile-test-session-warning-btn"
            onClick={triggerSessionWarning}
            className="py-2.5 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Simulate 2-Minute Timeout Warning Modal</span>
          </button>

          <button
            onClick={extendSession}
            className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-white" />
            <span>Extend Session (+15 Mins)</span>
          </button>

          <button
            onClick={handleManualSave}
            className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4 text-emerald-400" />
            <span>{savedSuccess ? 'Snapshot Saved!' : 'Save Progress Snapshot Now'}</span>
          </button>
        </div>
      </div>

      {/* Modal: Add Qualification */}
      {isQualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Add Academic Qualification</h3>
              </div>
              <button
                onClick={() => setIsQualModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddQualification} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Degree Title</label>
                <input
                  type="text"
                  placeholder="e.g. M.Sc. Ocean Dynamics & Climate Sciences"
                  required
                  value={qualForm.degree}
                  onChange={e => setQualForm({ ...qualForm, degree: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Specialization / Field of Study</label>
                <input
                  type="text"
                  placeholder="e.g. Hydrodynamic Numerical Modeling"
                  required
                  value={qualForm.field}
                  onChange={e => setQualForm({ ...qualForm, field: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">University / Institute</label>
                <input
                  type="text"
                  placeholder="e.g. IIT Madras / Cochin University of Science & Technology"
                  required
                  value={qualForm.institution}
                  onChange={e => setQualForm({ ...qualForm, institution: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Graduation Year</label>
                  <input
                    type="text"
                    placeholder="2025"
                    required
                    value={qualForm.year}
                    onChange={e => setQualForm({ ...qualForm, year: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Grade / CGPA</label>
                  <input
                    type="text"
                    placeholder="e.g. 9.1 CGPA / First Class"
                    required
                    value={qualForm.gradeOrCgpa}
                    onChange={e => setQualForm({ ...qualForm, gradeOrCgpa: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="wmo-accredited-checkbox"
                  checked={qualForm.wmoAccredited}
                  onChange={e => setQualForm({ ...qualForm, wmoAccredited: e.target.checked })}
                  className="rounded border-slate-800 text-cyan-600 focus:ring-cyan-500"
                />
                <label htmlFor="wmo-accredited-checkbox" className="text-slate-300 font-medium cursor-pointer">
                  World Meteorological Organization (WMO) Accredited Curriculum
                </label>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsQualModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold cursor-pointer transition flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save to Academic Dossier</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Experience / Expedition */}
      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Add Experience or Scientific Expedition</h3>
              </div>
              <button
                onClick={() => setIsExpModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExperience} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Role / Designation Title</label>
                <input
                  type="text"
                  placeholder="e.g. Polar Oceanographic Researcher"
                  required
                  value={expForm.title}
                  onChange={e => setExpForm({ ...expForm, title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Organization / Laboratory</label>
                <input
                  type="text"
                  placeholder="e.g. National Centre for Polar and Ocean Research (NCPOR)"
                  required
                  value={expForm.organization}
                  onChange={e => setExpForm({ ...expForm, organization: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Expedition / Mission Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 44th Indian Scientific Expedition to Antarctica"
                  value={expForm.expeditionOrProject}
                  onChange={e => setExpForm({ ...expForm, expeditionOrProject: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Period</label>
                  <input
                    type="text"
                    placeholder="e.g. Nov 2024 — Apr 2025"
                    required
                    value={expForm.period}
                    onChange={e => setExpForm({ ...expForm, period: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Location / Field Station</label>
                  <input
                    type="text"
                    placeholder="e.g. Maitri Station, Antarctica"
                    required
                    value={expForm.location}
                    onChange={e => setExpForm({ ...expForm, location: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Key Scientific Achievements (One per line)</label>
                <textarea
                  rows={3}
                  placeholder="Calibrated CTD probes on sea ice leads&#10;Deployed autonomous micro-meteorological towers"
                  value={expForm.achievementsText}
                  onChange={e => setExpForm({ ...expForm, achievementsText: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsExpModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold cursor-pointer transition flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Operational Record</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
