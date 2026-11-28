import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BookOpen,
  Search,
  Filter,
  Star,
  Users,
  Clock,
  Sparkles,
  PlayCircle,
  CheckCircle2,
  SlidersHorizontal,
  GraduationCap,
  ArrowRight
} from 'lucide-react';

const CATEGORIES = [
  'All Categories',
  'Data Science & SQL',
  'AI & Machine Learning',
  'Atmospheric & Space',
  'Programming & Data',
  'Engineering & Ocean Tech',
  'Cybersecurity & Governance'
];

export const CourseLibraryView: React.FC = () => {
  const {
    courses,
    setActiveTab,
    setActiveCourseId,
    enrollCourse
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [onlyRecommended, setOnlyRecommended] = useState(false);

  const filteredCourses = courses.filter(course => {
    const q = (searchQuery || '').toLowerCase().trim();
    const matchesSearch =
      !q ||
      (course.title || '').toLowerCase().includes(q) ||
      (course.skillsGained || []).some(s => (s || '').toLowerCase().includes(q)) ||
      (course.instructor || '').toLowerCase().includes(q);

    const matchesCategory =
      selectedCategory === 'All Categories' || course.category === selectedCategory;

    const matchesLevel =
      selectedLevel === 'All Levels' || course.level === selectedLevel;

    const matchesRecommended = !onlyRecommended || (course.badge && course.badge.includes('Gap'));

    return matchesSearch && matchesCategory && matchesLevel && matchesRecommended;
  });

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] border border-sky-200 dark:border-sky-800 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                MoES Digital Capacity Course Library
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Curated earth science, climate modeling, oceanographic telemetry, and AI engineering courses.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setOnlyRecommended(!onlyRecommended)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer ${
                onlyRecommended
                  ? 'bg-rose-50 text-rose-700 border border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Recommended for My Gaps</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, skill (e.g., SQL, InSAR, NetCDF), or instructor..."
              className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
            />
          </div>

          {/* Level Filter */}
          <div className="w-full md:w-44">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium rounded-lg px-3 py-2 focus:outline-none focus:border-[#0284c7]"
            >
              <option value="All Levels">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-50 text-[#0284c7] border border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800'
                  : 'bg-slate-50 dark:bg-slate-850 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => {
          const isEnrolled = course.isEnrolled;

          return (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs overflow-hidden flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Gradient Header / Thumbnail */}
                <div className={`p-5 bg-gradient-to-r ${course.thumbnailGradient} text-white relative min-h-36 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase bg-black/40 backdrop-blur-sm px-2.5 py-0.5 rounded-full tracking-wider border border-white/15">
                      {course.category}
                    </span>
                    {course.badge && (
                      <span className="text-[10px] font-bold bg-white text-slate-900 px-2.5 py-0.5 rounded-full uppercase shadow-xs">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold leading-snug mt-3 line-clamp-2">
                    {course.title}
                  </h3>
                </div>

                {/* Body Details */}
                <div className="p-5 space-y-4">
                  {/* Instructor row */}
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={course.instructorAvatar}
                      alt={course.instructor}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white leading-tight">{course.instructor}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{course.instructorTitle}</p>
                    </div>
                  </div>

                  {/* Course Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Skills Gained Tags */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Skills Gained</span>
                    <div className="flex flex-wrap gap-1.5">
                      {course.skillsGained.map(skill => (
                        <span
                          key={skill}
                          className="text-[10.5px] bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metadata Stats */}
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-semibold">{course.rating}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{course.learnerCount} learners</span>
                    </span>
                  </div>

                  {/* Progress bar if enrolled */}
                  {isEnrolled && (
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span>Progress</span>
                        <strong className="text-[#0284c7]">{course.progress}%</strong>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#0284c7] h-full rounded-full"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-5 pt-0">
                {isEnrolled ? (
                  <button
                    onClick={() => {
                      setActiveCourseId(course.id);
                      setActiveTab('player');
                    }}
                    className="w-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs py-2.5 rounded-lg shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>{course.progress > 0 ? 'Continue Course' : 'Start Player'}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      enrollCourse(course.id);
                      setActiveCourseId(course.id);
                      setActiveTab('player');
                    }}
                    className="w-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs py-2.5 rounded-lg shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Enroll in Course</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
