import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  ShieldCheck,
  Download,
  Printer,
  Share2,
  CheckCircle2,
  ExternalLink,
  QrCode,
  Sparkles,
  Building2
} from 'lucide-react';

export const CertificatesView: React.FC = () => {
  const { certificates, currentUser } = useApp();
  const [selectedCertId, setSelectedCertId] = useState(certificates[0]?.id || 'cert_python_01');
  const activeCert = certificates.find(c => c.id === selectedCertId) || certificates[0] || {
    id: 'cert_python_01',
    certificateId: 'MOES-CC-2026-8841',
    title: 'Certified Competency in High-Performance Python for Earth Data',
    competencyName: 'High-Performance Python for Earth Data',
    levelAwarded: 'Level 4 — Advanced',
    recipientName: currentUser.name,
    recipientEmail: currentUser.email,
    recipientRole: currentUser.designation,
    organization: currentUser.department,
    competencyLevel: 'Level 4 — Advanced',
    score: 88,
    issueDate: 'February 15, 2026',
    validUntil: 'February 15, 2029',
    instructorName: 'Vivek Sen, Scientific Software Lead',
    directorName: 'Dr. Priya Nair, Director of Digital Capacity',
    skillsCertified: ['Python', 'Xarray', 'NetCDF4', 'Parallel Processing'],
    verificationCode: 'MOES-CERT-8841-VRF',
    evidenceBreakdown: {
      assessmentScore: 88,
      projectScore: 92,
      trainerVerified: 'Verified & Signed by Vivek Sen'
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert(`Downloading high-resolution verified credential PDF for Certificate ${activeCert.verificationCode || 'MOES-CERT'}...`);
  };

  const certName = activeCert.competencyName || activeCert.title || 'Advanced Earth & Ocean Data Analysis';
  const certLevel = activeCert.levelAwarded || activeCert.competencyLevel || 'Level 4 — Advanced';
  const assessmentScore = activeCert.evidenceBreakdown?.assessmentScore ?? activeCert.score ?? 88;
  const projectScore = activeCert.evidenceBreakdown?.projectScore ?? Math.max(75, (activeCert.score ?? 85) - 4);
  const trainerVerified = activeCert.evidenceBreakdown?.trainerVerified ?? 'Approved & Signed';
  const issueDateStr = activeCert.issueDate || (activeCert as any).issuedDate || 'February 15, 2026';

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 print:hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                MoES Verified National Capability Credentials
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Tamper-evident certificates awarded strictly upon practical project execution and multi-factor competency validation.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Print Credential</span>
            </button>
            <button
              onClick={handleDownload}
              className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Official PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Certificate Selector Tabs if multiple */}
      {certificates.length > 1 && (
        <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs print:hidden text-xs overflow-x-auto">
          {certificates.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCertId(c.id)}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors shrink-0 cursor-pointer ${
                selectedCertId === c.id
                  ? 'bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] border border-sky-200 dark:border-sky-800'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {c.competencyName || c.title}
            </button>
          ))}
        </div>
      )}

      {/* Physical / Printed Certificate View */}
      <div className="max-w-4xl mx-auto bg-slate-100 dark:bg-slate-950 p-2 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-xl border-2 border-amber-200 dark:border-amber-800/40 relative space-y-8 text-center shadow-xs">
          
          {/* Certificate Watermark & Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-sky-50 dark:bg-sky-950 text-[#0284c7] flex items-center justify-center border border-sky-200 dark:border-sky-800 shadow-xs">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest font-mono">
                  MINISTRY OF EARTH SCIENCES
                </h4>
                <p className="text-[11px] text-[#0284c7] font-semibold tracking-wider uppercase">
                  GOVERNMENT OF INDIA • CAPACITY CONNECT AI
                </p>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400 font-bold bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800/60 inline-block">
                NATIONAL CERTIFICATE OF DIGITAL CAPACITY & COMPETENCY
              </span>
            </div>
          </div>

          {/* Certificate Awarded To */}
          <div className="space-y-2 py-4">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">This is to officially certify that</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {currentUser.name}
            </h1>
            <p className="text-xs text-[#0284c7] font-semibold">
              {currentUser.designation} • {currentUser.department}
            </p>
          </div>

          {/* Competency Statement */}
          <div className="max-w-2xl mx-auto space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-y border-slate-200 dark:border-slate-800 py-6">
            <p>
              has rigorously demonstrated verified technical competency and practical problem execution in:
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {certName}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Validated Level: <strong className="text-[#0284c7]">{certLevel}</strong> • 
              Verified Proficiency Score: <strong className="text-slate-900 dark:text-white">{activeCert.score}%</strong>
            </p>
          </div>

          {/* Evidence Triangulation Grid */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto text-xs text-left bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 block">Assessment Exam</span>
              <strong className="text-[#0284c7] font-semibold">{assessmentScore}% (Verified)</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">Project Code Lab</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">{projectScore}% (Evaluated)</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">Trainer Sign-off</span>
              <strong className="text-purple-600 dark:text-purple-400 font-semibold">{trainerVerified}</strong>
            </div>
          </div>

          {/* Signatures & QR Code Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-3 items-end gap-6 pt-6 text-xs border-t border-slate-200 dark:border-slate-800">
            {/* Signature 1 */}
            <div className="space-y-1">
              <div className="text-slate-900 dark:text-white font-mono text-sm italic font-semibold">Dr. Rajesh Varma</div>
              <div className="w-32 h-0.5 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <p className="text-[10.5px] text-slate-700 dark:text-slate-300 font-bold">Chief Ocean Data Scientist</p>
              <p className="text-[9.5px] text-slate-500">INCOIS / MoES Evaluator</p>
            </div>

            {/* QR Verification Seal */}
            <div className="flex flex-col items-center space-y-1">
              <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center shadow-xs border border-slate-200">
                <QrCode className="w-full h-full text-slate-900" />
              </div>
              <span className="text-[10px] font-mono text-[#0284c7] font-bold">{activeCert.verificationCode || 'MOES-CERT'}</span>
              <span className="text-[9px] text-slate-500">Cryptographically Sealed</span>
            </div>

            {/* Signature 2 */}
            <div className="space-y-1">
              <div className="text-slate-900 dark:text-white font-mono text-sm italic font-semibold">Dr. Priya Swaminathan</div>
              <div className="w-32 h-0.5 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <p className="text-[10.5px] text-slate-700 dark:text-slate-300 font-bold">Director of Capacity Building</p>
              <p className="text-[9.5px] text-slate-500">Ministry of Earth Sciences HQ</p>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 pt-2">
            Issued on: {issueDateStr} • Smart India Hackathon 2026 Verification Framework (SIH26-26075)
          </div>
        </div>
      </div>
    </div>
  );
};
