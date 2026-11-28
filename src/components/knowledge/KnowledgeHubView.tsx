import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Library,
  Search,
  FileText,
  Download,
  BookOpen,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Plus,
  X,
  FileCheck2,
  Tag
} from 'lucide-react';
import { KnowledgeDoc } from '../../types';

export const KnowledgeHubView: React.FC = () => {
  const { knowledgeDocs, addKnowledgeDoc, role } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDoc | null>(null);

  // Upload modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'SOP' | 'Research Paper' | 'Technical Manual' | 'Case Study'>('SOP');
  const [newAuthor, setNewAuthor] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newTags, setNewTags] = useState('');

  const filteredDocs = knowledgeDocs.filter(doc => {
    const q = (searchQuery || '').toLowerCase().trim();
    const matchesSearch =
      !q ||
      (doc.title || '').toLowerCase().includes(q) ||
      (doc.summary || '').toLowerCase().includes(q) ||
      (doc.tags || []).some(t => (t || '').toLowerCase().includes(q));

    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addKnowledgeDoc({
      title: newTitle,
      category: newCategory,
      author: newAuthor || 'MoES Scientific Committee',
      summary: newSummary,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
      downloadCount: 1
    });

    setShowUploadModal(false);
    setNewTitle('');
    setNewSummary('');
    setNewTags('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-purple-950 text-purple-400 border border-purple-800/60">
                <Library className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                MoES Organizational Knowledge & SOP Repository
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Semantic institutional memory storing Standard Operating Procedures, research manuals, and early warning guidelines.
            </p>
          </div>

          {(role === 'trainer' || role === 'admin') && (
            <button
              onClick={() => setShowUploadModal(true)}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Publish MoES Knowledge Document</span>
            </button>
          )}
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-lg space-y-3">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search across MoES SOPs, NetCDF protocols, InSAR manuals, or tsunami warning procedures..."
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {['All', 'SOP', 'Technical Manual', 'Research Paper', 'Case Study'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map(doc => (
          <div
            key={doc.id}
            className="bg-slate-900 p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 shadow-xl flex flex-col justify-between transition-all group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase bg-purple-950 text-purple-300 border border-purple-800/60 px-2.5 py-0.5 rounded-full">
                  {doc.category}
                </span>
                <span className="text-[10.5px] text-slate-500 font-mono">{doc.publishedDate}</span>
              </div>

              <h3 className="text-sm font-extrabold text-white group-hover:text-purple-300 transition-colors leading-snug">
                {doc.title}
              </h3>

              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                {doc.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {doc.tags.map(t => (
                  <span
                    key={t}
                    className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md border border-slate-800 flex items-center space-x-1"
                  >
                    <Tag className="w-2.5 h-2.5 text-purple-400" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-4 text-xs">
              <span className="text-slate-500 text-[11px]">Author: {doc.author}</span>
              <button
                onClick={() => setSelectedDoc(doc)}
                className="bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read SOP</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Document Reader Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-2xl w-full rounded-2xl p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase bg-purple-950 text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-800/60">
                  {selectedDoc.category}
                </span>
                <h3 className="text-base font-extrabold text-white mt-1.5">{selectedDoc.title}</h3>
                <p className="text-xs text-slate-400">Published by: {selectedDoc.author} • {selectedDoc.publishedDate}</p>
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Official MoES Executive Abstract & Grounded Directives
              </h4>
              <p>{selectedDoc.summary}</p>
              <p>
                All analytical scripts, automated neural networks, and warning triggers in the MoES Capacity Building ecosystem must strictly adhere to the precision benchmarks outlined in this guideline.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500">Document ID: #MOES-KB-{selectedDoc.id.toUpperCase()}</span>
              <button
                onClick={() => {
                  alert(`Downloading official PDF for "${selectedDoc.title}"...`);
                }}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal for Trainers/Admin */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleUploadSubmit}
            className="bg-slate-900 border border-slate-700 max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Publish New MoES Knowledge Document</h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Document Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Deep Ocean Mission Submersible Telemetry Protocols"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="SOP">SOP</option>
                  <option value="Technical Manual">Technical Manual</option>
                  <option value="Research Paper">Research Paper</option>
                  <option value="Case Study">Case Study</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Authoring Division</label>
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. INCOIS Ocean Data Group"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Executive Summary & Instructions</label>
              <textarea
                rows={3}
                required
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Provide executive summary for Capacity AI Mentor semantic indexing..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tags (Comma Separated)</label>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="e.g. Sonar, Submersible, Deep Sea, Telemetry"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs py-3 rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Publish to Knowledge Hub
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
