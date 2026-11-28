import React from 'react';

interface CapacityConnectLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'mark' | 'full';
  showSubtext?: boolean;
}

/**
 * CapacityConnectLogo
 * Official brand identity component replicating the custom circuit-cross crest
 * and typography uploaded by the user.
 */
export const CapacityConnectLogo: React.FC<CapacityConnectLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  showSubtext = false,
}) => {
  // Dimension sizing map
  const markDimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
  };

  const textSizes = {
    sm: { main: 'text-sm tracking-[0.18em]', sub: 'text-[9px] tracking-[0.38em]' },
    md: { main: 'text-base sm:text-lg tracking-[0.2em]', sub: 'text-[10px] sm:text-[11px] tracking-[0.42em]' },
    lg: { main: 'text-xl sm:text-2xl tracking-[0.22em]', sub: 'text-xs sm:text-sm tracking-[0.45em]' },
    xl: { main: 'text-3xl tracking-[0.25em]', sub: 'text-base tracking-[0.5em]' },
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Circuit Crest Emblem */}
      <div
        className={`${markDimensions[size]} shrink-0 rounded-xl bg-gradient-to-br from-[#030d22] via-[#051336] to-[#010614] border border-cyan-500/30 p-0.5 shadow-md shadow-cyan-950/40 relative overflow-hidden flex items-center justify-center group-hover:border-cyan-400/60 transition-all`}
      >
        {/* Subtle radial cyan glow behind circuit */}
        <div className="absolute inset-0 bg-radial from-cyan-500/25 via-sky-600/10 to-transparent pointer-events-none" />

        {/* Brand Image with fallback to vector circuit */}
        <img
          src="/capacity-connect-logo.png"
          alt="Capacity Connect Logo"
          className="w-full h-full object-cover relative z-10 rounded-lg"
          onError={(e) => {
            // If image fails, show SVG
            e.currentTarget.style.display = 'none';
          }}
        />

        {/* High-Fidelity Circuit SVG */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full absolute inset-0 z-0 p-1 filter drop-shadow-[0_0_3px_rgba(0,210,255,0.7)] opacity-0 group-hover:opacity-100 transition-opacity"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cyanCircuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#00d2ff" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 4 Rotated Quadrants generating the exact 4-way interlocking circuit */}
          {[0, 90, 180, 270].map((angle, idx) => (
            <g key={idx} transform={`rotate(${angle} 100 100)`}>
              {/* Outer L Bracket */}
              <path
                d="M76 122 V76 H122"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="miter"
              />

              {/* Vertical branch with top node */}
              <path
                d="M106 76 V42"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="106" cy="38" r="5.5" fill="#00d2ff" stroke="#e0f2fe" strokeWidth="1.5" />

              {/* Second vertical branch with top node */}
              <path
                d="M88 76 V56"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="88" cy="52" r="5.5" fill="#00d2ff" stroke="#e0f2fe" strokeWidth="1.5" />

              {/* Horizontal inner branch to central node */}
              <path
                d="M106 100 H126"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="130" cy="100" r="5" fill="#00d2ff" stroke="#e0f2fe" strokeWidth="1.5" />

              {/* Horizontal outer branch with right node */}
              <path
                d="M122 88 H148"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="153" cy="88" r="5.5" fill="#00d2ff" stroke="#e0f2fe" strokeWidth="1.5" />

              {/* Long horizontal branch with far right node */}
              <path
                d="M122 106 H160"
                stroke="url(#cyanCircuitGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="166" cy="106" r="5.5" fill="#00d2ff" stroke="#e0f2fe" strokeWidth="1.5" />
            </g>
          ))}

          {/* Central subtle node */}
          <circle cx="100" cy="100" r="2.5" fill="#38bdf8" opacity="0.6" />
        </svg>
      </div>

      {/* Brand Typography (when variant === 'full') */}
      {variant === 'full' && (
        <div className="flex flex-col min-w-0">
          {/* Main Title: CAPACITY */}
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black font-sans uppercase text-slate-900 dark:text-white ${textSizes[size].main}`}
              style={{ letterSpacing: '0.14em' }}
            >
              CAPACITY
            </span>
          </div>

          {/* Subtitle: CONNECT in Electric Cyan with Wide Letter-Spacing */}
          <div className="leading-none mt-1">
            <span
              className={`font-bold font-sans uppercase text-cyan-600 dark:text-cyan-400 ${textSizes[size].sub}`}
              style={{ letterSpacing: '0.38em' }}
            >
              CONNECT
            </span>
          </div>

          {showSubtext && (
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-1 hidden sm:block">
              Ministry of Earth Sciences • Government of India
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default CapacityConnectLogo;
