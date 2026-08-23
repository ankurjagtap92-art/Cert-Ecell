import React from 'react';
import { ShieldCheck, Award, Sparkles, Lock } from 'lucide-react';
import { KjeiLogoImg, ECellTaeCircleLogo } from './OfficialLogos';

interface NavbarProps {
  isAdminOpen: boolean;
  isAdminAuthenticated: boolean;
  onToggleAdmin: () => void;
  onHomeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isAdminOpen,
  isAdminAuthenticated,
  onToggleAdmin,
  onHomeClick,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand & Event Details */}
          <div
            onClick={onHomeClick}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="flex items-center gap-2.5">
              <KjeiLogoImg className="w-12 h-14 transition-transform group-hover:scale-105" />
              <div className="w-[1.5px] h-9 bg-slate-200 hidden sm:block" />
              <ECellTaeCircleLogo className="w-11 h-11 hidden sm:flex transition-transform group-hover:scale-105" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-playfair text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  IGNITION-T3
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] uppercase tracking-wider hidden md:inline-block">
                  Official Portal
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                E-Cell TAE • Trinity Academy of Engineering (KJEI)
              </span>
            </div>
          </div>

          {/* Right Action: Admin Toggle & Badge */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-3 text-xs text-slate-600 mr-2">
              <div className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-blue-600" />
                <span>Participation</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Volunteer Recognition</span>
              </div>
            </div>

            <button
              onClick={onToggleAdmin}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isAdminOpen
                  ? 'bg-slate-900 text-white shadow-sm'
                  : isAdminAuthenticated
                  ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
              }`}
            >
              {isAdminAuthenticated ? (
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-slate-500" />
              )}
              <span>
                {isAdminOpen
                  ? 'User Portal'
                  : isAdminAuthenticated
                  ? 'Admin Whitelist'
                  : 'Admin Whitelist'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
