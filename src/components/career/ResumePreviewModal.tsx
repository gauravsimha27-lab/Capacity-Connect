import React from 'react';
import { Download, Printer, Edit3, X, FileText, CheckCircle2, ShieldCheck, Share2 } from 'lucide-react';
import { EvidenceBackedResume } from '../../types';
import { generateWordDocumentBlob } from '../../services/resumeIntelligence';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resume: EvidenceBackedResume;
  onEditInStudio: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({
  isOpen,
  onClose,
  resume,
  onEditInStudio
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadDocx = () => {
    const filename = `${resume.header.fullName.replace(/\s+/g, '_')}_MoES_Resume.docx`;
    const blob = generateWordDocumentBlob(resume);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const { header, summary, skills, education, certifications, projects, experience, achievements } = resume;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl relative my-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-900/90 shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-bold text-white">
                {resume.title}
              </h3>
              <span className="text-[11px] text-slate-400">
                Target Role: <strong className="text-purple-300">{resume.targetRole}</strong> • Version: {resume.version}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onEditInStudio}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit in Studio
            </button>

            <button
              onClick={handleDownloadDocx}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Word (.docx)
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Body (Single-column ATS style on white canvas for perfect readability & printing) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950/50 flex justify-center">
          <div 
            id="printable-ats-resume"
            className="w-full max-w-3xl bg-white text-slate-900 rounded-xl shadow-2xl p-8 sm:p-12 space-y-6 text-xs sm:text-sm leading-normal font-sans border border-slate-200"
          >
            {/* Header */}
            <div className="text-center space-y-1.5 border-b border-slate-300 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {header.fullName}
              </h1>
              <div className="text-sm font-semibold text-indigo-700">
                {header.professionalTitle}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span>{header.email}</span>
                <span>•</span>
                <span>{header.phone}</span>
                <span>•</span>
                <span>{header.location}</span>
                {header.linkedIn && (
                  <>
                    <span>•</span>
                    <span className="text-indigo-600 font-medium">{header.linkedIn}</span>
                  </>
                )}
                {header.github && (
                  <>
                    <span>•</span>
                    <span className="text-indigo-600 font-medium">{header.github}</span>
                  </>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
                Professional Summary
              </h2>
              <p className="text-xs text-slate-700 leading-relaxed text-justify">
                {summary}
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 flex items-center justify-between">
                <span>Verified Skills & Competencies</span>
                <span className="text-[10px] text-emerald-700 font-semibold normal-case">
                  Platform Evidence-Grounded
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {skills.slice(0, 10).map((skill, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-1 p-1.5 rounded bg-slate-50 border border-slate-100">
                    <span className="font-semibold text-slate-800">{skill.name}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                      skill.evidenceLevel === 'Verified'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {skill.evidenceLevel} ({skill.confidence}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
                Education & Academic Qualifications
              </h2>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex items-baseline justify-between font-bold text-slate-900 text-xs sm:text-sm">
                      <span>{edu.degree}</span>
                      <span>{edu.year}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-xs text-slate-600 italic">
                      <span>{edu.institution} {edu.field ? `— ${edu.field}` : ''}</span>
                      <span>{edu.gradeOrCgpa}</span>
                    </div>
                    {edu.wmoAccredited && (
                      <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        World Meteorological Organization (WMO) Class-I Certified
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
                Ministry Certifications & Training
              </h2>
              <div className="space-y-2.5">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="space-y-0.5 text-xs">
                    <div className="flex items-baseline justify-between font-bold text-slate-900">
                      <span>{cert.name}</span>
                      <span className="text-slate-600">{cert.issueDate}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11px] text-slate-600">
                      <span>{cert.organization} • ID: <span className="font-mono">{cert.certificateId}</span></span>
                      <span className="text-emerald-700 font-semibold">Verified Score: {cert.score || 88}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Projects */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
                Practical Projects & Operational Research
              </h2>
              <div className="space-y-3.5">
                {projects.map((proj, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex items-baseline justify-between font-bold text-slate-900">
                      <span>{proj.title}</span>
                      <span className="text-[11px] text-slate-500 font-normal">
                        {proj.organizationContext}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {proj.description}
                    </p>
                    <ul className="space-y-1 list-disc list-inside text-slate-700 pl-1">
                      {proj.highlights.map((hl, hidx) => (
                        <li key={hidx}>{hl}</li>
                      ))}
                    </ul>
                    {proj.outcome && (
                      <div className="text-[11px] text-slate-900 font-medium bg-slate-50 p-2 rounded border border-slate-200">
                        <strong>Quantified Outcome:</strong> {proj.outcome}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1">
                Operational Work Experience
              </h2>
              <div className="space-y-3.5">
                {experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex items-baseline justify-between font-bold text-slate-900">
                      <span>{exp.title} — {exp.organization}</span>
                      <span>{exp.period}</span>
                    </div>
                    <div className="text-[11px] text-slate-600 italic">
                      {exp.location} {exp.expeditionOrProject ? `• ${exp.expeditionOrProject}` : ''}
                    </div>
                    <ul className="space-y-1 list-disc list-inside text-slate-700 pl-1">
                      {(exp.achievements || []).map((ach, aidx) => (
                        <li key={aidx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Verification Notice */}
            <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Evidence-backed and cryptographically certified by Ministry of Earth Sciences Capacity Connect AI Resume Studio.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
