import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BookOpen,
  Plus,
  Search,
  Edit,
  Trash2,
  Clock,
  Star,
  Users,
  CheckCircle2,
  Layers,
  Sparkles,
  X,
  UploadCloud,
  FileText,
  Video,
  Presentation,
  Database,
  Download,
  Filter,
  Eye,
  CheckCircle,
  FileCheck
} from 'lucide-react';
import { Course, CourseMaterial, LessonModule } from '../../types';

export const CourseManagerView: React.FC = () => {
  const { courses, courseMaterials, uploadCourseMaterial, deleteCourseMaterial, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'materials'>('courses');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Course Creation Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Data Science & SQL');
  const [newDuration, setNewDuration] = useState('6h 30m');
  const [newLevel, setNewLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [newDepartment, setNewDepartment] = useState('Research & Analytics');
  const [newDescription, setNewDescription] = useState('');
  const [newSkills, setNewSkills] = useState('SQL, PostGIS, Argo Telemetry, Spatial Indices');

  // Material Upload Modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [materialForm, setMaterialForm] = useState<{
    courseId: string;
    title: string;
    type: 'lecture_video' | 'presentation' | 'study_material' | 'dataset';
    format: string;
    size: string;
    duration: string;
    description: string;
    url: string;
  }>({
    courseId: courses[0]?.id || 'course_sql_01',
    title: '',
    type: 'study_material',
    format: 'pdf',
    size: '12.4 MB',
    duration: '35 mins',
    description: '',
    url: '#'
  });

  // Selected Course for Syllabus inspection
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(courses[0]?.id || null);

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addToast('success', 'Course Published', `"${newTitle}" is now live in the MoES National Course Library.`);
    setShowCreateModal(false);
    setNewTitle('');
    setNewDescription('');
  };

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialForm.title.trim()) return;

    uploadCourseMaterial({
      courseId: materialForm.courseId,
      title: materialForm.title,
      type: materialForm.type,
      format: materialForm.format,
      url: materialForm.url || '#',
      size: materialForm.size || '15 MB',
      uploadedBy: 'Dr. Rajesh Menon (Lead Faculty)',
      description: materialForm.description || 'Ministry official training curriculum artifact.',
      duration: materialForm.type === 'lecture_video' ? materialForm.duration : undefined
    });

    setShowUploadModal(false);
    setMaterialForm({
      courseId: courses[0]?.id || 'course_sql_01',
      title: '',
      type: 'study_material',
      format: 'pdf',
      size: '12.4 MB',
      duration: '35 mins',
      description: '',
      url: '#'
    });
  };

  const handleSimulateDownload = (mat: CourseMaterial) => {
    addToast('info', 'Downloading Material', `Preparing ${mat.title} (${mat.size})...`);
    setTimeout(() => {
      addToast('success', 'Download Complete', `${mat.title} saved to local storage.`);
    }, 1200);
  };

  const filteredMaterials = courseMaterials.filter(m => {
    const matchesCourse = selectedCourseFilter === 'all' || m.courseId === selectedCourseFilter;
    const q = (searchQuery || '').toLowerCase().trim();
    const matchesSearch = !q || (m.title || '').toLowerCase().includes(q) || (m.type || '').toLowerCase().includes(q);
    return matchesCourse && matchesSearch;
  });

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case 'lecture_video':
        return <Video className="w-4 h-4 text-rose-400" />;
      case 'presentation':
        return <Presentation className="w-4 h-4 text-amber-400" />;
      case 'dataset':
        return <Database className="w-4 h-4 text-cyan-400" />;
      default:
        return <FileText className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-blue-950 text-cyan-400 border border-blue-800/60">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Course & Syllabus Governance
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Curate high-impact meteorology and ocean science syllabi, attach multimedia lectures, and audit ministerial competencies.
            </p>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              id="trainer-upload-material-btn"
              onClick={() => setShowUploadModal(true)}
              className="bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-cyan-300 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all flex items-center space-x-2 cursor-pointer shrink-0"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload Study Resource</span>
            </button>

            <button
              id="trainer-create-course-btn"
              onClick={() => setShowCreateModal(true)}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Course</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'courses'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Course Catalog & Syllabi ({courses.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('materials')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'materials'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Uploaded Lectures & Materials ({courseMaterials.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'courses' ? (
        <div className="space-y-6">
          {/* Courses List Table */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Active Curricula</h3>
                <p className="text-[11px] text-slate-400">Click any row to inspect modular syllabus breakdown and attached lectures.</p>
              </div>
              <span className="text-xs text-slate-400">{courses.length} Published Courses</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                    <th className="py-3 px-3">Course Title</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Level</th>
                    <th className="py-3 px-3 text-center">Modules</th>
                    <th className="py-3 px-3 text-center">Enrolled</th>
                    <th className="py-3 px-3 text-center">Rating</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {courses.map(course => {
                    const isExpanded = expandedCourseId === course.id;
                    return (
                      <React.Fragment key={course.id}>
                        <tr
                          onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                          className={`hover:bg-slate-800/50 cursor-pointer transition ${isExpanded ? 'bg-slate-800/40' : ''}`}
                        >
                          <td className="py-3 px-3 font-bold text-white max-w-xs">
                            <div className="flex items-center space-x-2">
                              <span>{course.title}</span>
                              {course.isTrainerCurated && (
                                <span className="bg-blue-950 text-cyan-300 border border-blue-800/50 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                  Curated
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-slate-300">{course.category}</td>
                          <td className="py-3 px-3">
                            <span className="text-[10px] bg-slate-950 text-cyan-300 px-2 py-0.5 rounded border border-slate-800 font-semibold">
                              {course.level}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center text-slate-300 font-bold">{course.modules.length}</td>
                          <td className="py-3 px-3 text-center text-slate-300">{course.learnerCount}</td>
                          <td className="py-3 px-3 text-center text-amber-400 font-bold">{course.rating} ★</td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMaterialForm(prev => ({ ...prev, courseId: course.id }));
                                  setShowUploadModal(true);
                                }}
                                className="p-1.5 rounded-lg bg-blue-950 hover:bg-blue-900 text-cyan-300 border border-blue-800/60 text-[10px] font-bold flex items-center space-x-1"
                                title="Attach Study Material"
                              >
                                <UploadCloud className="w-3.5 h-3.5" />
                                <span>Upload</span>
                              </button>
                            </div>
                          </td>
                        </tr>

                        {/* Expanded Syllabus Breakdown */}
                        {isExpanded && (
                          <tr className="bg-slate-950/70 border-b border-slate-800">
                            <td colSpan={7} className="p-5">
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                                    Syllabus Modules & Attached Materials ({course.modules.length} Modules)
                                  </h4>
                                  <span className="text-[11px] text-slate-400">Faculty: {course.instructor}</span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {course.modules.map((m, idx) => (
                                    <div key={m.id} className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                                          <span className="text-cyan-400">#{idx + 1}</span>
                                          <span>{m.title}</span>
                                        </span>
                                        <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                                          {m.duration}
                                        </span>
                                      </div>
                                      <p className="text-[11px] text-slate-400 line-clamp-2">{m.content}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Materials Management Tab */
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-3 flex-1">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search materials, slides, NetCDF files..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={selectedCourseFilter}
                    onChange={e => setSelectedCourseFilter(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="all">All Courses</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.title.slice(0, 35)}...</option>
                    ))}
                  </select>
                </div>
              </div>

              <span className="text-xs text-slate-400">Showing {filteredMaterials.length} resources</span>
            </div>

            {/* Material Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMaterials.map(mat => {
                const parentCourse = courses.find(c => c.id === mat.courseId);
                return (
                  <div
                    key={mat.id}
                    className="p-4 bg-slate-950 rounded-xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center space-x-2">
                          <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                            {getMaterialIcon(mat.type)}
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-cyan-400">
                              {mat.type.replace('_', ' ')} • {mat.format.toUpperCase()}
                            </span>
                            <h4 className="text-xs font-bold text-white line-clamp-2 leading-snug">{mat.title}</h4>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteCourseMaterial(mat.id)}
                          className="text-slate-500 hover:text-rose-400 p-1 transition cursor-pointer"
                          title="Delete Material"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {mat.description && (
                        <p className="text-[11px] text-slate-400 mt-2 leading-relaxed line-clamp-2">
                          {mat.description}
                        </p>
                      )}

                      <div className="text-[10px] text-slate-500 mt-2">
                        <span>Course: </span>
                        <span className="text-slate-300 font-semibold">{parentCourse?.title || mat.courseId}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <div className="text-slate-400">
                        <span>{mat.size}</span> • <span>{mat.uploadedAt}</span>
                      </div>
                      <button
                        onClick={() => handleSimulateDownload(mat)}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 font-bold flex items-center space-x-1 transition cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredMaterials.length === 0 && (
                <div className="col-span-full py-12 text-center bg-slate-950 rounded-xl border border-dashed border-slate-800">
                  <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No study materials matching this filter.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create Course */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateCourse}
            className="bg-slate-900 border border-slate-700 max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Create New Course Curriculum</h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Course Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Deep Learning Physics-Informed Neural Networks (PINNs) for Ocean Dynamics"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Data Science & SQL">Data Science & SQL</option>
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Atmospheric & Space">Atmospheric & Space</option>
                  <option value="Physical Oceanography">Physical Oceanography</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Proficiency Level</label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Target Competency</label>
              <textarea
                rows={3}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Comprehensive technical syllabus for MoES ocean telemetry scientists..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Skills Gained (Comma Separated)</label>
              <input
                type="text"
                value={newSkills}
                onChange={(e) => setNewSkills(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Publish to Learning Engine
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Upload Material */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleUploadMaterial}
            className="bg-slate-900 border border-slate-700 max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <UploadCloud className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">Upload Syllabus Material / Lecture</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Associated Course</label>
              <select
                value={materialForm.courseId}
                onChange={e => setMaterialForm({ ...materialForm, courseId: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Resource Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Lecture 3: Argo Floats Quality Control SOP"
                value={materialForm.title}
                onChange={e => setMaterialForm({ ...materialForm, title: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Resource Type</label>
                <select
                  value={materialForm.type}
                  onChange={e => {
                    const t = e.target.value as any;
                    const format = t === 'lecture_video' ? 'mp4' : t === 'presentation' ? 'pdf' : t === 'dataset' ? 'nc' : 'pdf';
                    setMaterialForm({ ...materialForm, type: t, format });
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="study_material">Study Material / SOP Manual</option>
                  <option value="lecture_video">Video Lecture (MP4 / WebM)</option>
                  <option value="presentation">Presentation Slide Deck</option>
                  <option value="dataset">Scientific NetCDF / Telemetry Data</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">File Format / Ext</label>
                <input
                  type="text"
                  value={materialForm.format}
                  onChange={e => setMaterialForm({ ...materialForm, format: e.target.value })}
                  placeholder="pdf, mp4, nc, pptx"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 uppercase"
                />
              </div>
            </div>

            {/* Dropzone Simulation */}
            <div className="p-4 bg-slate-950 rounded-xl border border-dashed border-slate-700 text-center space-y-1.5">
              <UploadCloud className="w-7 h-7 text-cyan-400 mx-auto" />
              <p className="text-xs text-white font-semibold">Select or drag presentation / video file</p>
              <p className="text-[10px] text-slate-400">PDF, MP4, PPTX, NetCDF-4 up to 500 MB</p>
              <div className="pt-1">
                <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800/50 px-2 py-0.5 rounded font-mono">
                  Mock file size: {materialForm.size}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Description / Summary</label>
              <textarea
                rows={2}
                value={materialForm.description}
                onChange={e => setMaterialForm({ ...materialForm, description: e.target.value })}
                placeholder="Overview of this study resource for trainees..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center space-x-1.5"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Publish to Syllabus</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
