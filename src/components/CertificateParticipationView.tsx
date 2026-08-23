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
              <ECellTaeLogo className="w-28 sm:w-32 h-auto" />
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
          /* THEME 1: BUILT-IN 1:1 CANVA OFFICIAL DESIGN (Default High-Res Edition) */
          <div className="relative w-full h-full flex flex-col justify-between p-7 sm:p-9 md:p-11 text-center">
            {/* Navy & Gold Geometric Corner Borders */}
            <div className="absolute top-0 left-0 w-44 h-44 pointer-events-none z-10">
              <svg viewBox="0 0 160 160" className="w-full h-full">
                <polygon points="0,0 160,0 120,30 0,30" fill="#0B1930" />
                <polygon points="0,0 30,0 30,120 0,160" fill="#0B1930" />
                <polygon points="0,0 120,0 0,120" fill="#0E2443" />
                <polygon points="0,0 70,0 0,70" fill="#F59E0B" />
                <polygon points="120,0 145,0 0,145 0,120" fill="#D97706" />
                <line x1="28" y1="28" x2="135" y2="28" stroke="#FBBF24" strokeWidth="2.5" />
                <line x1="28" y1="28" x2="28" y2="135" stroke="#FBBF24" strokeWidth="2.5" />
                <polygon points="28,28 34,34 28,40 22,34" fill="#F59E0B" />
              </svg>
            </div>

            <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none z-10">
              <svg viewBox="0 0 160 160" className="w-full h-full">
                <polygon points="160,0 0,0 40,30 160,30" fill="#0B1930" />
                <polygon points="160,0 130,0 130,120 160,160" fill="#0B1930" />
                <polygon points="160,0 40,0 160,120" fill="#0E2443" />
                <polygon points="160,0 90,0 160,70" fill="#F59E0B" />
                <polygon points="40,0 15,0 160,145 160,120" fill="#D97706" />
                <line x1="132" y1="28" x2="25" y2="28" stroke="#FBBF24" strokeWidth="2.5" />
                <line x1="132" y1="28" x2="132" y2="135" stroke="#FBBF24" strokeWidth="2.5" />
                <polygon points="132,28 138,34 132,40 126,34" fill="#F59E0B" />
              </svg>
            </div>

            <div className="absolute bottom-0 left-0 w-44 h-44 pointer-events-none z-10">
              <svg viewBox="0 0 160 160" className="w-full h-full">
                <polygon points="0,160 160,160 120,130 0,130" fill="#0B1930" />
                <polygon points="0,160 30,160 30,40 0,0" fill="#0B1930" />
                <polygon points="0,160 120,160 0,40" fill="#0E2443" />
                <polygon points="0,160 70,160 0,90" fill="#F59E0B" />
                <polygon points="120,160 145,160 0,15 0,40" fill="#D97706" />
                <line x1="28" y1="132" x2="135" y2="132" stroke="#FBBF24" strokeWidth="2.5" />
                <line x1="28" y1="132" x2="28" y2="25" stroke="#FBBF24" strokeWidth="2.5" />
                <polygon points="28,132 34,126 28,120 22,126" fill="#F59E0B" />
              </svg>
            </div>

            <div className="absolute bottom-0 right-0 w-44 h-44 pointer-events-none z-10">
              <svg viewBox="0 0 160 160" className="w-full h-full">
                <polygon points="160,160 0,160 40,130 160,130" fill="#0B1930" />
                <polygon points="160,160 130,160 130,40 160,0" fill="#0B1930" />
                <polygon points="160,160 40,160 160,40" fill="#0E2443" />
                <polygon points="160,160 90,160 160,90" fill="#F59E0B" />
                <polygon points="40,160 15,160 160,15 160,40" fill="#D97706" />
                <line x1="132" y1="132" x2="25" y2="132" stroke="#FBBF24" strokeWidth="2.5" />
                <line x1="132" y1="132" x2="132" y2="25" stroke="#FBBF24" strokeWidth="2.5" />
                <polygon points="132,132 138,126 132,120 126,126" fill="#F59E0B" />
              </svg>
            </div>

            {/* Inner Gold Borders */}
            <div className="absolute inset-5 sm:inset-6 md:inset-7 border-2 border-amber-500/80 pointer-events-none z-10" />
            <div className="absolute inset-7 sm:inset-8 md:inset-9 border border-amber-400/40 pointer-events-none z-10" />

            {/* Subtle Guilloche Pattern */}
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `radial-gradient(#F59E0B 0.75px, transparent 0.75px), radial-gradient(#1E3A8A 0.5px, #FFFFFF 0.5px)`,
                backgroundSize: '24px 24px',
                backgroundPosition: '0 0, 12px 12px',
              }}
            />

            {/* Header row: Left Logo, Center Cap, Right Logo */}
            <div className="relative z-20 flex items-center justify-between px-2 sm:px-6">
              <div className="flex items-center justify-center w-28 sm:w-36">
                <KjeiLogo className="w-24 sm:w-28 h-auto" />
              </div>

              <div className="flex flex-col items-center justify-center">
                <GraduationCapIcon className="w-16 sm:w-20 h-auto" />
              </div>

              <div className="flex items-center justify-center w-28 sm:w-36">
                <ECellTaeLogo className="w-28 sm:w-32 h-auto" />
              </div>
            </div>

            {/* Certificate Main Headings */}
            <div className="relative z-20 my-auto py-1 sm:py-2">
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider text-[#143240] uppercase">
                CERTIFICATE
              </h1>
              <div className="mt-1 flex items-center justify-center gap-3">
                <div className="h-[1.5px] w-12 sm:w-20 bg-amber-400/80" />
                <span className="font-montserrat text-xs sm:text-sm md:text-base font-bold tracking-[0.35em] text-slate-800 uppercase">
                  OF PARTICIPATION
                </span>
                <div className="h-[1.5px] w-12 sm:w-20 bg-amber-400/80" />
              </div>

              <div className="mt-4 sm:mt-5 font-playfair italic text-sm sm:text-base text-slate-700">
                This certificate is presented to:
              </div>

              {/* Recipient Name Area */}
              <div className="my-2 sm:my-3">
                <span
                  style={{
                    fontFamily: coords.nameFontFamily,
                    color: coords.nameColor,
                  }}
                  className="inline-block px-8 py-1 text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide"
                >
                  {recipientName || 'Participant Name'}
                </span>
              </div>

              {/* Gold Diamond Center Accent */}
              <div className="flex items-center justify-center gap-2 my-1">
                <div className="w-2 h-2 rotate-45 bg-amber-500" />
              </div>

              {/* Event Description */}
              <p className="max-w-2xl mx-auto font-montserrat text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed px-4">
                for participating in <strong className="font-bold text-slate-900">IGNITION-T3 – Eureka Pitch Perfect</strong> and for presenting an innovative idea with creativity, confidence, and enthusiasm.
              </p>
            </div>

            {/* Signatures & Footer Area */}
            <div className="relative z-20 w-full mt-2">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end px-2 sm:px-6">
                {/* Signature 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignatureGulnaz className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight uppercase">
                    PROF.GULNAZ THAKUR
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    E-CELL COORDINATOR
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-600 font-medium tracking-tight">
                    FACULTY ADVISOR
                  </div>
                </div>

                {/* Signature 2 */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignaturePratima className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight">
                    Dr.Pratima patil
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    H.O.D( IT)
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-600 font-medium tracking-tight">
                    E-CELL MENTOR
                  </div>
                </div>

                {/* Signature 3 */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 sm:h-14 flex items-center justify-center">
                    <SignaturePatil className="w-28 sm:w-36 h-auto" />
                  </div>
                  <div className="w-4/5 h-[1.5px] bg-slate-900/70 mb-1" />
                  <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight">
                    Dr.R.J Patil
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                    Principle
                  </div>
                  <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-600 font-medium tracking-tight">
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
