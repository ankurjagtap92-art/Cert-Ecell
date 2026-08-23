import React from 'react';

export const KjeiLogo: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => {
  return (
    <svg viewBox="0 0 240 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Golden Wings */}
      <g id="kjei-wings">
        <path
          d="M120 70 C70 20 20 45 5 80 C28 76 58 80 82 95 C52 108 28 128 15 155 C45 142 75 138 98 148 C98 120 105 85 120 70 Z"
          fill="url(#kjeiGoldWing)"
          stroke="#B45309"
          strokeWidth="1.2"
        />
        <path
          d="M120 70 C170 20 220 45 235 80 C212 76 182 80 158 95 C188 108 212 128 225 155 C195 142 165 138 142 148 C142 120 135 85 120 70 Z"
          fill="url(#kjeiGoldWing)"
          stroke="#B45309"
          strokeWidth="1.2"
        />
        {/* Sunburst Feather Ribs */}
        <path d="M120 70 L10 80 M120 75 L30 110 M120 80 L20 145 M120 70 L230 80 M120 75 L210 110 M120 80 L220 145" stroke="#FDE68A" strokeWidth="1" opacity="0.7" />
      </g>

      {/* Top Deity Head Oval */}
      <ellipse cx="120" cy="40" rx="22" ry="28" fill="#FFFFFF" stroke="#881337" strokeWidth="2" />
      <g fill="#881337" transform="translate(104, 18) scale(0.7)">
        {/* Deity Head Iconography */}
        <path d="M22 6 C16 6 12 14 12 24 C12 36 18 48 22 52 C26 48 32 36 32 24 C32 14 28 6 22 6 Z" />
        <path d="M10 16 C6 18 4 26 4 34 C4 42 8 48 12 50 C10 44 8 36 8 30 C8 24 9 18 10 16 Z" />
        <path d="M34 16 C38 18 40 26 40 34 C40 42 36 48 32 50 C34 44 36 36 36 30 C36 24 35 18 34 16 Z" />
        {/* Crown Mukut */}
        <polygon points="22,0 16,10 28,10" fill="#F59E0B" stroke="#B45309" strokeWidth="0.8" />
      </g>

      {/* Central Crimson Shield */}
      <path
        d="M60 62 Q120 48 180 62 L180 165 C180 215 120 242 120 242 C120 242 60 215 60 165 Z"
        fill="#881337"
        stroke="#F59E0B"
        strokeWidth="5"
      />
      {/* Inner Gold Shield Border */}
      <path
        d="M68 70 Q120 58 172 70 L172 162 C172 205 120 230 120 230 C120 230 68 205 68 162 Z"
        fill="#7F1D1D"
        stroke="#FDE68A"
        strokeWidth="2"
      />

      {/* Shield Text: KJ'S EDUCATIONAL INSTITUTES */}
      <text x="120" y="93" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="'Montserrat', sans-serif" letterSpacing="0.8">
        KJ'S
      </text>
      <text x="120" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="'Montserrat', sans-serif" letterSpacing="0.5">
        EDUCATIONAL
      </text>
      <text x="120" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="'Montserrat', sans-serif" letterSpacing="0.5">
        INSTITUTES
      </text>

      {/* Center Black Triangle Symbol with Factory / Plant / Tool */}
      <polygon points="120,132 86,182 154,182" fill="#0B1320" stroke="#F59E0B" strokeWidth="1.5" />
      {/* Green Plant */}
      <path d="M120 138 C120 148 122 155 122 165" stroke="#22C55E" strokeWidth="2.5" />
      <path d="M120 142 C125 140 128 142 126 148 C124 148 122 146 120 145 Z" fill="#22C55E" />
      <path d="M120 146 C115 144 112 146 114 152 C116 152 118 150 120 149 Z" fill="#22C55E" />
      {/* Yellow Gear & Factory Chimney */}
      <path d="M112 162 L120 162 L120 178 L112 178 Z" fill="#F59E0B" />
      <path d="M128 166 L138 166 L138 178 L128 178 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M138 170 L146 170 L146 178 L138 178 Z" fill="#FFFFFF" opacity="0.7" />

      {/* KJEI Bold Acronym */}
      <text x="120" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="'Montserrat', sans-serif" letterSpacing="1.2">
        KJEI
      </text>

      {/* Symmetrical Heraldic Lions (Yellow body, Red Mane) */}
      {/* Left Lion */}
      <g transform="translate(18, 208) scale(0.55)">
        <path d="M10 40 C10 25 25 10 45 10 C60 10 70 20 75 35 C85 30 110 32 115 50 C115 65 100 70 85 70 L20 70 C10 70 10 55 10 40 Z" fill="#F59E0B" />
        <path d="M35 15 C30 15 25 25 25 40 C25 55 35 65 50 65 C45 50 45 30 35 15 Z" fill="#881337" />
        <circle cx="65" cy="24" r="3.5" fill="#000000" />
      </g>
      {/* Right Lion */}
      <g transform="translate(222, 208) scale(-0.55, 0.55)">
        <path d="M10 40 C10 25 25 10 45 10 C60 10 70 20 75 35 C85 30 110 32 115 50 C115 65 100 70 85 70 L20 70 C10 70 10 55 10 40 Z" fill="#F59E0B" />
        <path d="M35 15 C30 15 25 25 25 40 C25 55 35 65 50 65 C45 50 45 30 35 15 Z" fill="#881337" />
        <circle cx="65" cy="24" r="3.5" fill="#000000" />
      </g>

      {/* Sanskrit Ribbon Banner at bottom */}
      <path
        d="M25 272 L50 258 L190 258 L215 272 L198 288 L180 276 L60 276 L42 288 Z"
        fill="#881337"
        stroke="#F59E0B"
        strokeWidth="1.8"
      />
      <text
        x="120"
        y="270"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.8"
        fontWeight="bold"
        fontFamily="'Montserrat', 'Noto Sans Devanagari', sans-serif"
        letterSpacing="0.4"
      >
        ॥ न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ॥
      </text>

      <defs>
        <linearGradient id="kjeiGoldWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const ECellTaeLogo: React.FC<{ className?: string; darkTheme?: boolean }> = ({
  className = 'w-32 h-20',
  darkTheme = false,
}) => {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crescent Moon Swoosh */}
      <path
        d="M100 14 C65 14 38 38 38 68 C38 88 50 102 68 110 C80 95 95 82 115 72 C90 78 72 90 62 105 C50 98 44 86 44 70 C44 44 68 22 98 22 C125 22 146 40 148 64 C132 52 112 44 92 40 C114 44 135 55 152 70 C154 55 148 38 135 27 C125 18 112 14 100 14 Z"
        fill={darkTheme ? '#FFFFFF' : '#0B1320'}
      />

      {/* Main Solid Crescent Base */}
      <path
        d="M96 20 C62 20 40 45 40 75 C40 98 56 116 80 120 C65 110 56 94 56 76 C56 52 74 32 98 32 C124 32 144 50 146 75 C150 45 128 20 96 20 Z"
        fill={darkTheme ? '#FFFFFF' : '#0B1320'}
      />

      {/* Dynamic Diagonal Rocket Blast Trail */}
      <path
        d="M30 128 L152 35"
        stroke="#FF5500"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <polygon points="144,30 162,20 154,38 148,34" fill="#FF5500" />
      <polygon points="148,32 165,18 158,39" fill="#EA580C" />

      {/* Text "E-Cell" */}
      <text
        x="100"
        y="136"
        textAnchor="middle"
        fill={darkTheme ? '#FFFFFF' : '#0B1320'}
        fontSize="22"
        fontWeight="900"
        fontFamily="'Montserrat', sans-serif"
        letterSpacing="0.5"
      >
        E-Cell
      </text>

      {/* Text "TAE" */}
      <text
        x="100"
        y="156"
        textAnchor="middle"
        fill={darkTheme ? '#FFFFFF' : '#000000'}
        fontSize="22"
        fontWeight="900"
        fontFamily="'Montserrat', sans-serif"
        letterSpacing="2"
      >
        TAE
      </text>
    </svg>
  );
};

export const GraduationCapIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-12' }) => {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Graduation Cap */}
      <polygon points="60,8 108,24 60,40 12,24" fill="#143240" stroke="#F59E0B" strokeWidth="2.5" />
      <polygon points="60,13 100,24 60,35 20,24" fill="#0A192F" />
      {/* Cap Skull Base */}
      <path d="M32 30 L32 44 C32 54 88 54 88 44 L88 30 C78 36 68 38 60 38 C52 38 42 36 32 30 Z" fill="#143240" stroke="#F59E0B" strokeWidth="1.8" />
      {/* Gold Tassel */}
      <path d="M60 24 Q82 26 94 38" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="94" cy="38" r="3.5" fill="#D97706" />
      <path d="M94 41 L91 56 L97 56 Z" fill="#F59E0B" />

      {/* Open Book Wings / Pages Underneath */}
      <path
        d="M25 58 Q60 52 60 68 Q60 52 95 58 L95 64 Q60 58 60 74 Q60 58 25 64 Z"
        fill="#F59E0B"
        stroke="#B45309"
        strokeWidth="1.2"
      />
      <path
        d="M28 62 Q60 56 60 70 Q60 56 92 62 L92 66 Q60 60 60 74 Q60 60 28 66 Z"
        fill="#FDE68A"
      />
    </svg>
  );
};

import { getCustomAssets } from '../utils/customTemplate';

export const SignatureGulnaz: React.FC<{ className?: string }> = ({ className = 'w-36 h-14' }) => {
  const customImg = getCustomAssets().signatureGulnazImage;
  if (customImg) {
    return <img src={customImg} alt="Prof. Gulnaz Thakur Signature" className={`${className} object-contain`} />;
  }

  return (
    <svg viewBox="0 0 220 95" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ultra-realistic hand-signed ink strokes in fountain-pen blue-black */}
      <g stroke="#0f1d33" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Main continuous outer flourish and initial loops */}
        <path
          d="M 72 58 
             C 52 70, 24 64, 22 42 
             C 20 18, 50 10, 72 18 
             C 86 24, 82 46, 68 56 
             C 54 64, 36 56, 38 40 
             C 40 26, 56 22, 68 30 
             C 76 36, 74 48, 64 54 
             C 56 58, 48 52, 50 42 
             C 52 32, 62 30, 70 36"
          strokeWidth="2.7"
        />
        {/* Connected cursive letter loops */}
        <path
          d="M 70 36 
             C 75 32, 82 33, 86 40 
             C 89 46, 85 52, 78 52 
             C 72 51, 74 43, 79 38
             C 84 34, 92 36, 95 43
             C 97 49, 92 55, 84 55
             C 89 50, 98 42, 104 46
             C 108 50, 105 56, 98 56"
          strokeWidth="2.5"
        />
        {/* Confident upward diagonal slash rising to peak */}
        <path
          d="M 64 62 L 148 16"
          strokeWidth="3.2"
        />
        {/* Crest vertex and descending sharp zigzag flourish */}
        <path
          d="M 148 16 
             L 124 46 
             L 152 32 
             L 134 56
             C 142 53, 154 48, 160 46"
          strokeWidth="2.6"
        />
        {/* Intersecting secondary underline slash */}
        <path
          d="M 94 64 L 158 38"
          strokeWidth="2.4"
        />
      </g>
    </svg>
  );
};

export const SignaturePratima: React.FC<{ className?: string }> = ({ className = 'w-36 h-14' }) => {
  const customImg = getCustomAssets().signaturePratimaImage;
  if (customImg) {
    return <img src={customImg} alt="Dr. Pratima Patil Signature" className={`${className} object-contain`} />;
  }

  return (
    <svg viewBox="0 0 220 90" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ultra-realistic hand-signed ink strokes in fountain-pen blue-black */}
      <g stroke="#0f1d33" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Swift top horizontal header stroke of 'P' */}
        <path
          d="M 30 26 C 45 24, 65 21, 84 20"
          strokeWidth="3.2"
        />
        {/* Sharp angled downward descender stem */}
        <path
          d="M 32 25 L 24 58 L 38 42"
          strokeWidth="3.0"
        />
        {/* Fluid 'r' arch and 'p' stem with loop */}
        <path
          d="M 38 42 
             C 45 33, 53 32, 58 37 
             L 53 66"
          strokeWidth="2.8"
        />
        {/* 'p' loop transitioning into cursive 'a' */}
        <path
          d="M 53 48 
             C 58 37, 70 35, 73 42 
             C 75 48, 68 53, 58 50
             C 65 44, 76 39, 83 45
             C 87 49, 83 55, 76 53"
          strokeWidth="2.6"
        />
        {/* 't' vertical stems with crossed horizontal bars */}
        <path
          d="M 85 33 L 87 51 
             M 79 40 L 95 38"
          strokeWidth="2.5"
        />
        <path
          d="M 98 31 L 100 49 
             M 93 38 L 107 36"
          strokeWidth="2.5"
        />
        {/* 'i' connection */}
        <path
          d="M 110 37 L 112 49"
          strokeWidth="2.5"
        />
        {/* Tall sweeping loop 'l' on right */}
        <path
          d="M 116 49 
             C 120 37, 126 16, 134 16 
             C 140 16, 141 30, 136 44 
             C 134 50, 139 52, 144 48"
          strokeWidth="2.8"
        />
        {/* Clean, decisive underline flourish */}
        <path
          d="M 74 58 L 178 44"
          strokeWidth="3.0"
        />
      </g>
    </svg>
  );
};

export const SignaturePatil: React.FC<{ className?: string }> = ({ className = 'w-36 h-14' }) => {
  const customImg = getCustomAssets().signaturePatilImage;
  if (customImg) {
    return <img src={customImg} alt="Dr. R. J. Patil Signature" className={`${className} object-contain`} />;
  }

  return (
    <svg viewBox="0 0 210 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ultra-realistic hand-signed ink strokes in fountain-pen blue-black */}
      <g stroke="#0f1d33" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Left vertical angled base stem with subtle hook */}
        <path
          d="M 44 36 L 53 74 M 53 74 L 45 80"
          strokeWidth="3.2"
        />
        {/* Bold expressive monogram contours */}
        <path
          d="M 46 42 
             L 34 49 
             L 48 56 
             L 32 65 
             L 51 69"
          strokeWidth="2.8"
        />
        <path
          d="M 46 38 
             C 54 30, 64 30, 66 39 
             C 68 46, 59 51, 50 51 
             C 59 51, 71 48, 73 58 
             C 75 67, 63 72, 53 70"
          strokeWidth="2.7"
        />
        {/* Cursive cursive 'atil' letters */}
        <path
          d="M 60 59 
             C 67 49, 78 45, 81 54 
             C 83 61, 76 67, 67 65
             C 74 58, 85 43, 89 50
             L 92 60"
          strokeWidth="2.6"
        />
        {/* High crossbar loop */}
        <path
          d="M 80 47 
             C 84 38, 98 34, 102 41 
             C 106 48, 96 57, 88 55"
          strokeWidth="2.6"
        />
        {/* Confident, authoritative upward spear stroke cutting across rightward */}
        <path
          d="M 58 78 L 165 30"
          strokeWidth="3.4"
        />
      </g>
    </svg>
  );
};

export const SecuritySeal: React.FC<{ certNumber: string; type: 'participation' | 'volunteer' }> = ({
  certNumber,
  type,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-center">
      <div className="text-[9px] font-bold tracking-widest text-amber-900 uppercase">
        {type === 'participation' ? 'Official Participant Seal' : 'Official Volunteer Seal'}
      </div>
      <div className="font-mono text-[8.5px] text-amber-800 font-semibold tracking-wider mt-0.5">
        {certNumber}
      </div>
      <div className="text-[7.5px] text-amber-700/80 mt-0.5">
        E-Cell TAE • Verified Credential
      </div>
    </div>
  );
};
