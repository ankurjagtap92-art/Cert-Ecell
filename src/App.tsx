import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { VerificationFlow } from './components/VerificationFlow';
import { CertificateView } from './components/CertificateView';
import { AdminPortal } from './components/AdminPortal';
import { AdminLogin } from './components/AdminLogin';
import { CertificateType } from './types';
import { Award, Sparkles, ShieldCheck } from 'lucide-react';
import { KjeiLogoImg, ECellTaeCircleLogo } from './components/OfficialLogos';
import { isUserAdminAuthenticated, logoutAdmin } from './utils/adminAuth';

export default function App() {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(isUserAdminAuthenticated());
  const [userSession, setUserSession] = useState<{
    email: string;
    recipientName: string;
    eligibleTypes: CertificateType[];
    activeType: CertificateType;
  } | null>(null);

  useEffect(() => {
    setIsAdminAuthenticated(isUserAdminAuthenticated());
  }, [isAdminView]);

  const handleVerificationSuccess = (session: {
    email: string;
    recipientName: string;
    eligibleTypes: CertificateType[];
    activeType: CertificateType;
  }) => {
    setUserSession(session);
    setIsAdminView(false);
  };

  const handleAdminSelectEmailToTest = (email: string) => {
    setIsAdminView(false);
    setUserSession(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    setIsAdminAuthenticated(false);
    setIsAdminView(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Navigation Header */}
      <Navbar
        isAdminOpen={isAdminView}
        isAdminAuthenticated={isAdminAuthenticated}
        onToggleAdmin={() => setIsAdminView(!isAdminView)}
        onHomeClick={() => {
          setIsAdminView(false);
          setUserSession(null);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {isAdminView ? (
          isAdminAuthenticated ? (
            <AdminPortal
              onClose={() => setIsAdminView(false)}
              onLogout={handleAdminLogout}
              onSelectEmailToTest={handleAdminSelectEmailToTest}
            />
          ) : (
            <AdminLogin
              onLoginSuccess={() => {
                setIsAdminAuthenticated(true);
                setIsAdminView(true);
              }}
              onCancel={() => setIsAdminView(false)}
            />
          )
        ) : userSession ? (
          <CertificateView
            session={userSession}
            onEditName={() => {
              setUserSession(null);
            }}
            onReset={() => setUserSession(null)}
          />
        ) : (
          <div className="space-y-12">
            {/* Header Hero Section */}
            <div className="text-center max-w-3xl mx-auto pt-4 pb-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>IGNITION-T3 Official Credentials</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-black text-slate-900 tracking-tight leading-tight">
                Certificate Distribution Portal
              </h1>

              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Welcome to the official verified certificate issuing system by <strong className="text-slate-800">E-Cell TAE</strong> (Trinity Academy of Engineering, KJ's Educational Institutes). Enter your whitelisted email to generate and download your personalized credentials.
              </p>
            </div>

            {/* Verification Flow Box */}
            <VerificationFlow
              onSuccess={handleVerificationSuccess}
              onOpenAdmin={() => setIsAdminView(true)}
            />

            {/* Two Certificates Showcase Cards */}
            <div className="pt-6 border-t border-slate-200/80">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Available Certificate Categories</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Whitelisted members can claim either or both certificates based on their event contributions
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Card 1: Participation */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-md hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                        Category 1
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      Certificate of Participation
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 mt-0.5">
                      Eureka Pitch Perfect • IGNITION-T3
                    </div>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      Awarded to delegates and contestants for presenting innovative entrepreneurial ideas with creativity, confidence, and enthusiasm during the pitch track.
                    </p>

                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1">
                      <div className="font-semibold text-slate-800">Key Signatories:</div>
                      <div>• Prof. Gulnaz Thakur (E-Cell Coordinator & Faculty Advisor)</div>
                      <div>• Dr. Pratima Patil (IT HOD & E-Cell Mentor)</div>
                      <div>• Dr. R.J Patil (Principal & E-Cell Mentor)</div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" /> Navy & Gold Frame
                    </span>
                    <span className="font-semibold text-blue-700">Separate Whitelist System</span>
                  </div>
                </div>

                {/* Card 2: Volunteer Appreciation */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-md hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                        Category 2
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                      Certificate of Appreciation (Volunteers)
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 mt-0.5">
                      Organizing Committee & Student Leads
                    </div>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      Presented to members who volunteered actively in TAE E-Cell and contributed to organizing IGNITION-T3 entrepreneurship and innovation-focused events.
                    </p>

                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1">
                      <div className="font-semibold text-slate-800">Key Signatories:</div>
                      <div>• Prof. Gulnaz Thakur (E-Cell Coordinator & Faculty Advisor)</div>
                      <div>• Dr. Pratima Patil (IT HOD & E-Cell Mentor)</div>
                      <div>• Dr. R.J Patil (Principal & E-Cell Mentor)</div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-4 h-4 text-amber-600" /> Art Deco Gold Parchment
                    </span>
                    <span className="font-semibold text-amber-800">Separate Whitelist System</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8 px-4 sm:px-6 lg:px-8 mt-12 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3.5">
            <KjeiLogoImg className="w-10 h-12" />
            <ECellTaeCircleLogo className="w-10 h-10" />
            <div>
              <div className="font-bold text-slate-800">
                E-Cell TAE • Trinity Academy of Engineering
              </div>
              <div>KJ's Educational Institutes (KJEI), Pune</div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <div>IGNITION-T3 Certificate Verification & Issuance Portal</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Official Whitelist Authentication System
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
