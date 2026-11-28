import React, { useState } from 'react';
import { Play, Pause, ExternalLink } from 'lucide-react';

interface TechPartnerLogo {
  id: string;
  name: string;
  website: string;
  brandColor: string;
  bgGlow: string;
  renderLogo: () => React.ReactNode;
}

export const TECH_PARTNERS_LOGOS: TechPartnerLogo[] = [
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    website: 'https://cloud.google.com',
    brandColor: '#4285F4',
    bgGlow: 'rgba(66, 133, 244, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 200 60" className="h-10 sm:h-12 w-auto max-w-[160px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Google 4-color Cloud Icon */}
        <g transform="translate(10, 8)">
          <path d="M19.3 40.5 C14.5 40.5 10.5 37.5 9 33.2 C4 32.2 0.5 27.8 0.5 22.5 C0.5 16.7 5.2 12 11 12 C11.5 12 12 12.1 12.5 12.2 C14.6 5.2 21.2 0 29 0 C38.5 0 46.3 7.2 47.4 16.5 C51.7 17.8 54.8 21.8 54.8 26.5 C54.8 32.3 50.1 37 44.3 37 L44.3 37.5 C44.3 39.2 42.9 40.5 41.2 40.5 Z" fill="#EA4335" />
          <path d="M29 0 C38.5 0 46.3 7.2 47.4 16.5 C51.7 17.8 54.8 21.8 54.8 26.5 C54.8 32.3 50.1 37 44.3 37 L41.2 37 C34.5 37 29.5 31.8 29.5 25.2 C29.5 22.5 30.5 20 32.2 18.2 L29 0 Z" fill="#4285F4" />
          <path d="M19.3 40.5 C14.5 40.5 10.5 37.5 9 33.2 C4 32.2 0.5 27.8 0.5 22.5 C0.5 16.7 5.2 12 11 12 C11.5 12 12 12.1 12.5 12.2 C14.6 5.2 21.2 0 29 0 L32.2 18.2 C26.2 18.8 21.5 23.8 21.5 30 C21.5 34.2 24.2 37.8 28 39.5 L19.3 40.5 Z" fill="#FBBC05" />
          <path d="M19.3 40.5 L28 39.5 C28.5 39.8 29 40 29.5 40.2 L29.5 40.5 Z" fill="#34A853" />
          <circle cx="29" cy="22" r="9" fill="#FFFFFF" />
          <path d="M29 17 L29 27 M24 22 L34 22" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {/* Google Cloud Typography */}
        <text x="75" y="30" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="16" letterSpacing="-0.3">
          Google
        </text>
        <text x="75" y="46" fill="#4285F4" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="13" letterSpacing="0.2">
          Cloud
        </text>
      </svg>
    )
  },
  {
    id: 'ibm',
    name: 'IBM',
    website: 'https://www.ibm.com',
    brandColor: '#0F62FE',
    bgGlow: 'rgba(15, 98, 254, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 160 60" className="h-10 sm:h-12 w-auto max-w-[140px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Iconic IBM 8-Bar Logo */}
        <g fill="#0F62FE">
          {/* Bar 1 */}
          <rect x="15" y="8" width="30" height="4" />
          <rect x="55" y="8" width="40" height="4" />
          <rect x="105" y="8" width="10" height="4" />
          <rect x="135" y="8" width="10" height="4" />

          {/* Bar 2 */}
          <rect x="15" y="14" width="30" height="4" />
          <rect x="55" y="14" width="40" height="4" />
          <rect x="105" y="14" width="13" height="4" />
          <rect x="132" y="14" width="13" height="4" />

          {/* Bar 3 */}
          <rect x="25" y="20" width="10" height="4" />
          <rect x="55" y="20" width="10" height="4" />
          <rect x="75" y="20" width="20" height="4" />
          <rect x="105" y="20" width="16" height="4" />
          <rect x="129" y="20" width="16" height="4" />

          {/* Bar 4 */}
          <rect x="25" y="26" width="10" height="4" />
          <rect x="55" y="26" width="38" height="4" />
          <rect x="105" y="26" width="18" height="4" />
          <rect x="122" y="26" width="6" height="4" />
          <rect x="127" y="26" width="18" height="4" />

          {/* Bar 5 */}
          <rect x="25" y="32" width="10" height="4" />
          <rect x="55" y="32" width="38" height="4" />
          <rect x="105" y="32" width="15" height="4" />
          <rect x="120" y="32" width="10" height="4" />
          <rect x="130" y="32" width="15" height="4" />

          {/* Bar 6 */}
          <rect x="25" y="38" width="10" height="4" />
          <rect x="55" y="38" width="10" height="4" />
          <rect x="75" y="38" width="20" height="4" />
          <rect x="105" y="38" width="12" height="4" />
          <rect x="133" y="38" width="12" height="4" />

          {/* Bar 7 */}
          <rect x="15" y="44" width="30" height="4" />
          <rect x="55" y="44" width="40" height="4" />
          <rect x="105" y="44" width="10" height="4" />
          <rect x="135" y="44" width="10" height="4" />

          {/* Bar 8 */}
          <rect x="15" y="50" width="30" height="4" />
          <rect x="55" y="50" width="40" height="4" />
          <rect x="105" y="50" width="10" height="4" />
          <rect x="135" y="50" width="10" height="4" />
        </g>
      </svg>
    )
  },
  {
    id: 'microsoft-azure',
    name: 'Microsoft Azure',
    website: 'https://azure.microsoft.com',
    brandColor: '#0089D6',
    bgGlow: 'rgba(0, 137, 214, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 210 60" className="h-10 sm:h-12 w-auto max-w-[170px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Microsoft 4-Square Flag */}
        <g transform="translate(10, 12)">
          <rect x="0" y="0" width="16" height="16" fill="#F25022" rx="1.5" />
          <rect x="19" y="0" width="16" height="16" fill="#7FBA00" rx="1.5" />
          <rect x="0" y="19" width="16" height="16" fill="#00A4EF" rx="1.5" />
          <rect x="19" y="19" width="16" height="16" fill="#FFB900" rx="1.5" />
        </g>
        {/* Azure Typography */}
        <text x="56" y="29" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="16" letterSpacing="-0.2">
          Microsoft
        </text>
        <text x="56" y="45" fill="#0089D6" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="13" letterSpacing="0.4">
          Azure
        </text>
      </svg>
    )
  },
  {
    id: 'nvidia',
    name: 'NVIDIA',
    website: 'https://www.nvidia.com',
    brandColor: '#76B900',
    bgGlow: 'rgba(118, 185, 0, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 190 60" className="h-10 sm:h-12 w-auto max-w-[160px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* NVIDIA Iconic Green Spiral/Eye */}
        <g transform="translate(10, 10)">
          <path
            d="M20 4 C10 4, 2 12, 2 22 C2 32, 10 39, 20 39 C24 39, 28 37.5, 31 35 L26 31 C24 33, 22 34, 20 34 C13 34, 8 29, 8 22 C8 15, 13 10, 20 10 C24 10, 27 12, 29 14 L34 10 C30 6, 25 4, 20 4 Z"
            fill="#76B900"
          />
          <path
            d="M20 14 C15 14, 11 18, 11 22 C11 26, 15 30, 20 30 C22 30, 24 29, 25 28 L20 22 L27 22 C27 21, 26 19, 25 18 C24 15.5, 22 14, 20 14 Z"
            fill="#76B900"
          />
          <circle cx="20" cy="22" r="3" fill="#FFFFFF" />
        </g>
        {/* NVIDIA Typography */}
        <text x="56" y="38" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" letterSpacing="1.5">
          NVIDIA
        </text>
      </svg>
    )
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    website: 'https://aws.amazon.com',
    brandColor: '#FF9900',
    bgGlow: 'rgba(255, 153, 0, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 170 60" className="h-10 sm:h-12 w-auto max-w-[140px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* AWS Typography & Signature Orange Smile Arrow */}
        <g transform="translate(15, 6)">
          <text x="8" y="32" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="28" letterSpacing="1">
            aws
          </text>
          {/* Orange Smile Arrow */}
          <path
            d="M8 38 C28 50, 52 50, 68 38"
            stroke="#FF9900"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M63 35 L71 37 L69 45 Z"
            fill="#FF9900"
          />
        </g>
      </svg>
    )
  },
  {
    id: 'intel',
    name: 'Intel',
    website: 'https://www.intel.com',
    brandColor: '#0068B5',
    bgGlow: 'rgba(0, 104, 181, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 160 60" className="h-10 sm:h-12 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Intel Iconic Typography & Dot */}
        <g transform="translate(20, 8)">
          <text x="0" y="34" fill="#0068B5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="30" letterSpacing="-0.5">
            intel
          </text>
          <circle cx="2" cy="12" r="3.5" fill="#00C7FD" />
        </g>
      </svg>
    )
  },
  {
    id: 'oracle',
    name: 'Oracle',
    website: 'https://www.oracle.com',
    brandColor: '#F80000',
    bgGlow: 'rgba(248, 0, 0, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 180 60" className="h-10 sm:h-12 w-auto max-w-[150px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Oracle Red Pill Logo & Bold Typography */}
        <g transform="translate(15, 12)">
          <rect x="0" y="4" width="30" height="26" rx="13" stroke="#F80000" strokeWidth="5" fill="none" />
          <text x="38" y="26" fill="#F80000" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" letterSpacing="1.2">
            ORACLE
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'cisco',
    name: 'Cisco',
    website: 'https://www.cisco.com',
    brandColor: '#049FD9',
    bgGlow: 'rgba(4, 159, 217, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 160 60" className="h-10 sm:h-12 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Cisco Bridge Wave Bars */}
        <g transform="translate(15, 6)">
          <rect x="5" y="18" width="3" height="8" rx="1.5" fill="#049FD9" />
          <rect x="13" y="12" width="3" height="14" rx="1.5" fill="#049FD9" />
          <rect x="21" y="6" width="3" height="20" rx="1.5" fill="#049FD9" />
          <rect x="29" y="12" width="3" height="14" rx="1.5" fill="#049FD9" />
          <rect x="37" y="18" width="3" height="8" rx="1.5" fill="#049FD9" />
          {/* Bridge Right Tower */}
          <rect x="50" y="18" width="3" height="8" rx="1.5" fill="#049FD9" />
          <rect x="58" y="12" width="3" height="14" rx="1.5" fill="#049FD9" />
          <rect x="66" y="6" width="3" height="20" rx="1.5" fill="#049FD9" />
          <rect x="74" y="12" width="3" height="14" rx="1.5" fill="#049FD9" />
          <rect x="82" y="18" width="3" height="8" rx="1.5" fill="#049FD9" />
          {/* Cisco Text */}
          <text x="14" y="44" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="18" letterSpacing="2">
            CISCO
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'amd',
    name: 'AMD',
    website: 'https://www.amd.com',
    brandColor: '#ED1C24',
    bgGlow: 'rgba(237, 28, 36, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 160 60" className="h-10 sm:h-12 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* AMD Chevron Arrow & Typography */}
        <g transform="translate(15, 12)">
          {/* Green/Red Arrow Chevrons */}
          <path d="M0 0 L14 0 L26 13 L14 26 L0 26 L12 13 Z" fill="#ED1C24" />
          <text x="32" y="22" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="24" letterSpacing="0.5">
            AMD
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'meta',
    name: 'Meta',
    website: 'https://about.meta.com',
    brandColor: '#0668E1',
    bgGlow: 'rgba(6, 104, 225, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 160 60" className="h-10 sm:h-12 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Meta Infinity Loop */}
        <g transform="translate(15, 12)">
          <path
            d="M16 22 C9 22, 2 17, 2 11 C2 5, 8 1, 14 1 C20 1, 25 7, 29 13 C33 7, 38 1, 44 1 C50 1, 56 5, 56 11 C56 17, 49 22, 42 22 C36 22, 31 16, 29 13 C27 16, 22 22, 16 22 Z"
            stroke="#0668E1"
            strokeWidth="4"
            fill="none"
          />
          <text x="64" y="19" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.5">
            Meta
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    website: 'https://www.salesforce.com',
    brandColor: '#00A1E0',
    bgGlow: 'rgba(0, 161, 224, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 180 60" className="h-10 sm:h-12 w-auto max-w-[150px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Salesforce Cloud & Typography */}
        <g transform="translate(15, 10)">
          <path
            d="M18 32 C13 32, 8 28, 8 22 C8 17, 12 13, 16 12 C18 6, 24 2, 31 2 C38 2, 44 6, 46 12 C50 13, 54 17, 54 22 C54 28, 49 32, 44 32 Z"
            fill="#00A1E0"
          />
          <text x="20" y="22" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontStyle="italic" fontWeight="900" fontSize="11">
            salesforce
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'sap',
    name: 'SAP',
    website: 'https://www.sap.com',
    brandColor: '#008FD3',
    bgGlow: 'rgba(0, 143, 211, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 150 60" className="h-10 sm:h-12 w-auto max-w-[120px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* SAP Gradient Blue Badge */}
        <g transform="translate(20, 10)">
          <rect x="0" y="0" width="75" height="36" rx="4" fill="#008FD3" />
          <text x="10" y="26" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" letterSpacing="2">
            SAP
          </text>
        </g>
      </svg>
    )
  }
];

export const GlobalPartners3D: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<'normal' | 'slow' | 'fast'>('normal');

  // Duplicate for seamless 3D marquee moving right to left
  const marqueeList = [...TECH_PARTNERS_LOGOS, ...TECH_PARTNERS_LOGOS];

  const getSpeedClass = () => {
    switch (speed) {
      case 'slow':
        return 'duration-[50s]';
      case 'fast':
        return 'duration-[20s]';
      default:
        return 'duration-[34s]';
    }
  };

  return (
    <div className="w-full relative overflow-hidden py-4">
      {/* Interactive Controls & Status Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 px-4">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Global Tech Partners: 3D Orbit
          </span>
          <span className="hidden sm:inline text-xs text-slate-400">|</span>
          <span className="hidden sm:inline text-xs text-slate-500">
            Right-to-left moving stage • Hover to pause
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {/* Pause / Play Toggle */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? 'Resume 3D Motion' : 'Pause 3D Motion'}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-blue-500 transition-all cursor-pointer shadow-sm"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-500" /> : <Pause className="w-3.5 h-3.5 text-amber-500" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          {/* Speed Selector */}
          <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <button
              onClick={() => setSpeed('slow')}
              className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${speed === 'slow' ? 'bg-blue-600 text-white' : 'hover:text-blue-600'}`}
            >
              Slow
            </button>
            <button
              onClick={() => setSpeed('normal')}
              className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${speed === 'normal' ? 'bg-blue-600 text-white' : 'hover:text-blue-600'}`}
            >
              Normal
            </button>
            <button
              onClick={() => setSpeed('fast')}
              className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${speed === 'fast' ? 'bg-blue-600 text-white' : 'hover:text-blue-600'}`}
            >
              Fast
            </button>
          </div>
        </div>
      </div>

      {/* 3D PERSPECTIVE STAGE: Moving Right to Left */}
      <div
        className="relative overflow-hidden w-full py-8 perspective-1000 select-none group/stage"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Subtle Vignette Gradient Masks Left and Right */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />

        {/* 3D Track Container: Moving Right to Left */}
        <div
          className={`flex space-x-6 preserve-3d animate-marquee-3d ${getSpeedClass()}`}
          style={{
            animationPlayState: isPaused ? 'paused' : 'running'
          }}
        >
          {marqueeList.map((partner, index) => (
            <a
              key={`${partner.id}-${index}`}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-56 sm:w-64 h-32 sm:h-36 shrink-0 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 flex flex-col items-center justify-center p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.05] group/card relative overflow-hidden backdrop-blur-md cursor-pointer"
              style={{
                transform: 'rotateY(-5deg) rotateX(3deg)',
                transformStyle: 'preserve-3d'
              }}
              title={`Visit ${partner.name} Official Portal`}
            >
              {/* Dynamic Glow Accent Behind Logo */}
              <div
                className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover/card:opacity-40 transition-opacity pointer-events-none"
                style={{ backgroundColor: partner.brandColor }}
              />

              {/* Glossy Refraction Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none" />

              {/* ONLY THE OFFICIAL COMPANY LOGO (No definitions) */}
              <div className="flex-1 flex items-center justify-center w-full transition-transform duration-300 group-hover/card:scale-105">
                {partner.renderLogo()}
              </div>

              {/* External Link Indicator on Hover */}
              <div className="absolute bottom-2.5 right-3 opacity-0 group-hover/card:opacity-100 transition-opacity text-slate-400 dark:text-slate-500 hover:text-blue-500 flex items-center space-x-1 text-[10px]">
                <ExternalLink className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
