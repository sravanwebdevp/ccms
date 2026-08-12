import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
}

/**
 * Greater Visakhapatnam Municipal Corporation (GVMC) Official Emblem
 */
export const GvmcLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12', size, showText = false }) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <div className={`inline-flex items-center gap-2.5 ${showText ? '' : 'shrink-0'}`}>
      <svg
        viewBox="0 0 200 200"
        className={`${className} shrink-0 drop-shadow-sm select-none`}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Greater Visakhapatnam Municipal Corporation Logo"
      >
        <defs>
          <radialGradient id="gvmcBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#81c784" />
            <stop offset="60%" stopColor="#4caf50" />
            <stop offset="100%" stopColor="#2e7d32" />
          </radialGradient>
          <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="50%" stopColor="#FFB300" />
            <stop offset="100%" stopColor="#FF6F00" />
          </linearGradient>
          <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0288d1" />
            <stop offset="100%" stopColor="#01579b" />
          </linearGradient>
          <path id="textArcTop" d="M 25,100 A 75,75 0 1,1 175,100" />
          <path id="textArcBottom" d="M 175,100 A 75,75 0 0,1 25,100" />
        </defs>

        {/* Outer Golden Border Ring */}
        <circle cx="100" cy="100" r="96" fill="url(#goldRing)" stroke="#e65100" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="#5d4037" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Inner Green Disc */}
        <circle cx="100" cy="100" r="74" fill="url(#gvmcBg)" stroke="#1b5e20" strokeWidth="2" />

        {/* Circular Curved Text around Golden Ring */}
        <text fontSize="10.5" fontWeight="900" fill="#1a237e" letterSpacing="0.8">
          <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
            GREATER VISAKHAPATNAM
          </textPath>
        </text>

        <text fontSize="9.5" fontWeight="900" fill="#212121" letterSpacing="0.5">
          <textPath href="#textArcBottom" startOffset="50%" textAnchor="middle">
            * GVMC • CITY OF DESTINY *
          </textPath>
        </text>

        {/* Center Traditional Kalasam / Purna Kumbham */}
        <g transform="translate(100, 92)">
          {/* Kalasam Pot */}
          <path
            d="M -16,12 C -18,-2 -10,-12 0,-12 C 10,-12 18,-2 16,12 C 12,22 -12,22 -16,12 Z"
            fill="#ffb74d"
            stroke="#e65100"
            strokeWidth="1.5"
          />
          {/* Pot Lines */}
          <path d="M -14,2 Q 0,-4 14,2" fill="none" stroke="#e65100" strokeWidth="1" />
          <path d="M -12,8 Q 0,2 12,8" fill="none" stroke="#e65100" strokeWidth="1" />

          {/* Coconut & Mango Leaves on Kalasam */}
          <path d="M 0,-12 L -8,-24 Q 0,-20 8,-24 Z" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1" />
          <path d="M 0,-12 L -14,-18 Q -6,-14 0,-12 Z" fill="#388e3c" />
          <path d="M 0,-12 L 14,-18 Q 6,-14 0,-12 Z" fill="#388e3c" />

          {/* Top Coconut */}
          <circle cx="0" cy="-22" r="5" fill="#8d6e63" stroke="#4e342e" strokeWidth="1" />
        </g>

        {/* Coastal Ocean / Bay of Bengal Base */}
        <path
          d="M 28,122 C 50,116 70,126 100,122 C 130,118 150,126 172,122 L 172,168 C 150,172 130,172 100,172 C 70,172 50,172 28,168 Z"
          fill="url(#oceanGrad)"
          clipPath="url(#discClip)"
        />

        {/* City Skyline & Hills Silhouette */}
        <path
          d="M 32,122 L 42,112 L 52,122 L 65,115 L 75,122 L 88,105 L 98,122 L 115,110 L 130,122 L 145,114 L 160,122 Z"
          fill="#1b5e20"
          opacity="0.85"
        />

        {/* Coastal Waves */}
        <path d="M 35,135 Q 60,128 85,135 T 135,135 T 165,135" fill="none" stroke="#b3e5fc" strokeWidth="1.5" />
        <path d="M 30,145 Q 65,138 100,145 T 170,145" fill="none" stroke="#81d4fa" strokeWidth="1" />

        {/* Telugu Inscription Subtext Banner */}
        <path d="M 45,62 Q 100,42 155,62" fill="none" stroke="#ffeb3b" strokeWidth="0.5" />
        <text x="100" y="55" fontSize="8" fontWeight="bold" fill="#ffffff" textAnchor="middle">
          మహా విశాఖ నగరపాలక సంస్థ
        </text>

        {/* Small City Icons (Sanitation, Roads, Tech) */}
        <circle cx="55" cy="85" r="7" fill="#ffffff" opacity="0.9" />
        <path d="M 52,87 L 55,82 L 58,87 Z" fill="#2e7d32" />

        <circle cx="145" cy="85" r="7" fill="#ffffff" opacity="0.9" />
        <path d="M 142,88 L 148,88 M 145,82 L 145,88" stroke="#1565c0" strokeWidth="1.5" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="text-[10px] font-black tracking-widest text-amber-600 uppercase">
            GVMC • AP
          </span>
          <span className="text-xs font-black text-slate-900 leading-none">
            Visakhapatnam Municipal Corp
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Government of Andhra Pradesh Official State Emblem
 */
export const ApGovtLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12', size, showText = false }) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <div className={`inline-flex items-center gap-2.5 ${showText ? '' : 'shrink-0'}`}>
      <svg
        viewBox="0 0 200 200"
        className={`${className} shrink-0 drop-shadow-sm select-none`}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Government of Andhra Pradesh Emblem"
      >
        <defs>
          <linearGradient id="apGreenRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b5e20" />
            <stop offset="100%" stopColor="#0d3b11" />
          </linearGradient>
          <radialGradient id="sunGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9c4" />
            <stop offset="40%" stopColor="#ffee58" />
            <stop offset="100%" stopColor="#fbc02d" />
          </radialGradient>
          <path id="apArcTop" d="M 28,100 A 72,72 0 1,1 172,100" />
          <path id="apArcBottom" d="M 172,100 A 72,72 0 0,1 28,100" />
        </defs>

        {/* Outer Dark Green Ring */}
        <circle cx="100" cy="100" r="96" fill="url(#apGreenRing)" stroke="#fbc02d" strokeWidth="3" />

        {/* Outer Gold Beaded Decorative Ring */}
        <circle cx="100" cy="100" r="88" fill="none" stroke="#fff176" strokeWidth="1.5" strokeDasharray="2 3" />

        {/* Inner White Field */}
        <circle cx="100" cy="100" r="72" fill="#ffffff" stroke="#1b5e20" strokeWidth="2" />

        {/* Top Telugu Text: ఆంధ్రప్రదేశ్ ప్రభుత్వం */}
        <text fontSize="10" fontWeight="900" fill="#ffffff" letterSpacing="0.5">
          <textPath href="#apArcTop" startOffset="50%" textAnchor="middle">
            ఆంధ్రప్రదేశ్ ప్రభుత్వం
          </textPath>
        </text>

        {/* Bottom Text: ANDHRA PRADESH • सत्यमेव जयते */}
        <text fontSize="8.5" fontWeight="900" fill="#ffffff" letterSpacing="0.6">
          <textPath href="#apArcBottom" startOffset="50%" textAnchor="middle">
            ANDHRA PRADESH • सत्यमेव जयते
          </textPath>
        </text>

        {/* Center Sunburst Rays (Dhanyakataka Stupa Amaravati Pattern) */}
        <g transform="translate(100, 90)">
          {/* 24 Rays */}
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={38 * Math.cos((i * 15 * Math.PI) / 180)}
              y2={38 * Math.sin((i * 15 * Math.PI) / 180)}
              stroke="#f57f17"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}

          {/* Central Golden Disc */}
          <circle cx="0" cy="0" r="22" fill="url(#sunGold)" stroke="#f57f17" strokeWidth="1.5" />

          {/* Inner Amaravati Chakra Ornament */}
          <circle cx="0" cy="0" r="14" fill="none" stroke="#e65100" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="0" cy="0" r="8" fill="#e65100" />
        </g>

        {/* Lion Capital of Ashoka at Bottom Base */}
        <g transform="translate(100, 142)">
          {/* Base Pedestal */}
          <rect x="-22" y="10" width="44" height="8" rx="2" fill="#d84315" stroke="#bf360c" strokeWidth="1" />
          {/* Dharma Chakra on Base */}
          <circle cx="0" cy="14" r="3" fill="#ffffff" stroke="#bf360c" strokeWidth="0.8" />

          {/* Ashoka Lion Silhouette (Red/Vermillion) */}
          <path
            d="M -12,10 C -14,2 -10,-8 -12,-16 C -8,-18 -4,-18 0,-20 C 4,-18 8,-18 12,-16 C 10,-8 14,2 12,10 Z"
            fill="#d84315"
            stroke="#b71c1c"
            strokeWidth="1"
          />
          {/* Lion Mane & Details */}
          <path d="M -6,-12 Q 0,-8 6,-12" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M -8,-4 Q 0,0 8,-4" fill="none" stroke="#ffffff" strokeWidth="1" />
        </g>

        {/* Telugu Motto below Lion Capital */}
        <text x="100" y="174" fontSize="7.5" fontWeight="bold" fill="#1b5e20" textAnchor="middle">
          సత్యమేవ జయతే
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="text-[10px] font-black tracking-widest text-emerald-700 uppercase">
            Govt of AP
          </span>
          <span className="text-xs font-black text-slate-900 leading-none">
            ఆంధ్రప్రదేశ్ ప్రభుత్వం
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Combined Official Emblem Badge showing both AP Govt & GVMC Seals
 */
export const DualGovtLogos: React.FC<{ size?: number; className?: string }> = ({ size = 44, className = '' }) => {
  return (
    <div className={`flex items-center gap-2 bg-white/90 p-1.5 rounded-xl border border-slate-200 shadow-2xs ${className}`}>
      <ApGovtLogo size={size} />
      <div className="h-7 w-px bg-slate-300"></div>
      <GvmcLogo size={size} />
    </div>
  );
};
