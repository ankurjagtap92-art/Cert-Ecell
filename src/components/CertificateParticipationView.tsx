import React, { useState } from 'react';
import {
  KjeiLogo,
  ECellTaeLogo,
  GraduationCapIcon,
  SignatureGulnaz,
  SignaturePratima,
  SignaturePatil,
} from './CertificateLogos';
import { getCustomAssets, getFieldCoordinates } from '../utils/customTemplate';

export type CertificateStyleTheme = 'official_canva' | 'royal_gold' | 'imperial_sapphire' | 'academic_prestige';

interface CertificateParticipationProps {
  recipientName: string;
  certificateNumber: string;
  email: string;
  id?: string;
  selectedTheme?: CertificateStyleTheme;
}

export const CertificateParticipationView = React.forwardRef<HTMLDivElement, CertificateParticipationProps>(
  ({ recipientName, certificateNumber, email, id = 'certificate-participation-node', selectedTheme = 'official_canva' }, ref) => {
    const assets = getCustomAssets();
    const customBg = assets.participationBgImage;
    const coords = getFieldCoordinates();

    return (
      <div
        id={id}
        ref={ref}
        className="relative w-full max-w-[1000px] aspect-[1.414/1] bg-white text-slate-900 overflow-hidden shadow-2xl mx-auto select-none print-certificate-container"
        style={{
          boxSizing: 'border-box',
          ...(customBg
            ? {
                backgroundImage: `url(${customBg})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }
            : {}),
        }}
      >
        {/* CASE 1: FIXED ORIGINAL CANVA BACKGROUND TEMPLATE IS ACTIVE */}
        {customBg ? (
          <>
            {/* Dynamic Participant Name rendered precisely at configurable coordinates */}
            <div
              className="absolute pointer-events-none transition-all"
              style={{
                left: `${coords.nameX}%`,
                top: `${coords.nameY}%`,
                transform:
                  coords.nameAlignment === 'center'
                    ? 'translate(-50%, -50%)'
                    : coords.nameAlignment === 'right'
                    ? 'translate(-100%, -50%)'
                    : 'translate(0, -50%)',
                textAlign: coords.nameAlignment,
                fontSize: `clamp(18px, 3.4cqw, ${coords.nameFontSize}px)`,
                fontFamily: coords.nameFontFamily,
                fontWeight: coords.nameFontWeight,
                color: coords.nameColor,
                letterSpacing: coords.nameLetterSpacing,
                whiteSpace: 'nowrap',
                textDecoration: coords.nameUnderline ? 'underline' : 'none',
                zIndex: 30,
              }}
            >
              {recipientName || 'Participant Name'}
            </div>

            {/* Optional Overlay Certificate Identifier (Configurable) */}
            {coords.showCertId && (
              <div
                className="absolute pointer-events-none text-slate-500 font-mono"
                style={{
                  left: `${coords.certIdX}%`,
                  top: `${coords.certIdY}%`,
                  transform: 'translate(-50%, -50%)',
                  fontSize: `clamp(8px, 1cqw, ${coords.certIdFontSize}px)`,
                  color: coords.certIdColor,
                  zIndex: 30,
                  opacity: 0.85,
                }}
              >
                ID: {certificateNumber}
              </div>
            )}
          </>
        ) : selectedTheme === 'royal_gold' ? (
          /* THEME 2: ROYAL SOVEREIGN GOLD FILIGREE */
          <div className="relative w-full h-full flex flex-col justify-between p-8 sm:p-10 md:p-12 text-center bg-[#FDFCF7]">
            {/* Ornate Gold Border & Corner Filigrees */}
            <div className="absolute inset-4 sm:inset-5 border-4 border-[#C29B38] pointer-events-none z-10" />
            <div className="absolute inset-6 sm:inset-7 border border-[#E5C365]/60 pointer-events-none z-10" />
            <div className="absolute inset-8 sm:inset-9 border-2 border-dashed border-[#C29B38]/40 pointer-events-none z-10" />

            {/* Corner Ornaments */}
            <svg className="absolute top-4 left-4 w-24 h-24 pointer-events-none z-20 text-[#B45309]" viewBox="0 0 100 100" fill="currentColor">
              <path d="M0,0 L45,0 C35,10 25,20 20,35 C15,20 10,10 0,0 Z" />
              <circle cx="28" cy="28" r="4" fill="#D97706" />
              <path d="M0,0 L0,45 C10,35 20,25 35,20 C20,15 10,10 0,0 Z" />
              <line x1="12" y1="12" x2="65" y2="12" stroke="#C29B38" strokeWidth="2" />
              <line x1="12" y1="12" x2="12" y2="65" stroke="#C29B38" strokeWidth="2" />
            </svg>
            <svg className="absolute top-4 right-4 w-24 h-24 pointer-events-none z-20 text-[#B45309]" viewBox="0 0 100 100" fill="currentColor" style={{ transform: 'scaleX(-1)' }}>
              <path d="M0,0 L45,0 C35,10 25,20 20,35 C15,20 10,10 0,0 Z" />
              <circle cx="28" cy="28" r="4" fill="#D97706" />
              <path d="M0,0 L0,45 C10,35 20,25 35,20 C20,15 10,10 0,0 Z" />
              <line x1="12" y1="12" x2="65" y2="12" stroke="#C29B38" strokeWidth="2" />
              <line x1="12" y1="12" x2="12" y2="65" stroke="#C29B38" strokeWidth="2" />
            </svg>
            <svg className="absolute bottom-4 left-4 w-24 h-24 pointer-events-none z-20 text-[#B45309]" viewBox="0 0 100 100" fill="currentColor" style={{ transform: 'scaleY(-1)' }}>
              <path d="M0,0 L45,0 C35,10 25,20 20,35 C15,20 10,10 0,0 Z" />
              <circle cx="28" cy="28" r="4" fill="#D97706" />
              <path d="M0,0 L0,45 C10,35 20,25 35,20 C20,15 10,10 0,0 Z" />
              <line x1="12" y1="12" x2="65" y2="12" stroke="#C29B38" strokeWidth="2" />
              <line x1="12" y1="12" x2="12" y2="65" stroke="#C29B38" strokeWidth="2" />
            </svg>
            <svg className="absolute bottom-4 right-4 w-24 h-24 pointer-events-none z-20 text-[#B45309]" viewBox="0 0 100 100" fill="currentColor" style={{ transform: 'scale(-1)' }}>
              <path d="M0,0 L45,0 C35,10 25,20 20,35 C15,20 10,10 0,0 Z" />
              <circle cx="28" cy="28" r="4" fill="#D97706" />
              <path d="M0,0 L0,45 C10,35 20,25 35,20 C20,15 10,10 0,0 Z" />
              <line x1="12" y1="12" x2="65" y2="12" stroke="#C29B38" strokeWidth="2" />
              <line x1="12" y1="12" x2="12" y2="65" stroke="#C29B38" strokeWidth="2" />
            </svg>

            {/* Header row */}
            <div className="relative z-20 flex items-center justify-between px-6 sm:px-12 pt-2">
              <KjeiLogo className="w-24 sm:w-28 h-auto" />
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border-2 border-amber-600 bg-amber-50 flex items-center justify-center shadow-inner">
                  <GraduationCapIcon className="w-8 h-8" />
                </div>
              </div>
              <ECellTaeLogo className="w-20 sm:w-24 h-auto max-h-18" />
            </div>

            {/* Main Content */}
            <div className="relative z-20 my-auto py-1">
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest text-[#1e293b] uppercase">
                CERTIFICATE OF PARTICIPATION
              </h1>
              <div className="flex items-center justify-center gap-3 my-2">
                <div className="h-[1.5px] w-16 bg-amber-600/80" />
                <span className="text-xs font-bold font-montserrat tracking-[0.25em] text-amber-900 uppercase">
                  IGNITION-T3 • EUREKA PITCH PERFECT
                </span>
                <div className="h-[1.5px] w-16 bg-amber-600/80" />
              </div>

              <p className="font-playfair italic text-slate-700 text-sm sm:text-base mt-3">
                This honor is proudly conferred upon
              </p>

              <div className="my-2 sm:my-3">
                <span
                  style={{
                    fontFamily: coords.nameFontFamily,
                    color: coords.nameColor,
                  }}
                  className="inline-block px-8 py-1 text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide text-slate-900 border-b-2 border-amber-500/80 pb-1"
                >
                  {recipientName || 'Participant Name'}
                </span>
              </div>

              <p className="max-w-2xl mx-auto font-montserrat text-xs sm:text-sm text-slate-700 leading-relaxed px-4">
                for distinguished participation in <strong className="font-bold text-slate-900">IGNITION-T3 – Eureka Pitch Perfect</strong>, demonstrating exemplary entrepreneurial acumen, pitching clarity, and creative innovation.
              </p>
            </div>

            {/* Signatures */}
            <div className="relative z-20 w-full px-4 sm:px-10 pb-2">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignatureGulnaz className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight uppercase">
                    PROF. GULNAZ THAKUR
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    E-CELL COORDINATOR
                  </div>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignaturePratima className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight">
                    Dr. Pratima Patil
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    H.O.D (IT)
                  </div>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignaturePatil className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight">
                    Dr. R. J. Patil
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    Principal
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* THEME 1: BUILT-IN 1:1 REFERENCE PDF DESIGN (Official Edition) */
          <div className="relative w-full h-full flex flex-col justify-between px-8 sm:px-12 md:px-16 py-6 sm:py-8 md:py-9 text-center bg-white overflow-hidden">
            {/* ==================== 1. SOPHISTICATED NAVY & GOLD BORDER & SIDE BACKGROUND DESIGN ==================== */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <svg viewBox="0 0 1000 707" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Rich Liquid Metallic Gold Gradient */}
                  <linearGradient id="goldGradCert" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2A3" />
                    <stop offset="25%" stopColor="#F59E0B" />
                    <stop offset="50%" stopColor="#D97706" />
                    <stop offset="75%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#92400E" />
                  </linearGradient>
                  <linearGradient id="goldGradCertLight" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  {/* Deep Royal Navy Gradient */}
                  <linearGradient id="navyGradCert" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0F2448" />
                    <stop offset="45%" stopColor="#0B1A34" />
                    <stop offset="100%" stopColor="#040A15" />
                  </linearGradient>
                  {/* Subtle Guilloche Pattern Grid */}
                  <pattern id="certGuillocheGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path
                      d="M 0 30 Q 15 10 30 30 T 60 30"
                      stroke="#D97706"
                      strokeWidth="0.5"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <path
                      d="M 0 30 Q 15 50 30 30 T 60 30"
                      stroke="#0F2448"
                      strokeWidth="0.5"
                      strokeOpacity="0.08"
                      fill="none"
                    />
                    <circle cx="30" cy="30" r="12" stroke="#F59E0B" strokeWidth="0.4" strokeOpacity="0.09" fill="none" />
                  </pattern>
                </defs>

                {/* ===== SUBTLE LUXURY BACKGROUND TEXTURE ALONG SIDE FLANKS ===== */}
                <rect x="0" y="0" width="160" height="707" fill="url(#certGuillocheGrid)" />
                <rect x="840" y="0" width="160" height="707" fill="url(#certGuillocheGrid)" />

                {/* ===== LEFT FLANK SIDE BACKGROUND FLOURISHES ===== */}
                {/* Outer Left Edge Deep Navy Spine Ribbon */}
                <path
                  d="M 0 0 L 22 0 L 22 707 L 0 707 Z"
                  fill="url(#navyGradCert)"
                />
                {/* Left Edge Thin Gold Pinstripe Track */}
                <line x1="22" y1="0" x2="22" y2="707" stroke="url(#goldGradCert)" strokeWidth="2.5" />
                <line x1="26" y1="30" x2="26" y2="677" stroke="url(#goldGradCertLight)" strokeWidth="0.8" strokeDasharray="6,4" />

                {/* Mid-Left Ornamental Accent Chevron Cluster */}
                <g transform="translate(14, 353)" fill="url(#goldGradCert)">
                  <polygon points="0,-24 8,-16 0,-8" />
                  <polygon points="0,-10 11,0 0,10" />
                  <polygon points="0,8 8,16 0,24" />
                </g>

                {/* ===== RIGHT FLANK SIDE BACKGROUND FLOURISHES ===== */}
                {/* Outer Right Edge Deep Navy Spine Ribbon */}
                <path
                  d="M 978 0 L 1000 0 L 1000 707 L 978 707 Z"
                  fill="url(#navyGradCert)"
                />
                {/* Right Edge Thin Gold Pinstripe Track */}
                <line x1="978" y1="0" x2="978" y2="707" stroke="url(#goldGradCert)" strokeWidth="2.5" />
                <line x1="974" y1="30" x2="974" y2="677" stroke="url(#goldGradCertLight)" strokeWidth="0.8" strokeDasharray="6,4" />

                {/* Mid-Right Ornamental Accent Chevron Cluster */}
                <g transform="translate(986, 353)" fill="url(#goldGradCert)">
                  <polygon points="0,-24 -8,-16 0,-8" />
                  <polygon points="0,-10 -11,0 0,10" />
                  <polygon points="0,8 -8,16 0,24" />
                </g>

                {/* ===== TOP-LEFT FLUID SWIRLING NAVY & GOLD CORNER WAVES ===== */}
                <path
                  d="M 0 0 L 110 0 C 78 6, 36 28, 24 64 C 14 96, 8 124, 0 148 Z"
                  fill="url(#navyGradCert)"
                />
                <path
                  d="M 0 0 L 128 0 C 92 10, 48 38, 32 78 C 22 106, 12 134, 0 160 L 0 148 C 8 124, 14 96, 24 64 C 36 28, 78 6, 110 0 Z"
                  fill="url(#goldGradCert)"
                />
                <path
                  d="M 0 0 L 144 0 C 104 12, 58 44, 40 88 C 28 116, 16 144, 0 172 L 0 160 C 12 134, 22 106, 32 78 C 48 38, 92 10, 128 0 Z"
                  fill="url(#navyGradCert)"
                />
                <path
                  d="M 0 0 L 158 0 C 116 15, 68 52, 48 98 C 34 128, 22 156, 0 184 L 0 172 C 16 144, 28 116, 40 88 C 58 44, 104 12, 144 0 Z"
                  fill="url(#goldGradCert)"
                />
                <path
                  d="M 0 0 L 170 0 C 126 18, 76 58, 54 108 C 40 138, 26 168, 0 196"
                  stroke="url(#goldGradCertLight)"
                  strokeWidth="1.8"
                />

                {/* ===== TOP-RIGHT ANGULAR GEOMETRIC NAVY & GOLD CORNER ===== */}
                <polygon
                  points="1000,0 918,0 1000,82"
                  fill="url(#navyGradCert)"
                />
                <polygon
                  points="1000,0 898,0 1000,102 1000,88 912,0"
                  fill="url(#goldGradCert)"
                />
                <polygon
                  points="1000,0 880,0 1000,120 1000,106 894,0"
                  fill="url(#navyGradCert)"
                />
                <polygon
                  points="1000,0 862,0 1000,138 1000,124 876,0"
                  fill="url(#goldGradCert)"
                />
                <polyline
                  points="982,14 948,14 982,48"
                  stroke="url(#goldGradCertLight)"
                  strokeWidth="1.6"
                />

                {/* ===== BOTTOM-LEFT ANGULAR & CURVED NAVY & GOLD CORNER ===== */}
                <polygon
                  points="0,707 0,625 82,707"
                  fill="url(#navyGradCert)"
                />
                <polygon
                  points="0,707 0,605 102,707 88,707 0,619"
                  fill="url(#goldGradCert)"
                />
                <polygon
                  points="0,707 0,587 120,707 106,707 0,601"
                  fill="url(#navyGradCert)"
                />
                <polygon
                  points="0,707 0,569 138,707 124,707 0,583"
                  fill="url(#goldGradCert)"
                />
                <polyline
                  points="18,693 52,693 18,659"
                  stroke="url(#goldGradCertLight)"
                  strokeWidth="1.6"
                />

                {/* ===== BOTTOM-RIGHT FLUID SWIRLING NAVY & GOLD CORNER WAVES ===== */}
                <path
                  d="M 1000 707 L 890 707 C 922 701, 964 679, 976 643 C 986 611, 992 583, 1000 559 Z"
                  fill="url(#navyGradCert)"
                />
                <path
                  d="M 1000 707 L 872 707 C 908 697, 952 669, 968 629 C 978 601, 988 573, 1000 547 L 1000 559 C 992 583, 986 611, 976 643 C 964 679, 922 701, 890 707 Z"
                  fill="url(#goldGradCert)"
                />
                <path
                  d="M 1000 707 L 856 707 C 896 695, 942 663, 960 619 C 972 591, 984 563, 1000 535 L 1000 547 C 988 573, 978 601, 968 629 C 952 669, 908 697, 872 707 Z"
                  fill="url(#navyGradCert)"
                />
                <path
                  d="M 1000 707 L 842 707 C 884 692, 932 655, 952 609 C 966 579, 978 551, 1000 523 L 1000 535 C 984 563, 972 591, 960 619 C 942 663, 896 695, 856 707 Z"
                  fill="url(#goldGradCert)"
                />
                <path
                  d="M 1000 707 L 830 707 C 874 689, 924 649, 946 599 C 960 569, 974 539, 1000 511"
                  stroke="url(#goldGradCertLight)"
                  strokeWidth="1.8"
                />

                {/* ===== INNER DOUBLE RECTANGULAR METALLIC GOLD FRAME ===== */}
                <rect
                  x="30"
                  y="20"
                  width="940"
                  height="667"
                  stroke="url(#goldGradCert)"
                  strokeWidth="2.2"
                  fill="none"
                />
                <rect
                  x="36"
                  y="26"
                  width="928"
                  height="655"
                  stroke="url(#goldGradCertLight)"
                  strokeWidth="0.9"
                  fill="none"
                />

                {/* ===== FOUR HERALDIC CORNER KNOT ACCENTS ===== */}
                {/* Top-Left Corner Motif */}
                <g transform="translate(36, 26)" stroke="url(#goldGradCert)" strokeWidth="1.5" fill="none">
                  <path d="M 0 16 L 16 16 L 16 0" />
                  <circle cx="16" cy="16" r="2.5" fill="#D97706" />
                </g>
                {/* Top-Right Corner Motif */}
                <g transform="translate(964, 26)" stroke="url(#goldGradCert)" strokeWidth="1.5" fill="none">
                  <path d="M 0 16 L -16 16 L -16 0" />
                  <circle cx="-16" cy="16" r="2.5" fill="#D97706" />
                </g>
                {/* Bottom-Left Corner Motif */}
                <g transform="translate(36, 681)" stroke="url(#goldGradCert)" strokeWidth="1.5" fill="none">
                  <path d="M 0 -16 L 16 -16 L 16 0" />
                  <circle cx="16" cy="-16" r="2.5" fill="#D97706" />
                </g>
                {/* Bottom-Right Corner Motif */}
                <g transform="translate(964, 681)" stroke="url(#goldGradCert)" strokeWidth="1.5" fill="none">
                  <path d="M 0 -16 L -16 -16 L -16 0" />
                  <circle cx="-16" cy="-16" r="2.5" fill="#D97706" />
                </g>
              </svg>
            </div>

            {/* ==================== 2. HEADER ROW: KJEI LOGO, GRADUATION CAP & BOOK, E-CELL LOGO ==================== */}
            <div className="relative z-20 flex items-center justify-between px-6 sm:px-10 pt-2 sm:pt-3">
              {/* Left: KJEI Crest Logo */}
              <div className="flex items-center justify-start w-24 sm:w-28">
                <KjeiLogo className="w-18 sm:w-22 h-auto max-h-18 sm:max-h-20" />
              </div>

              {/* Center: Graduation Cap & Golden Open Book */}
              <div className="flex flex-col items-center justify-center">
                <GraduationCapIcon className="w-18 sm:w-22 md:w-24 h-auto" />
              </div>

              {/* Right: Official E-Cell TAE Logo */}
              <div className="flex items-center justify-end w-24 sm:w-28">
                <ECellTaeLogo className="w-18 sm:w-22 h-auto max-h-16 sm:max-h-18" />
              </div>
            </div>

            {/* ==================== 3. CERTIFICATE HEADINGS & RECIPIENT ==================== */}
            <div className="relative z-20 my-auto py-1 sm:py-2 flex flex-col items-center justify-center text-center">
              {/* Main Heading: CERTIFICATE */}
              <h1 className="font-montserrat text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[0.14em] text-[#0F172A] uppercase">
                CERTIFICATE
              </h1>

              {/* Subheading: OF PARTICIPATION */}
              <div className="mt-0.5 sm:mt-1">
                <span className="font-montserrat text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.3em] text-[#1E293B] uppercase">
                  OF PARTICIPATION
                </span>
              </div>

              {/* Lead-in Line */}
              <div className="mt-2 sm:mt-2.5 font-serif italic text-xs sm:text-sm md:text-base text-[#334155] font-medium">
                This certificate is presented to:
              </div>

              {/* Recipient Name Display */}
              <div className="my-1.5 sm:my-2 min-h-[34px] flex items-center justify-center">
                <span
                  style={{
                    fontFamily: coords.nameFontFamily || 'Cinzel, serif',
                    color: coords.nameColor || '#0F172A',
                  }}
                  className="inline-block px-4 py-0.5 text-2xl sm:text-3xl md:text-[32px] font-extrabold tracking-wide text-slate-900"
                >
                  {recipientName || 'Participant Name'}
                </span>
              </div>

              {/* Participation Citation Paragraph (Exact ditto from PDF) */}
              <p className="max-w-xl sm:max-w-2xl mx-auto font-serif text-[11px] sm:text-xs md:text-[13.5px] text-[#1E293B] leading-relaxed px-4 font-normal">
                for participating in <strong className="font-bold text-[#0F172A]">IGNITION-T3 – Eureka Pitch Perfect</strong> and for presenting an innovative idea with creativity, confidence, and enthusiasm.
              </p>
            </div>

            {/* ==================== 4. THREE SIGNATURE COLUMNS (Exact from PDF) ==================== */}
            <div className="relative z-20 w-full pb-1 sm:pb-2">
              <div className="grid grid-cols-3 gap-2 sm:gap-6 items-end px-3 sm:px-8">
                {/* Column 1: PROF. GULNAZ THAKUR */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-9 sm:h-11 flex items-center justify-center mb-1">
                    <SignatureGulnaz className="w-22 sm:w-28 h-auto" />
                  </div>
                  <div className="w-full max-w-[130px] sm:max-w-[150px] h-[1.5px] bg-[#1E293B] mb-1" />
                  <div className="font-montserrat text-[9px] sm:text-[11px] font-bold text-[#1E293B] tracking-tight uppercase">
                    PROF.GULNAZ THAKUR
                  </div>
                  <div className="font-montserrat text-[7.5px] sm:text-[9px] text-[#334155] font-bold tracking-tight uppercase">
                    E-CELL COORDINATOR
                  </div>
                  <div className="font-montserrat text-[7px] sm:text-[8.5px] text-[#475569] font-semibold tracking-tight uppercase">
                    FACULTY ADVISOR
                  </div>
                </div>

                {/* Column 2: Dr. Pratima Patil */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-9 sm:h-11 flex items-center justify-center mb-1">
                    <SignaturePratima className="w-22 sm:w-28 h-auto" />
                  </div>
                  <div className="w-full max-w-[130px] sm:max-w-[150px] h-[1.5px] bg-[#1E293B] mb-1" />
                  <div className="font-montserrat text-[9px] sm:text-[11px] font-bold text-[#1E293B] tracking-tight">
                    Dr.Pratima patil
                  </div>
                  <div className="font-montserrat text-[7.5px] sm:text-[9px] text-[#334155] font-bold tracking-tight">
                    H.O.D( IT)
                  </div>
                  <div className="font-montserrat text-[7px] sm:text-[8.5px] text-[#475569] font-semibold tracking-tight uppercase">
                    E-CELL MENTOR
                  </div>
                </div>

                {/* Column 3: Dr. R.J Patil */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-9 sm:h-11 flex items-center justify-center mb-1">
                    <SignaturePatil className="w-22 sm:w-28 h-auto" />
                  </div>
                  <div className="w-full max-w-[130px] sm:max-w-[150px] h-[1.5px] bg-[#1E293B] mb-1" />
                  <div className="font-montserrat text-[9px] sm:text-[11px] font-bold text-[#1E293B] tracking-tight">
                    Dr.R.J Patil
                  </div>
                  <div className="font-montserrat text-[7.5px] sm:text-[9px] text-[#334155] font-bold tracking-tight">
                    Principle
                  </div>
                  <div className="font-montserrat text-[7px] sm:text-[8.5px] text-[#475569] font-semibold tracking-tight uppercase">
                    E-CELL MENTOR
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

CertificateParticipationView.displayName = 'CertificateParticipationView';
