import React from 'react';

export const KjeiLogo: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => {
  const [imgSrc, setImgSrc] = React.useState('/logo.png');

  return (
    <img
      src={imgSrc}
      alt="KJ's Educational Institutes Logo"
      onError={() => setImgSrc('/logo.svg')}
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};

export const ECellTaeLogo: React.FC<{ className?: string; darkTheme?: boolean }> = ({
  className = 'w-20 sm:w-24 h-auto max-h-18 sm:max-h-20',
}) => {
  const [imgSrc, setImgSrc] = React.useState('/ecell-logo.png');

  return (
    <div className="relative rounded-xl overflow-hidden bg-black p-1 shadow-md border-2 border-amber-500/40 flex items-center justify-center">
      <img
        src={imgSrc}
        alt="E-Cell TAE Logo"
        onError={() => setImgSrc('/ecell-logo.svg')}
        className={`${className} object-contain`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export const GraduationCapIcon: React.FC<{ className?: string }> = ({ className = 'w-24 h-16' }) => {
  return (
    <svg viewBox="0 0 160 110" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Rich Metallic Gold Gradient for the Book Pages */}
        <linearGradient id="goldBookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="30%" stopColor="#F59E0B" />
          <stop offset="70%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="goldPageGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="navyCapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="50%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      {/* ==================== 1. OPEN GOLDEN BOOK WINGS / PAGES ==================== */}
      {/* Lower Spine / Base Book Cover */}
      <path
        d="M 22 88
           C 50 78, 72 78, 80 84
           C 88 78, 110 78, 138 88
           L 134 94
           C 108 84, 88 84, 80 90
           C 72 84, 52 84, 26 94 Z"
        fill="url(#goldBookGrad)"
      />

      {/* Left Book Page Layers (Fan-spread leaves) */}
      <path
        d="M 25 84
           C 48 72, 70 72, 80 78
           L 80 82
           C 70 76, 48 76, 25 88 Z"
        fill="url(#goldPageGrad)"
        stroke="#D97706"
        strokeWidth="0.8"
      />
      <path
        d="M 30 78
           C 52 66, 72 68, 80 74
           L 80 78
           C 72 72, 52 70, 30 82 Z"
        fill="#FFFBEB"
        stroke="#F59E0B"
        strokeWidth="0.8"
      />
      <path
        d="M 36 72
           C 55 62, 72 64, 80 70
           L 80 74
           C 72 68, 55 66, 36 76 Z"
        fill="#FFFFFF"
        stroke="#D97706"
        strokeWidth="0.7"
      />

      {/* Right Book Page Layers (Fan-spread leaves) */}
      <path
        d="M 135 84
           C 112 72, 90 72, 80 78
           L 80 82
           C 90 76, 112 76, 135 88 Z"
        fill="url(#goldPageGrad)"
        stroke="#D97706"
        strokeWidth="0.8"
      />
      <path
        d="M 130 78
           C 108 66, 88 68, 80 74
           L 80 78
           C 88 72, 108 70, 130 82 Z"
        fill="#FFFBEB"
        stroke="#F59E0B"
        strokeWidth="0.8"
      />
      <path
        d="M 124 72
           C 105 62, 88 64, 80 70
           L 80 74
           C 88 68, 105 66, 124 76 Z"
        fill="#FFFFFF"
        stroke="#D97706"
        strokeWidth="0.7"
      />

      {/* Center Spine Divider */}
      <line x1="80" y1="68" x2="80" y2="88" stroke="#B45309" strokeWidth="1.5" />

      {/* ==================== 2. GRADUATION MORTARBOARD CAP ==================== */}
      {/* Cap Skull Skullband Base */}
      <path
        d="M 52 44
           L 52 56
           C 52 66, 108 66, 108 56
           L 108 44
           C 98 50, 88 52, 80 52
           C 72 52, 62 50, 52 44 Z"
        fill="url(#navyCapGrad)"
        stroke="#F59E0B"
        strokeWidth="1.5"
      />
      
      {/* Skull Base Highlight Rim */}
      <path
        d="M 54 55
           C 62 62, 98 62, 106 55"
        stroke="#38BDF8"
        strokeWidth="1"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* Top Diamond Rhombus / Cap Board */}
      <polygon
        points="80,14 136,36 80,56 24,36"
        fill="url(#navyCapGrad)"
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
      {/* Inner Depth Edge */}
      <polygon
        points="80,18 128,36 80,52 32,36"
        fill="#0B132B"
      />

      {/* Cap Center Gold Button */}
      <circle cx="80" cy="35" r="4.5" fill="url(#goldBookGrad)" stroke="#78350F" strokeWidth="0.8" />

      {/* Tassel Ribbon draping down right */}
      <path
        d="M 80 35
           C 105 36, 118 48, 122 62"
        stroke="#F59E0B"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tassel Ring & Fringe */}
      <circle cx="122" cy="62" r="3.5" fill="#D97706" />
      <polygon points="122,64 117,82 127,82" fill="url(#goldBookGrad)" stroke="#92400E" strokeWidth="0.5" />
      <line x1="122" y1="65" x2="122" y2="82" stroke="#78350F" strokeWidth="1" />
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
