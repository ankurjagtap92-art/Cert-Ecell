import React from 'react';
import {
  KjeiLogo,
  ECellTaeLogo,
  SignatureGulnaz,
  SignaturePratima,
  SignaturePatil,
} from './CertificateLogos';
import { getCustomAssets } from '../utils/customTemplate';

interface CertificateVolunteerProps {
  recipientName: string;
  certificateNumber: string;
  email: string;
  id?: string;
}

export const CertificateVolunteerView = React.forwardRef<HTMLDivElement, CertificateVolunteerProps>(
  ({ recipientName, certificateNumber, email, id = 'certificate-volunteer-node' }, ref) => {
    const customBg = getCustomAssets().volunteerBgImage;

    return (
      <div
        id={id}
        ref={ref}
        className="relative w-full max-w-[1000px] aspect-[1.414/1] bg-[#FDFBF7] text-slate-900 overflow-hidden shadow-2xl mx-auto select-none print-certificate-container flex flex-col justify-between"
        style={{
          boxSizing: 'border-box',
          ...(customBg
            ? {
                backgroundImage: `url(${customBg})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
              }
            : {}),
        }}
      >
        {/* Gold Art Deco Border & Guilloche SVG Overlay (shown if no custom background image) */}
        {!customBg && (
          <div className="absolute inset-0 pointer-events-none z-10">
            <svg viewBox="0 0 1000 707" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Guilloche decorative fine wave lines in background */}
              <g opacity="0.18" stroke="#B45309" strokeWidth="0.8">
                <path d="M 0 500 C 300 450 700 650 1000 500" />
                <path d="M 0 515 C 300 465 700 665 1000 515" />
                <path d="M 0 530 C 300 480 700 680 1000 530" />
                <path d="M 0 545 C 300 495 700 695 1000 545" />
                <path d="M 0 560 C 300 510 700 710 1000 560" />
                <path d="M 0 575 C 300 525 700 725 1000 575" />
                <path d="M 0 590 C 300 540 700 740 1000 590" />
                <path d="M 0 605 C 300 555 700 755 1000 605" />
                <path d="M 0 620 C 300 570 700 770 1000 620" />
                <path d="M 0 635 C 300 585 700 785 1000 635" />
                
                <path d="M 0 200 C 400 350 600 50 1000 200" />
                <path d="M 0 215 C 400 365 600 65 1000 215" />
                <path d="M 0 230 C 400 380 600 80 1000 230" />
              </g>

              {/* Outer Gold Border */}
              <rect x="24" y="24" width="952" height="659" stroke="#C29B38" strokeWidth="3" />
              <rect x="28" y="28" width="944" height="651" stroke="#E6CA65" strokeWidth="1" />

              {/* Stepped Art Deco Top-Left Corner */}
              <g stroke="#B45309" strokeWidth="2.5" fill="none">
                <path d="M 24 90 L 50 90 L 50 50 L 90 50 L 90 24" />
                <path d="M 40 130 L 40 40 L 130 40" stroke="#C29B38" strokeWidth="2" />
                <rect x="46" y="46" width="8" height="8" fill="#B45309" />
                <circle cx="50" cy="50" r="3" fill="#D97706" />
              </g>

              {/* Stepped Art Deco Top-Right Corner */}
              <g stroke="#B45309" strokeWidth="2.5" fill="none">
                <path d="M 976 90 L 950 90 L 950 50 L 910 50 L 910 24" />
                <path d="M 960 130 L 960 40 L 870 40" stroke="#C29B38" strokeWidth="2" />
                <rect x="946" y="46" width="8" height="8" fill="#B45309" />
                <circle cx="950" cy="50" r="3" fill="#D97706" />
              </g>

              {/* Stepped Art Deco Bottom-Left Corner */}
              <g stroke="#B45309" strokeWidth="2.5" fill="none">
                <path d="M 24 617 L 50 617 L 50 657 L 90 657 L 90 683" />
                <path d="M 40 577 L 40 667 L 130 667" stroke="#C29B38" strokeWidth="2" />
                <rect x="46" y="653" width="8" height="8" fill="#B45309" />
                <circle cx="50" cy="657" r="3" fill="#D97706" />
              </g>

              {/* Stepped Art Deco Bottom-Right Corner */}
              <g stroke="#B45309" strokeWidth="2.5" fill="none">
                <path d="M 976 617 L 950 617 L 950 657 L 910 657 L 910 683" />
                <path d="M 960 577 L 960 667 L 870 667" stroke="#C29B38" strokeWidth="2" />
                <rect x="946" y="653" width="8" height="8" fill="#B45309" />
                <circle cx="950" cy="657" r="3" fill="#D97706" />
              </g>

              {/* Subtle Gold Frame Lines */}
              <line x1="140" y1="40" x2="860" y2="40" stroke="#C29B38" strokeWidth="1" strokeDasharray="6,4" />
              <line x1="140" y1="667" x2="860" y2="667" stroke="#C29B38" strokeWidth="1" strokeDasharray="6,4" />
            </svg>
          </div>
        )}

        {/* Certificate Main Content */}
        <div className="relative z-20 w-full h-full flex flex-col justify-between p-8 sm:p-10 md:p-12 text-center">
          {/* Header Row: Left KJEI Logo, Right E-Cell TAE Logo */}
          <div className="flex items-center justify-between px-3 sm:px-8">
            <div className="flex items-center justify-start w-28 sm:w-36">
              <KjeiLogo className="w-24 sm:w-28 h-auto" />
            </div>

            <div className="flex-1 px-4">
              {/* Optional top spacer or decorative emblem */}
            </div>

            <div className="flex items-center justify-end w-28 sm:w-36">
              <ECellTaeLogo className="w-20 sm:w-24 h-auto max-h-18" />
            </div>
          </div>

          {/* Certificate Headings */}
          <div className="my-auto py-2 sm:py-3">
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-widest text-slate-800 uppercase">
              CERTIFICATE
            </h1>
            <div className="mt-1 font-playfair text-base sm:text-lg md:text-xl font-semibold tracking-widest text-slate-700 uppercase">
              OF APPRECIATION
            </div>

            <div className="mt-4 sm:mt-5 font-montserrat text-xs sm:text-sm font-semibold tracking-[0.2em] text-slate-700 uppercase">
              THIS CERTIFICATE IS PROUDLY PRESENTED TO
            </div>

            {/* Recipient Name Area */}
            <div className="my-2 sm:my-3">
              <span className="inline-block border-b-2 border-amber-700/60 px-8 py-1 font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-wide">
                {recipientName || 'Volunteer Name'}
              </span>
            </div>

            {/* Event Description */}
            <p className="max-w-2xl mx-auto font-montserrat text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed px-4">
              Volunteered actively in TAE E- cell and contribute To IGNITION T3 organizing enterpreneurship and innovation - focused events
            </p>
          </div>

          {/* Signatures & Footer Area */}
          <div className="w-full mt-2">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end px-3 sm:px-8">
              {/* Signature 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="h-12 sm:h-14 flex items-center justify-center">
                  <SignatureGulnaz className="w-28 sm:w-36 h-auto" />
                </div>
                <div className="w-4/5 h-[1.5px] bg-slate-800/70 mb-1" />
                <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight uppercase">
                  PROF.GULNAZ THAKUR
                </div>
                <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                  E- CELL COORDINATOR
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
                <div className="w-4/5 h-[1.5px] bg-slate-800/70 mb-1" />
                <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight uppercase">
                  DR.PRATIMA PATIL
                </div>
                <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                  IT HOD
                </div>
                <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-600 font-medium tracking-tight">
                  E- CELL MENTOR
                </div>
              </div>

              {/* Signature 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="h-12 sm:h-14 flex items-center justify-center">
                  <SignaturePatil className="w-28 sm:w-36 h-auto" />
                </div>
                <div className="w-4/5 h-[1.5px] bg-slate-800/70 mb-1" />
                <div className="font-montserrat text-[10px] sm:text-xs font-bold text-slate-900 tracking-tight uppercase">
                  DR. R. J. PATIL
                </div>
                <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-700 font-semibold tracking-tight">
                  PRINCIPAL
                </div>
                <div className="font-montserrat text-[8px] sm:text-[9.5px] text-slate-600 font-medium tracking-tight">
                  E- CELL MENTOR
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CertificateVolunteerView.displayName = 'CertificateVolunteerView';
