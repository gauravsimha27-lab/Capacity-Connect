import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, X, ExternalLink, Printer, Edit3, ArrowRight, ShieldCheck } from 'lucide-react';
import { EvidenceBackedResume } from '../../types';
import { generateWordDocumentBlob } from '../../services/resumeIntelligence';

interface ResumeDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  resume: EvidenceBackedResume;
  onEditResume: () => void;
  onOpenViewer: () => void;
}

export const ResumeDownloadModal: React.FC<ResumeDownloadModalProps> = ({
  isOpen,
  onClose,
  resume,
  onEditResume,
  onOpenViewer
}) => {
  const [downloadFormat, setDownloadFormat] = useState<'pdf' | 'docx'>('pdf');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadedFormat, setDownloadedFormat] = useState<'pdf' | 'docx' | null>(null);

  if (!isOpen) return null;

  const handleDownload = () => {
    const filenameBase = `${resume.header.fullName.replace(/\s+/g, '_')}_MoES_Resume`;

    if (downloadFormat === 'docx') {
      const blob = generateWordDocumentBlob(resume);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filenameBase}.docx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      // PDF: Trigger print dialog on live document
      window.print();
    }

    setDownloadedFormat(downloadFormat);
    setDownloadSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Download className="w-5 h-5 text-purple-400" />
              Download ATS Resume
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Verified by Ministry of Earth Sciences Capacity Connect
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {downloadSuccess ? (
          /* Download Success View */
          <div className="space-y-4 py-2 text-center animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">
                ✓ Resume downloaded successfully
              </h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {downloadedFormat === 'docx' ? (
                  <>
                    Downloaded as <strong>.docx</strong> format. Open the file with <strong>Microsoft Word</strong>, LibreOffice, or another compatible editor.
                  </>
                ) : (
                  <>
                    Generated <strong>ATS-Friendly PDF</strong> formatted with single-column layout and searchable text.
                  </>
                )}
              </p>
            </div>

            {/* Word Online helper card */}
            {downloadedFormat === 'docx' && (
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-1.5 text-xs text-slate-300">
                <div className="font-semibold text-purple-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Working with Microsoft Word (.docx):
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Your document contains full WordprocessingML styles and clean typography. You can upload to OneDrive/Office 365 or open directly in Word on desktop.
                </p>
              </div>
            )}

            {/* Post-download Actions */}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenViewer();
                }}
                className="py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-500/20"
              >
                <FileText className="w-4 h-4" />
                Open Resume
              </button>

              <button
                onClick={() => {
                  onClose();
                  onEditResume();
                }}
                className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-slate-700"
              >
                <Edit3 className="w-4 h-4" />
                Edit in Studio
              </button>
            </div>
          </div>
        ) : (
          /* Format Selector View */
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Choose Document Format:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* PDF Option */}
              <div
                onClick={() => setDownloadFormat('pdf')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  downloadFormat === 'pdf'
                    ? 'bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-500/10'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">
                    PDF
                  </div>
                  {downloadFormat === 'pdf' && (
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  )}
                </div>
                <div className="mt-3">
                  <h4 className="text-xs font-bold text-white">Adobe PDF (.pdf)</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Best for job applications. Single-column, selectable text, and clean printable ATS hierarchy.
                  </p>
                </div>
              </div>

              {/* DOCX Option */}
              <div
                onClick={() => setDownloadFormat('docx')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  downloadFormat === 'docx'
                    ? 'bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-500/10'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                    DOCX
                  </div>
                  {downloadFormat === 'docx' && (
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  )}
                </div>
                <div className="mt-3">
                  <h4 className="text-xs font-bold text-white">Microsoft Word (.docx)</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Best for manual editing. Office Open XML compatible with Microsoft Word & Office 365.
                  </p>
                </div>
              </div>
            </div>

            {/* ATS Assurance Checklist */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-[11px] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                ATS Compliance Guaranteed
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                <div>✓ Single-Column Layout</div>
                <div>✓ Cryptographic Certificate IDs</div>
                <div>✓ Text Selectable</div>
                <div>✓ 100% Platform Evidence-Backed</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDownload}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                Download {downloadFormat.toUpperCase()}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
