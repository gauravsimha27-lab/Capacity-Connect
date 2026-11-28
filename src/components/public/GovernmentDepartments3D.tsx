import React, { useState } from 'react';
import { Play, Pause, ExternalLink } from 'lucide-react';

export interface IndiaDepartmentLogo {
  id: string;
  code: string;
  name: string;
  hindiName: string;
  website: string;
  brandColor: string;
  bgGlow: string;
  renderLogo: () => React.ReactNode;
}

export const OFFICIAL_GOVERNMENT_DEPARTMENTS: IndiaDepartmentLogo[] = [
  {
    id: 'moes',
    code: 'MoES',
    name: 'Ministry of Earth Sciences',
    hindiName: 'पृथ्वी विज्ञान मंत्रालय',
    website: 'https://moes.gov.in',
    brandColor: '#1E3A8A',
    bgGlow: 'rgba(30, 58, 138, 0.15)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ashoka Lion Capital + Earth Globe Crest */}
        <g transform="translate(8, 6)">
          {/* Outer Globe Circle with Latitude/Longitude & Ocean Swoosh */}
          <circle cx="26" cy="26" r="24" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
          {/* Ocean Waves Swirl */}
          <path d="M6 30 C14 22, 24 34, 34 26 C40 22, 46 26, 48 28" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M8 37 C18 31, 28 41, 38 34 C42 32, 46 34, 48 36" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Tricolor Arc Ribbon at top */}
          <path d="M8 20 C14 10, 38 10, 44 20" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M12 44 C20 48, 32 48, 40 44" stroke="#138808" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Ashoka Lion Capital Silhouette / National Pillar */}
          <path d="M22 14 H30 V22 H22 Z" fill="#B45309" />
          <circle cx="26" cy="12" r="3" fill="#D97706" />
          <rect x="23.5" y="22" width="5" height="12" fill="#B45309" rx="1" />
          <rect x="20" y="34" width="12" height="3" fill="#92400E" rx="1" />
        </g>
        {/* Bilingual Typography */}
        <text x="66" y="22" fill="#FF9933" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="11" letterSpacing="0.3">
          पृथ्वी विज्ञान मंत्रालय
        </text>
        <text x="66" y="38" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="13.5" letterSpacing="-0.2">
          Ministry of Earth Sciences
        </text>
        <text x="66" y="52" fill="#0284C7" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="10" letterSpacing="0.4">
          Government of India • भारत सरकार
        </text>
      </svg>
    )
  },
  {
    id: 'imd',
    code: 'IMD',
    name: 'India Meteorological Department',
    hindiName: 'भारत मौसम विज्ञान विभाग',
    website: 'https://mausam.imd.gov.in',
    brandColor: '#F59E0B',
    bgGlow: 'rgba(245, 158, 11, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Official IMD Radiant Sun & Raincloud Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#0C4A6E" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Radiant Sun Disc & Rays */}
          <circle cx="26" cy="22" r="10" fill="#FBBF24" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 26 + Math.cos(rad) * 12;
            const y1 = 22 + Math.sin(rad) * 12;
            const x2 = 26 + Math.cos(rad) * 16;
            const y2 = 22 + Math.sin(rad) * 16;
            return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />;
          })}
          {/* Monsoon Rain Cloud */}
          <path
            d="M16 34 C16 30, 20 28, 23 30 C25 26, 31 26, 33 29 C36 29, 39 31, 38 35 C38 37, 36 38, 33 38 L18 38 C16 38, 16 36, 16 34 Z"
            fill="#E0F2FE"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          {/* Rain Drops */}
          <line x1="20" y1="41" x2="19" y2="44" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="26" y1="41" x2="25" y2="44" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="41" x2="31" y2="44" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        {/* Typography */}
        <text x="68" y="21" fill="#F59E0B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.2">
          भारत मौसम विज्ञान विभाग
        </text>
        <text x="68" y="37" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="13" letterSpacing="-0.2">
          INDIA METEOROLOGICAL DEPT
        </text>
        <text x="68" y="51" fill="#0284C7" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="9.5" letterSpacing="0.2">
          आदित्यात् जायते वृष्टिः • Estd. 1875
        </text>
      </svg>
    )
  },
  {
    id: 'incois',
    code: 'INCOIS',
    name: 'Indian National Centre for Ocean Information Services',
    hindiName: 'भारतीय राष्ट्रीय महासागर सूचना सेवा केंद्र',
    website: 'https://incois.gov.in',
    brandColor: '#0891B2',
    bgGlow: 'rgba(8, 145, 178, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* INCOIS Deep Ocean Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#082F49" stroke="#06B6D4" strokeWidth="2.5" />
          {/* Global Latitude/Longitude Grid Lines */}
          <ellipse cx="26" cy="26" rx="22" ry="12" stroke="#0284C7" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="26" y1="2" x2="26" y2="50" stroke="#0284C7" strokeWidth="1" strokeDasharray="3 2" />
          {/* Ocean Wave Surges */}
          <path d="M6 32 Q16 18 26 30 T46 26" stroke="#22D3EE" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M8 38 Q18 26 28 36 T48 34" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Tsunami Early Warning Satellite Pulse */}
          <circle cx="34" cy="16" r="3.5" fill="#F43F5E" />
          <circle cx="34" cy="16" r="7" stroke="#F43F5E" strokeWidth="1.2" strokeDasharray="2 2" />
        </g>
        {/* Typography */}
        <text x="68" y="24" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="19" letterSpacing="1.2">
          INCOIS
        </text>
        <text x="68" y="38" fill="#0891B2" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="9.5" letterSpacing="0.2">
          भारतीय राष्ट्रीय महासागर सूचना सेवा
        </text>
        <text x="68" y="51" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="0.2">
          Ocean Information & Early Warning
        </text>
      </svg>
    )
  },
  {
    id: 'niot',
    code: 'NIOT',
    name: 'National Institute of Ocean Technology',
    hindiName: 'राष्ट्रीय महासागर प्रौद्योगिकी संस्थान',
    website: 'https://niot.res.in',
    brandColor: '#0D9488',
    bgGlow: 'rgba(13, 148, 136, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* NIOT Deep-Sea Submersible & Marine Anchor Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#134E4A" stroke="#14B8A6" strokeWidth="2.5" />
          {/* Matsya 6000 Deep-Sea Submersible Hull */}
          <ellipse cx="26" cy="24" rx="14" ry="9" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="33" cy="24" r="3.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M12 21 L8 18 L8 28 L12 25 Z" fill="#D97706" />
          {/* Robotic Manipulator Arm */}
          <path d="M30 30 L35 35 L39 33" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" />
          {/* Deep Ocean Waves */}
          <path d="M8 41 Q17 37 26 41 T44 41" stroke="#2DD4BF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
        {/* Typography */}
        <text x="68" y="24" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="19" letterSpacing="1.2">
          NIOT
        </text>
        <text x="68" y="38" fill="#0D9488" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="9.5" letterSpacing="0.2">
          राष्ट्रीय महासागर प्रौद्योगिकी संस्थान
        </text>
        <text x="68" y="51" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="0.2">
          Samudrayaan • Deep Ocean Mission
        </text>
      </svg>
    )
  },
  {
    id: 'ncpor',
    code: 'NCPOR',
    name: 'National Centre for Polar and Ocean Research',
    hindiName: 'राष्ट्रीय ध्रुवीय एवं समुद्री अनुसंधान केंद्र',
    website: 'https://ncpor.res.in',
    brandColor: '#4338CA',
    bgGlow: 'rgba(67, 56, 202, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* NCPOR Polar Star & Antarctic Iceberg Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#1E1B4B" stroke="#6366F1" strokeWidth="2.5" />
          {/* Polar Star Compass */}
          <path d="M26 6 L28 14 L36 16 L28 18 L26 26 L24 18 L16 16 L24 14 Z" fill="#FACC15" />
          {/* Antarctic Ice Shelf / Iceberg */}
          <path d="M8 38 L16 26 L24 32 L30 22 L38 34 L44 38 Z" fill="#E0E7FF" stroke="#A5B4FC" strokeWidth="1" />
          {/* Southern Ocean Polar Waves */}
          <path d="M8 43 Q17 39 26 43 T44 43" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
        {/* Typography */}
        <text x="68" y="24" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="19" letterSpacing="1.2">
          NCPOR
        </text>
        <text x="68" y="38" fill="#4338CA" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="9.5" letterSpacing="0.2">
          राष्ट्रीय ध्रुवीय एवं समुद्री अनुसंधान
        </text>
        <text x="68" y="51" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="0.2">
          Antarctica • Arctic • Himalayas
        </text>
      </svg>
    )
  },
  {
    id: 'ncmrwf',
    code: 'NCMRWF',
    name: 'National Centre for Medium Range Weather Forecasting',
    hindiName: 'राष्ट्रीय मध्यम अवधि मौसम पूर्वानुमान केंद्र',
    website: 'https://ncmrwf.gov.in',
    brandColor: '#2563EB',
    bgGlow: 'rgba(37, 99, 235, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* NCMRWF Supercomputing Atmospheric Mesh Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#0F172A" stroke="#3B82F6" strokeWidth="2.5" />
          {/* Numerical Atmospheric Grid */}
          <line x1="10" y1="18" x2="42" y2="18" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="8" y1="26" x2="44" y2="26" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="10" y1="34" x2="42" y2="34" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Satellite Orbit Arc */}
          <ellipse cx="26" cy="26" rx="20" ry="9" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 2" transform="rotate(-20 26 26)" />
          <circle cx="41" cy="18" r="3" fill="#F59E0B" />
          {/* Supercomputer Core */}
          <circle cx="26" cy="26" r="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
          <circle cx="26" cy="26" r="2" fill="#FFFFFF" />
        </g>
        {/* Typography */}
        <text x="68" y="24" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="18" letterSpacing="1">
          NCMRWF
        </text>
        <text x="68" y="38" fill="#2563EB" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="9" letterSpacing="0.2">
          राष्ट्रीय मध्यम अवधि मौसम पूर्वानुमान
        </text>
        <text x="68" y="51" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="0.2">
          High Performance Supercomputing
        </text>
      </svg>
    )
  },
  {
    id: 'digital-india',
    code: 'Digital India',
    name: 'Digital India',
    hindiName: 'डिजिटल भारत',
    website: 'https://digitalindia.gov.in',
    brandColor: '#F97316',
    bgGlow: 'rgba(249, 115, 22, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Iconic Digital India Tricolor Ribbon Swirl */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#FAFAFA" stroke="#F97316" strokeWidth="2.5" />
          {/* Saffron, White, Green Dynamic Bands */}
          <path d="M10 24 C18 12, 34 12, 42 24 C36 18, 18 18, 10 24 Z" fill="#FF9933" />
          <path d="M8 29 C18 20, 34 20, 44 29 C34 24, 18 24, 8 29 Z" fill="#94A3B8" />
          <path d="M10 34 C18 42, 34 42, 42 34 C36 38, 18 38, 10 34 Z" fill="#138808" />
          {/* Central Ashoka Chakra */}
          <circle cx="26" cy="26" r="6" stroke="#000080" strokeWidth="1.2" fill="#FFFFFF" />
          <circle cx="26" cy="26" r="1.5" fill="#000080" />
          {/* Connected Digital Nodes */}
          <circle cx="12" cy="16" r="2" fill="#FF9933" />
          <circle cx="40" cy="16" r="2" fill="#0284C7" />
          <circle cx="12" cy="38" r="2" fill="#16A34A" />
          <circle cx="40" cy="38" r="2" fill="#6366F1" />
        </g>
        {/* Typography */}
        <text x="68" y="26" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="17.5" letterSpacing="0.2">
          Digital India
        </text>
        <text x="68" y="41" fill="#F97316" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.4">
          Power To Empower
        </text>
        <text x="68" y="53" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          Ministry of Electronics & IT
        </text>
      </svg>
    )
  },
  {
    id: 'skill-india',
    code: 'Skill India',
    name: 'Skill India Mission',
    hindiName: 'कौशल भारत',
    website: 'https://www.skillindia.gov.in',
    brandColor: '#D97706',
    bgGlow: 'rgba(217, 119, 6, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Skill India Gear Flower & Sprouting Leaf Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5" />
          {/* Gear Flower Ring */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 26 + Math.cos(rad) * 11;
            const cy = 26 + Math.sin(rad) * 11;
            return <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#F59E0B" />;
          })}
          {/* Cupped Palms & Sprouting Leaf */}
          <path d="M16 34 C20 37, 24 37, 26 34 C28 37, 32 37, 36 34" stroke="#D97706" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Sprouting Green Leaves */}
          <path d="M26 30 C23 23, 19 21, 18 20 C23 20, 25 24, 26 30 Z" fill="#16A34A" />
          <path d="M26 30 C29 23, 33 21, 34 20 C29 20, 27 24, 26 30 Z" fill="#22C55E" />
        </g>
        {/* Typography */}
        <text x="68" y="25" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="18" letterSpacing="0.2">
          Skill India
        </text>
        <text x="68" y="40" fill="#D97706" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="11" letterSpacing="0.2">
          कौशल भारत - कुशल भारत
        </text>
        <text x="68" y="52" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          Min. of Skill Dev. & Entrepreneurship
        </text>
      </svg>
    )
  },
  {
    id: 'swayam',
    code: 'SWAYAM',
    name: 'SWAYAM National Education Platform',
    hindiName: 'स्वयं',
    website: 'https://swayam.gov.in',
    brandColor: '#E11D48',
    bgGlow: 'rgba(225, 29, 72, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* SWAYAM Multicolor Soaring Wings & Book Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
          {/* Open Book Base */}
          <path d="M12 36 Q20 33 26 37 Q32 33 40 36 L40 40 Q32 37 26 41 Q20 37 12 40 Z" fill="#E11D48" />
          {/* Colorful Feathered Wings */}
          {/* Left Wings */}
          <path d="M26 34 C21 26, 14 18, 10 16 C12 23, 18 29, 26 34 Z" fill="#FF9933" />
          <path d="M26 34 C23 28, 17 23, 14 22 C16 26, 21 30, 26 34 Z" fill="#0284C7" />
          {/* Right Wings */}
          <path d="M26 34 C31 26, 38 18, 42 16 C40 23, 34 29, 26 34 Z" fill="#138808" />
          <path d="M26 34 C29 28, 35 23, 38 22 C36 26, 31 30, 26 34 Z" fill="#E11D48" />
          <circle cx="26" cy="18" r="3" fill="#E11D48" />
        </g>
        {/* Typography */}
        <text x="68" y="26" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="18" letterSpacing="0.8">
          SWAYAM
        </text>
        <text x="68" y="41" fill="#E11D48" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.2">
          शिक्षित भारत, उन्नत भारत
        </text>
        <text x="68" y="53" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          Ministry of Education
        </text>
      </svg>
    )
  },
  {
    id: 'niti-aayog',
    code: 'NITI Aayog',
    name: 'National Institution for Transforming India',
    hindiName: 'नीति आयोग',
    website: 'https://www.niti.gov.in',
    brandColor: '#0284C7',
    bgGlow: 'rgba(2, 132, 199, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* NITI Aayog Dynamic Tricolor Turbine Blades */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
          {/* Dynamic Curved Blades */}
          <path d="M26 10 C34 10, 42 18, 40 26 C36 26, 32 20, 26 18 Z" fill="#FF9933" />
          <path d="M42 26 C42 34, 34 42, 26 40 C26 36, 32 32, 34 26 Z" fill="#0284C7" />
          <path d="M26 42 C18 42, 10 34, 12 26 C16 26, 20 32, 26 34 Z" fill="#138808" />
          <path d="M10 26 C10 18, 18 10, 26 12 C26 16, 20 20, 18 26 Z" fill="#0369A1" />
          {/* Central Ashoka Hub */}
          <circle cx="26" cy="26" r="5" fill="#000080" />
          <circle cx="26" cy="26" r="2" fill="#FFFFFF" />
        </g>
        {/* Typography */}
        <text x="68" y="26" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="18" letterSpacing="0.2">
          NITI Aayog
        </text>
        <text x="68" y="41" fill="#0284C7" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.2">
          National Institution for Transforming India
        </text>
        <text x="68" y="53" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          नीति आयोग • भारत सरकार
        </text>
      </svg>
    )
  },
  {
    id: 'karmayogi',
    code: 'CBC',
    name: 'Capacity Building Commission / Mission Karmayogi',
    hindiName: 'मिशन कर्मयोगी',
    website: 'https://cbc.gov.in',
    brandColor: '#7C3AED',
    bgGlow: 'rgba(124, 58, 237, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mission Karmayogi Competence Helix & Wings Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" />
          {/* Karmayogi Ascending Flight Wings */}
          <path d="M10 28 C16 16, 26 14, 26 34 C26 14, 36 16, 42 28 C34 24, 26 28, 26 38 C26 28, 18 24, 10 28 Z" fill="#7C3AED" />
          {/* Flame of Competency / Gyan Torch */}
          <path d="M26 14 C28 17, 29 20, 27 22 C26 23, 25 21, 25 19 C24 21, 23 20, 26 14 Z" fill="#F59E0B" />
          {/* Base Foundation Arc */}
          <path d="M16 40 Q26 36 36 40" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {/* Typography */}
        <text x="68" y="24" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="16.5" letterSpacing="0.2">
          Mission Karmayogi
        </text>
        <text x="68" y="39" fill="#7C3AED" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.2">
          Capacity Building Commission
        </text>
        <text x="68" y="52" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          Civil Services Competency Framework
        </text>
      </svg>
    )
  },
  {
    id: 'isro',
    code: 'ISRO',
    name: 'Indian Space Research Organisation',
    hindiName: 'भारतीय अंतरिक्ष अनुसंधान संगठन',
    website: 'https://www.isro.gov.in',
    brandColor: '#EA580C',
    bgGlow: 'rgba(234, 88, 12, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Authentic ISRO Orange Chevron & Satellite Panels */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" />
          {/* Left Satellite Solar Panel */}
          <rect x="8" y="20" width="10" height="12" rx="1.5" fill="#0284C7" stroke="#0369A1" strokeWidth="1" />
          <line x1="13" y1="20" x2="13" y2="32" stroke="#FFFFFF" strokeWidth="0.8" />
          {/* Right Satellite Solar Panel */}
          <rect x="34" y="20" width="10" height="12" rx="1.5" fill="#0284C7" stroke="#0369A1" strokeWidth="1" />
          <line x1="39" y1="20" x2="39" y2="32" stroke="#FFFFFF" strokeWidth="0.8" />
          {/* Upward Launch Rocket Chevron (Iconic Orange Delta) */}
          <path d="M26 8 L33 34 L26 29 L19 34 Z" fill="#EA580C" />
          {/* Earth Curvature Horizon Arc */}
          <path d="M8 42 Q26 36 44 42" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
        {/* Typography */}
        <text x="68" y="26" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="21" letterSpacing="1.5">
          isro
        </text>
        <text x="68" y="41" fill="#EA580C" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="11" letterSpacing="0.4">
          इसरो • Department of Space
        </text>
        <text x="68" y="53" fill="#64748B" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.2">
          Indian Space Research Organisation
        </text>
      </svg>
    )
  },
  {
    id: 'moe',
    code: 'MoE',
    name: 'Ministry of Education',
    hindiName: 'शिक्षा मंत्रालय',
    website: 'https://www.education.gov.in',
    brandColor: '#0284C7',
    bgGlow: 'rgba(2, 132, 199, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ministry of Education Ashoka & Open Book Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Radiant Sun of Knowledge */}
          <circle cx="26" cy="16" r="7" fill="#F59E0B" />
          {/* Radiant Knowledge Rays */}
          <path d="M26 6 V9 M19 9 L21 11 M33 9 L31 11" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          {/* Open Book of Education */}
          <path d="M12 28 Q20 25 26 29 Q32 25 40 28 L40 37 Q32 34 26 38 Q20 34 12 37 Z" fill="#0284C7" />
          {/* Ashoka Base Pillar */}
          <rect x="24" y="38" width="4" height="6" fill="#0369A1" rx="0.5" />
          <rect x="21" y="44" width="10" height="2" fill="#0C4A6E" rx="0.5" />
        </g>
        {/* Typography */}
        <text x="68" y="22" fill="#FF9933" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="11" letterSpacing="0.3">
          शिक्षा मंत्रालय
        </text>
        <text x="68" y="38" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="14" letterSpacing="-0.2">
          Ministry of Education
        </text>
        <text x="68" y="52" fill="#0284C7" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="9.5" letterSpacing="0.3">
          Government of India • भारत सरकार
        </text>
      </svg>
    )
  },
  {
    id: 'dst',
    code: 'DST',
    name: 'Department of Science and Technology',
    hindiName: 'विज्ञान एवं प्रौद्योगिकी विभाग',
    website: 'https://dst.gov.in',
    brandColor: '#059669',
    bgGlow: 'rgba(5, 150, 105, 0.18)',
    renderLogo: () => (
      <svg viewBox="0 0 240 65" className="h-10 sm:h-12 w-auto max-w-[210px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* DST Atomic Science Orbit & Emblem Crest */}
        <g transform="translate(10, 6)">
          <circle cx="26" cy="26" r="24" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
          {/* Science Atom Electron Orbitals */}
          <ellipse cx="26" cy="26" rx="18" ry="7" stroke="#059669" strokeWidth="1.5" transform="rotate(30 26 26)" />
          <ellipse cx="26" cy="26" rx="18" ry="7" stroke="#0284C7" strokeWidth="1.5" transform="rotate(-30 26 26)" />
          <ellipse cx="26" cy="26" rx="18" ry="7" stroke="#D97706" strokeWidth="1.5" transform="rotate(90 26 26)" />
          {/* Central Nucleus */}
          <circle cx="26" cy="26" r="4.5" fill="#047857" />
          <circle cx="26" cy="26" r="1.8" fill="#FFFFFF" />
        </g>
        {/* Typography */}
        <text x="68" y="22" fill="#059669" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="10.5" letterSpacing="0.2">
          विज्ञान एवं प्रौद्योगिकी विभाग
        </text>
        <text x="68" y="38" fill="currentColor" className="text-slate-900 dark:text-white" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="13" letterSpacing="-0.2">
          Dept of Science & Technology
        </text>
        <text x="68" y="52" fill="#0284C7" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600" fontSize="9.5" letterSpacing="0.3">
          Ministry of Science & Tech • GoI
        </text>
      </svg>
    )
  }
];

export const GovernmentDepartments3D: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<'normal' | 'slow' | 'fast'>('normal');

  // Duplicate for seamless 3D marquee moving right to left
  const marqueeList = [...OFFICIAL_GOVERNMENT_DEPARTMENTS, ...OFFICIAL_GOVERNMENT_DEPARTMENTS];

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
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Departments of India: 3D Orbit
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
          {marqueeList.map((dept, index) => (
            <a
              key={`${dept.id}-${index}`}
              href={dept.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-64 sm:w-72 h-32 sm:h-36 shrink-0 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 flex flex-col items-center justify-center p-5 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.05] group/card relative overflow-hidden backdrop-blur-md cursor-pointer"
              style={{
                transform: 'rotateY(-5deg) rotateX(3deg)',
                transformStyle: 'preserve-3d'
              }}
              title={`Visit ${dept.name} (${dept.code}) Official Portal`}
            >
              {/* Dynamic Glow Accent Behind Logo */}
              <div
                className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover/card:opacity-40 transition-opacity pointer-events-none"
                style={{ backgroundColor: dept.brandColor }}
              />

              {/* Glossy Refraction Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none" />

              {/* ONLY THE OFFICIAL GOVERNMENT LOGO (No definitions or paragraphs) */}
              <div className="flex-1 flex items-center justify-center w-full transition-transform duration-300 group-hover/card:scale-105">
                {dept.renderLogo()}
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
