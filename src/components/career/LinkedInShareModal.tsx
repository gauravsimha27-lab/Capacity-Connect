import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Share2,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Award,
  Globe,
  RefreshCw,
  Linkedin
} from 'lucide-react';

export const LinkedInShareModal: React.FC = () => {
  const {
    isLinkedInShareModalOpen,
    closeLinkedInShareModal,
    activeSharePost,
    currentUser,
    addToast,
    generateSocialMilestonePost
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [selectedTone, setSelectedTone] = useState<'scholarly' | 'technical' | 'inspirational'>('scholarly');
  const [customText, setCustomText] = useState<string>('');
  const [isRegenerating, setIsRegenerating] = useState(false);

  React.useEffect(() => {
    if (activeSharePost) {
      setCustomText(activeSharePost.generatedText);
    }
  }, [activeSharePost]);

  if (!isLinkedInShareModalOpen || !activeSharePost) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${customText}\n\n${(activeSharePost.hashtags || []).join(' ')}\n\nVerify Credential: ${activeSharePost.certificateVerificationLink || 'https://capacityconnect.moes.gov.in/verify'}`
    );
    setCopied(true);
    addToast('success', 'Copied to Clipboard! 📋', 'Your LinkedIn post text and verification links are ready to paste.');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenLinkedIn = () => {
    const textToShare = encodeURIComponent(
      `${customText}\n\nVerify Credential: ${activeSharePost.certificateVerificationLink || 'https://capacityconnect.moes.gov.in/verify'}`
    );
    window.open(`https://www.linkedin.com/feed/?shareActive=true&text=${textToShare}`, '_blank');
  };

  const handleRegenerateTone = async (tone: 'scholarly' | 'technical' | 'inspirational') => {
    setSelectedTone(tone);
    setIsRegenerating(true);
    await generateSocialMilestonePost(
      activeSharePost.title,
      activeSharePost.milestoneType,
      activeSharePost.skillsHighlighted
    );
    setIsRegenerating(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl my-8 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950/60 to-slate-900 border-b border-slate-800 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Share Professional Milestone
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  LinkedIn Ready
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Celebrate verified competencies and research achievements with academic credibility
              </p>
            </div>
          </div>
          <button
            onClick={closeLinkedInShareModal}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Tone Selector */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Post Narrative Tone:
            </span>
            <div className="flex items-center gap-1.5 p-1 bg-slate-800 rounded-xl border border-slate-700">
              <button
                onClick={() => handleRegenerateTone('scholarly')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  selectedTone === 'scholarly'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Scholarly & Academic
              </button>
              <button
                onClick={() => handleRegenerateTone('technical')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  selectedTone === 'technical'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Applied Technical
              </button>
              <button
                onClick={() => handleRegenerateTone('inspirational')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  selectedTone === 'inspirational'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Mission-Driven
              </button>
            </div>
          </div>

          {/* Social Card Preview */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/60 p-4 space-y-3">
            {/* Author Header */}
            <div className="flex items-center gap-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-11 h-11 rounded-full object-cover border border-blue-500/40"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 font-semibold text-white text-sm">
                  {currentUser.name}
                  <span className="text-[11px] text-slate-400 font-normal">• 1st</span>
                </div>
                <div className="text-xs text-slate-400 truncate">
                  {currentUser.designation || 'Ocean Data Researcher & MoES Trainee'} • {currentUser.organization}
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <span>Just now</span>
                  <span>•</span>
                  <Globe className="w-3 h-3 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Editable Content */}
            <div className="relative">
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                rows={5}
                className="w-full bg-slate-900/80 border border-slate-700/60 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors resize-none leading-relaxed"
                placeholder="Drafting achievement post..."
              />
              {isRegenerating && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center rounded-xl">
                  <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Refining tone with Gemini...
                  </div>
                </div>
              )}
            </div>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(activeSharePost.hashtags || []).map((ht, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20"
                >
                  {ht}
                </span>
              ))}
            </div>

            {/* Embedded Verified Credential Snippet */}
            <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block">
                    MoES Digital Competency Verification
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    Tamper-evident credential issued via Capacity Connect (SIH 2026)
                  </span>
                </div>
              </div>
              <span className="text-emerald-400 font-medium text-[11px] shrink-0 flex items-center gap-1">
                Verified Proof
                <Check className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Academic Credibility Note */}
          <p className="text-xs text-slate-400 text-center">
            Sharing verified competency credentials signals readiness to national research committees, university recruiters, and MoES lab directors.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <button
            onClick={() => handleRegenerateTone(selectedTone)}
            disabled={isRegenerating}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Regenerate Draft
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-300" />
                  Copy Post Text
                </>
              )}
            </button>
            <button
              onClick={handleOpenLinkedIn}
              className="px-5 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
            >
              <Linkedin className="w-4 h-4" />
              Share on LinkedIn
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
