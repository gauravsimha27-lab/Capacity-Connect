import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/soundEffects';
import {
  Sparkles,
  ArrowRight,
  Award,
  Layers,
  Shield,
  Network,
  Cpu,
  BarChart3,
  CheckCircle2,
  Database,
  Compass,
  FileCheck2,
  Users,
  Building2,
  GraduationCap,
  Scan,
  Camera,
  Check,
  Globe,
  Server,
  Cloud,
  Lock,
  Code2,
  Brain,
  ExternalLink,
  FileText,
  ChevronRight,
  Play,
  Moon,
  Sun,
  Bell,
  Send,
  HelpCircle,
  Laptop,
  User
} from 'lucide-react';

// Generated authentic imagery matching user screenshots
import parliamentHeroBg from '../../assets/images/parliament_hero_bg_1789134514479.jpg';
import courseManagementCardImg from '../../assets/images/course_management_card_1789134531073.jpg';
import trainerMatchingCardImg from '../../assets/images/trainer_matching_card_1789134546473.jpg';
import verifiedCertificateCardImg from '../../assets/images/verified_certificate_card_1789134562462.jpg';
import aiResumeCardImg from '../../assets/images/ai_resume_card_1789134579691.jpg';
import oceanSandboxCardImg from '../../assets/images/ocean_sandbox_card_1789134594579.jpg';
import digitalTwinCardImg from '../../assets/images/digital_twin_card_1789134610453.jpg';
import { GovernmentDepartments3D } from './GovernmentDepartments3D';
import { GlobalPartners3D } from './GlobalPartners3D';

export const LandingPage: React.FC = () => {
  const { setRole, setActiveTab, openAuthModal, addNotification, theme } = useApp();
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    department: 'Ministry of Earth Sciences (MoES)',
    message: ''
  });

  const handleLaunchPortal = (targetRole: 'trainee' | 'trainer' | 'admin' | 'public') => {
    sounds.playNavClick();
    if (targetRole === 'public') {
      setRole('public');
      setActiveTab('landing');
      return;
    }
    setRole('public');
    setActiveTab('login');
    openAuthModal('signin', targetRole);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    sounds.playAuthSuccess();
    addNotification({
      title: 'Inquiry Submitted',
      message: 'Your official capacity partnership inquiry has been routed to the Capacity Building Commission.',
      type: 'success'
    });
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', department: 'Ministry of Earth Sciences (MoES)', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen transition-colors duration-200 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-slate-200 dark:selection:bg-cyan-900">
      
      {/* 1. HERO SECTION (Image 1) */}
      <section
        id="hero"
        className="relative overflow-hidden min-h-[92vh] flex flex-col justify-between pt-10 pb-16 border-b border-slate-200 dark:border-slate-800"
        style={{
          backgroundImage: theme === 'dark'
            ? `linear-gradient(to bottom, rgba(2, 6, 23, 0.72) 0%, rgba(2, 6, 23, 0.88) 50%, rgba(2, 6, 23, 1) 100%), url(${parliamentHeroBg})`
            : `linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 1) 100%), url(${parliamentHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pt-4 sm:pt-8">
          
          {/* Main Headline */}
          <div className="max-w-4xl space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 dark:text-white leading-[1.08]">
              Empowering people. <br />
              Building <span className="text-slate-900 dark:text-cyan-400 underline decoration-slate-300 dark:decoration-cyan-700 underline-offset-8">capacity</span>, <br />
              not just{' '}
              <span className="inline-flex items-center space-x-2 px-3.5 py-1 sm:px-4 sm:py-1.5 bg-white/95 dark:bg-slate-900/95 rounded-full shadow-lg border border-slate-200/90 dark:border-slate-700 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white align-middle">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 dark:bg-cyan-600 flex items-center justify-center text-white shadow-sm">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-slate-900 dark:text-cyan-600" />
                </span>
                <span>records</span>
              </span>{' '}
              .
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
              A centralised digital platform for training management, competency development and knowledge sharing built to empower departments and the people within them.{' '}
              <strong className="text-slate-950 dark:text-white font-bold block mt-1">Empowering officers.</strong>
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {/* Explore Platform (Black Pill Button) */}
              <button
                onClick={() => {
                  const el = document.getElementById('platform-capabilities');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#11b4a7] hover:bg-[#0e968b] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer group"
              >
                <span>Explore platform</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Register Here (White Pill Button) */}
              <button
                onClick={() => {
                  sounds.playNavClick();
                  openAuthModal('register');
                }}
                className="bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer group"
              >
                <span>Register Here</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* How it works */}
              <button
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-slate-900 dark:text-slate-200 hover:text-slate-600 dark:hover:text-white font-semibold text-sm sm:text-base px-4 py-3.5 rounded-full transition-colors flex items-center space-x-1.5 cursor-pointer group"
              >
                <span>How it works</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Demo Persona Fast-Launchers Bar for SIH Presentation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pt-8">
          <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="font-bold text-slate-900 dark:text-white">SIH 2026 Evaluation Suite:</span>
              <span className="hidden sm:inline text-slate-500 dark:text-slate-400">Fast-switch to interactive portal sign-in views:</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleLaunchPortal('trainee')}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                <span>Trainee Portal (Pic 1)</span>
              </button>
              <button
                onClick={() => handleLaunchPortal('trainer')}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                <span>Trainer Portal (Pic 2)</span>
              </button>
              <button
                onClick={() => handleLaunchPortal('admin')}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                <span>Admin Portal (Pic 3)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY GOVERNMENT DEPARTMENTS ACROSS INDIA (Image 2) */}
      <section id="departments" className="py-20 bg-slate-50/60 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subtitle (Exact tracking & text from Image 2) */}
          <div className="text-center mb-12">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              TRUSTED BY GOVERNMENT DEPARTMENTS ACROSS INDIA
            </h2>
          </div>

          {/* Department 3D Moving Track (Right to Left) with Real Government Logos */}
          <div className="mb-16">
            <GovernmentDepartments3D />
          </div>

          {/* 4 Feature Columns with Minimal Icons (Exact Copy from Image 2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Card 1: Centralised learning */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Centralised learning
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Courses, resources and assessments in one platform.
              </p>
            </div>

            {/* Card 2: Secure & role-based */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Secure & role-based
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Role-based access for trainers, trainees and admins.
              </p>
            </div>

            {/* Card 3: Track & monitor */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Track & monitor
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Real-time dashboards for performance and progress.
              </p>
            </div>

            {/* Card 4: Stay updated */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-100 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shadow-sm">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Stay updated
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Instant notifications on deadlines and achievements.
              </p>
            </div>
          </div>

          {/* Big Numeric Counters Strip (Exact Numbers from Image 2) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                4,826+
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                Officers & Scientists Trained
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                86+
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                National Departments & Research Hubs
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                12,408+
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                Verified Assessments & Projects Completed
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                3,960+
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                Tamper-Proof QR Certificates Issued
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STRATEGIC GLOBAL TECH & INDUSTRY PARTNERS */}
      <section id="partners" className="py-20 bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-700 dark:text-blue-300">
              <Globe className="w-3.5 h-3.5" />
              <span>STRATEGIC GLOBAL ALLIANCES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
              Global Technology & Industry Partners
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Accelerating sovereign scientific compute, planetary cloud infrastructure, and AI engineering.
            </p>
          </div>

          {/* 3D Moving Right-to-Left Logos ONLY */}
          <GlobalPartners3D />
        </div>
      </section>

      {/* 4. HOW IT WORKS (Image 3) */}
      <section id="how-it-works" className="py-20 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header (Image 3) */}
          <div className="mb-14">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-700 dark:text-blue-300 mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>JOURNEY</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              How it works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mt-2">
              A simple four-step journey from registration to verified certification.
            </p>
          </div>

          {/* 4 Step Process Card Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 01: Register */}
            <div className="bg-white dark:bg-slate-800 p-7 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 block">
                01
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Register
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Sign up with your department credentials and get verified as trainee, trainer or admin.
              </p>
            </div>

            {/* Step 02: Get matched */}
            <div className="bg-white dark:bg-slate-800 p-7 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 block">
                02
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Get matched
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Trainees are enrolled into relevant courses; trainers are matched by skill and availability.
              </p>
            </div>

            {/* Step 03: Train & assess */}
            <div className="bg-white dark:bg-slate-800 p-7 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 block">
                03
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Train & assess
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete structured courses, assessments and hands-on modules on a single dashboard.
              </p>
            </div>

            {/* Step 04: Get certified */}
            <div className="bg-white dark:bg-slate-800 p-7 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 block">
                04
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Get certified
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Earn a verified certificate linked to your service record, recognised across departments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PLATFORM CAPABILITIES */}
      <section id="platform-capabilities" className="py-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header (Image 4) */}
          <div className="mb-14">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-700 dark:text-blue-300 mb-3">
              <Check className="w-3.5 h-3.5" />
              <span>CAPABILITIES</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
              Platform capabilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mt-2">
              Everything trainees, trainers and administrators need on a single platform — featuring live implemented modules in our ecosystem.
            </p>
          </div>

          {/* Capabilities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Capability 1: Course Management (Image 4) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={courseManagementCardImg}
                  alt="Course Management System"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    Course management
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Structured courses with modules, resources and assessments in one place.
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('trainee');
                      setActiveTab('courses');
                    }}
                    className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-black dark:hover:bg-slate-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Launch Course Library</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Capability 2: Trainer Matching (Image 4) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={trainerMatchingCardImg}
                  alt="Trainer Matching"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    Trainer matching
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Skill based matching connects trainers to the right cohorts automatically, with Dr. Rajesh Kumar evaluation portal and rubric scoring.
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('trainer');
                      setActiveTab('projects');
                    }}
                    className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-black dark:hover:bg-slate-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Open Evaluation Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Capability 3: Verified Certification (Image 4) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={verifiedCertificateCardImg}
                  alt="Verified Certification"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    Verified certification
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Tamper evident certificates tied to a trainee's verified service record, recognised across departments with dynamic QR verification.
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('trainee');
                      setActiveTab('passport');
                    }}
                    className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-black dark:hover:bg-slate-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>View Digital Passport</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Capability 4: AI Resume Intelligence & Skill Extractor */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={aiResumeCardImg}
                  alt="AI Resume Studio"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini 2.5 Flash Engine</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    AI Resume Intelligence Studio
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Automated skill extraction, ATS scoring, and targeted resume tailoring for MoES research vacancies (INCOIS, IMD, NIOT, NCPOR).
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('trainee');
                      setActiveTab('resume-studio');
                    }}
                    className="w-full bg-purple-700 hover:bg-purple-800 dark:bg-purple-600 dark:hover:bg-purple-500 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Launch AI Resume Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Capability 5: Scientific Python Sandbox & Data Studio */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={oceanSandboxCardImg}
                  alt="Interactive Ocean Data Sandbox"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 mb-1">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>NetCDF4 & Xarray Runtime</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    Scientific Python Code Sandbox
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Hands-on ocean and atmospheric data processing studio with real-time ARGO buoy sensor plotting, cyclone analysis, and rubric evaluation.
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('trainee');
                      setActiveTab('projects');
                    }}
                    className="w-full bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Open Code Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Capability 6: Organizational Digital Twin & Heatmap */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={digitalTwinCardImg}
                  alt="Organizational Digital Twin"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                    <Network className="w-3.5 h-3.5" />
                    <span>Multi-Institute Heatmap</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    Organizational Digital Twin
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Interactive institutional hierarchy mapping workforce competencies across IMD, INCOIS, NIOT, NCPOR, and forecasting mission risks.
                  </p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setRole('admin');
                      setActiveTab('admin-heatmap');
                    }}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Explore Digital Twin</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & INQUIRY SECTION */}
      <section id="contact-section" className="py-20 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-700 dark:text-blue-300">
              <Send className="w-3.5 h-3.5" />
              <span>DEPARTMENT COLLABORATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
              Connect With Capacity Building Commission
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              Request institutional onboarding, partnership integration, or custom competency framework mapping for your department.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
            {contactSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">Inquiry Received Successfully</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Thank you for reaching out. The MoES Capacity Connect administrative desk will respond to your registered government email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Full Name / Officer Title
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Dr. Ananya Sharma, Scientist-D"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Official Government Email
                    </label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g. ananya.sharma@imd.gov.in"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Ministry / Department / Partner Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.department}
                    onChange={(e) => setContactForm({ ...contactForm, department: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Inquiry Details / Capacity Requirements
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Describe your department's training requirements, officer count, and specific Earth Science/Technical domains..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-black dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Official Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. DEMONSTRATION CALLOUT BANNER FOR SIH JURY */}
      <section className="py-20 bg-slate-950 text-white border-t border-slate-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-slate-900 px-4 py-1.5 rounded-full text-xs font-semibold text-slate-300 border border-slate-800 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Ready for SIH 2026 Jury Presentation</span>
          </div>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Experience the Autonomous Capacity Pipeline
          </h3>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Test the live loop: Run Ananya’s AI skill analysis → Code in Python NetCDF sandbox → Take assessment → Submit ocean telemetry project → Earn verified certificate → Inspect Admin Heatmap & Digital Twin!
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                sounds.playScanPing();
                openAuthModal('signin');
              }}
              className="bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-8 py-3.5 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Sign In to Experience Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                sounds.playScanPing();
                openAuthModal('register');
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 rounded-full border border-slate-700 transition-all cursor-pointer inline-flex items-center space-x-2"
            >
              <User className="w-4 h-4 text-slate-300" />
              <span>Register Here</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
