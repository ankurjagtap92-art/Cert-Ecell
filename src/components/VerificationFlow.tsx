import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  UserCheck,
  Mail,
  RefreshCw,
  ArrowLeft,
  Users,
} from 'lucide-react';
import {
  getParticipationWhitelist,
  getVolunteerWhitelist,
  normalizeEmail,
} from '../utils/storage';
import { CertificateType, WhitelistEntry } from '../types';
import { KjeiLogoImg, ECellTaeCircleLogo } from './OfficialLogos';
import confetti from 'canvas-confetti';

interface VerificationFlowProps {
  onSuccess: (session: {
    email: string;
    recipientName: string;
    eligibleTypes: CertificateType[];
    activeType: CertificateType;
  }) => void;
  onOpenAdmin: () => void;
}

export const VerificationFlow: React.FC<VerificationFlowProps> = ({ onSuccess, onOpenAdmin }) => {
  const [activePanel, setActivePanel] = useState<CertificateType>('participation');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [step, setStep] = useState<'email' | 'name'>('email');
  const [errorMsg, setErrorMsg] = useState('');
  const [suggestOtherPanel, setSuggestOtherPanel] = useState<CertificateType | null>(null);
  const [isDualEligible, setIsDualEligible] = useState(false);
  const [verifiedEntry, setVerifiedEntry] = useState<WhitelistEntry | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const resetStateForPanelChange = (newPanel: CertificateType) => {
    setActivePanel(newPanel);
    setStep('email');
    setErrorMsg('');
    setSuggestOtherPanel(null);
    setIsDualEligible(false);
    setVerifiedEntry(null);
  };

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuggestOtherPanel(null);
    setIsDualEligible(false);

    const clean = normalizeEmail(emailInput);
    if (!clean || !clean.includes('@') || !clean.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      const partList = getParticipationWhitelist();
      const volList = getVolunteerWhitelist();

      const partEntry = partList.find((item) => normalizeEmail(item.email) === clean);
      const volEntry = volList.find((item) => normalizeEmail(item.email) === clean);

      const targetEntry = activePanel === 'participation' ? partEntry : volEntry;
      const otherEntry = activePanel === 'participation' ? volEntry : partEntry;
      const otherType: CertificateType = activePanel === 'participation' ? 'volunteer' : 'participation';

      if (targetEntry) {
        // Whitelist verified for the active panel!
        setVerifiedEntry(targetEntry);
        setIsDualEligible(Boolean(otherEntry));

        // Pre-fill name if already set
        const defaultName = targetEntry.defaultName || targetEntry.claimedName || otherEntry?.defaultName || otherEntry?.claimedName || '';
        if (defaultName) {
          setNameInput(defaultName);
        }
        setStep('name');
      } else if (otherEntry) {
        // Not found in this panel, but found in the other panel!
        setSuggestOtherPanel(otherType);
        setErrorMsg(
          activePanel === 'participation'
            ? 'This email is not found in the Participation Whitelist, but is whitelisted for the Volunteer Certificate.'
            : 'This email is not found in the Volunteer Whitelist, but is whitelisted for the Participation Certificate.'
        );
      } else {
        // Not found in either whitelist
        setErrorMsg(
          `This email address (${clean}) is not whitelisted for the ${
            activePanel === 'participation' ? 'Participation' : 'Volunteer'
          } Certificate. Please contact your E-Cell TAE coordinator.`
        );
      }
    }, 380);
  };

  const handleProceedToCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setErrorMsg('Please enter your full name as you wish it to appear on the official certificate.');
      return;
    }

    const clean = normalizeEmail(emailInput);
    const partList = getParticipationWhitelist();
    const volList = getVolunteerWhitelist();
    const partEntry = partList.find((item) => normalizeEmail(item.email) === clean);
    const volEntry = volList.find((item) => normalizeEmail(item.email) === clean);

    const eligibleTypes: CertificateType[] = [];
    if (partEntry) eligibleTypes.push('participation');
    if (volEntry) eligibleTypes.push('volunteer');

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.6 },
        colors: activePanel === 'participation' ? ['#1E3A8A', '#F59E0B', '#3B82F6'] : ['#B45309', '#F59E0B', '#10B981'],
      });
    } catch {
      // safe fallback
    }

    onSuccess({
      email: clean,
      recipientName: nameInput.trim(),
      eligibleTypes,
      activeType: activePanel,
    });
  };

  const toTitleCase = (str: string) => {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Dual Panel Switcher Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 bg-slate-200/80 rounded-2xl border border-slate-300/80 shadow-inner">
        {/* Panel Button 1: Participation */}
        <button
          type="button"
          onClick={() => resetStateForPanelChange('participation')}
          className={`px-5 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-3 cursor-pointer text-left ${
            activePanel === 'participation'
              ? 'bg-white text-slate-900 shadow-md shadow-slate-900/5 border border-slate-200'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
              activePanel === 'participation' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">Panel A</div>
            <div className="text-sm font-bold leading-tight">Participation Certificate</div>
          </div>
        </button>

        {/* Panel Button 2: Volunteer */}
        <button
          type="button"
          onClick={() => resetStateForPanelChange('volunteer')}
          className={`px-5 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-3 cursor-pointer text-left ${
            activePanel === 'volunteer'
              ? 'bg-white text-slate-900 shadow-md shadow-slate-900/5 border border-slate-200'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
              activePanel === 'volunteer' ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">Panel B</div>
            <div className="text-sm font-bold leading-tight">Volunteer Certificate</div>
          </div>
        </button>
      </div>

      {/* Main Verification Card */}
      <motion.div
        key={activePanel}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/60 p-6 sm:p-8"
      >
        {/* Step Indicator */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                step === 'email'
                  ? activePanel === 'participation'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-amber-600 text-white shadow-md shadow-amber-200'
                  : 'bg-emerald-500 text-white'
              }`}
            >
              {step === 'name' ? <CheckCircle2 className="w-5 h-5" /> : '1'}
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Step 1</div>
              <div className="text-sm font-bold text-slate-800">
                {activePanel === 'participation' ? 'Participation Whitelist' : 'Volunteer Whitelist'} Check
              </div>
            </div>
          </div>

          <div className="w-12 h-[2px] bg-slate-200" />

          <div className="flex items-center space-x-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                step === 'name'
                  ? activePanel === 'participation'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-amber-600 text-white shadow-md shadow-amber-200'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              2
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Step 2</div>
              <div className="text-sm font-bold text-slate-800">Name Confirmation & Download</div>
            </div>
          </div>
        </div>

        {step === 'email' ? (
          <div>
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <KjeiLogoImg className="w-11 h-13" />
                <div className="w-[1.5px] h-8 bg-slate-200" />
                <ECellTaeCircleLogo className="w-11 h-11" />
              </div>

              <div
                className={`inline-flex p-3 rounded-2xl mb-3 ${
                  activePanel === 'participation' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                }`}
              >
                {activePanel === 'participation' ? <Award className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                {activePanel === 'participation'
                  ? 'Participation Certificate Authentication'
                  : 'Volunteer Certificate Authentication'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-lg mx-auto">
                {activePanel === 'participation' ? (
                  <>
                    Enter your registered email to verify eligibility for the{' '}
                    <strong className="text-slate-800">Eureka Pitch Perfect</strong> participant credential.
                  </>
                ) : (
                  <>
                    Enter your registered email to verify eligibility for the{' '}
                    <strong className="text-slate-800">E-Cell TAE Organizing & Volunteer</strong> certificate of appreciation.
                  </>
                )}
              </p>
            </div>

            <form onSubmit={handleVerifyEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {activePanel === 'participation'
                    ? 'Registered Participant Email'
                    : 'Registered Volunteer / Member Email'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder={
                      activePanel === 'participation'
                        ? 'e.g. ankurjagtap92@gmail.com'
                        : 'e.g. volunteer.lead@kjei.edu.in'
                    }
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-50/80 focus:bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 rounded-xl text-slate-900 text-sm font-medium transition-all outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
                    <div>
                      <p className="font-bold text-rose-900">Authentication Failed</p>
                      <p className="mt-0.5 leading-relaxed">{errorMsg}</p>
                    </div>
                  </div>

                  {suggestOtherPanel && (
                    <div className="pt-2 border-t border-rose-200/80 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-rose-900">
                        Switch to {suggestOtherPanel === 'volunteer' ? 'Volunteer Panel' : 'Participation Panel'}?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const other = suggestOtherPanel;
                          resetStateForPanelChange(other);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Open {suggestOtherPanel === 'volunteer' ? 'Volunteer' : 'Participation'} Panel</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className={`w-full py-3.5 px-6 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                  activePanel === 'participation'
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 hover:shadow-blue-600/30'
                    : 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20 hover:shadow-amber-600/30'
                }`}
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying {activePanel === 'participation' ? 'Participant' : 'Volunteer'} Whitelist...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      Verify & Unlock {activePanel === 'participation' ? 'Participation' : 'Volunteer'} Certificate
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Information Footer */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  {activePanel === 'participation' ? 'Participation Whitelist Engine' : 'Volunteer Whitelist Engine'}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-amber-700 hover:text-amber-800 font-semibold underline cursor-pointer text-[11px]"
              >
                Admin Whitelist Portal
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Name Input & Confirmation */
          <div>
            <div className="text-center mb-6">
              <div className="inline-flex p-3 rounded-2xl bg-emerald-50 text-emerald-600 mb-3">
                <UserCheck className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                {activePanel === 'participation'
                  ? 'Participation Whitelist Confirmed!'
                  : 'Volunteer Whitelist Confirmed!'}
              </h2>
              <div className="inline-flex items-center gap-2 mt-1.5 px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{emailInput}</span>
              </div>

              {/* Dual Eligibility Callout */}
              {isDualEligible && (
                <div className="mt-3 p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-950 text-xs max-w-lg mx-auto flex items-center justify-between gap-3 text-left">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                    <span>
                      <strong>Dual Whitelist Detected:</strong> You are eligible for <strong>BOTH</strong> the Participation and Volunteer certificates!
                    </span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleProceedToCertificate} className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Full Name (As printed on Certificate)
                  </label>
                  <button
                    type="button"
                    onClick={() => setNameInput(toTitleCase(nameInput))}
                    className="text-xs text-amber-700 hover:text-amber-800 font-semibold cursor-pointer"
                  >
                    Format Title Case
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Ankur Jagtap"
                  className="w-full px-4 py-3 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 rounded-xl text-slate-900 text-base font-medium transition-all outline-none"
                />
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Please verify spelling and initials. This will be officially rendered on your{' '}
                  <strong className="text-slate-700">
                    {activePanel === 'participation' ? 'Certificate of Participation' : 'Certificate of Appreciation'}
                  </strong>
                  .
                </p>
              </div>

              {/* Preview Box */}
              {nameInput.trim() && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Generating Certificate For
                  </div>
                  <div className="font-playfair text-xl sm:text-2xl font-bold text-slate-900 tracking-wide">
                    {nameInput}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">
                    {activePanel === 'participation'
                      ? 'Eureka Pitch Perfect • IGNITION-T3'
                      : 'E-Cell TAE Organizing Committee • IGNITION-T3'}
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('email')}
                  className="px-4 py-3 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Change Email
                </button>
                <button
                  type="submit"
                  className={`flex-1 py-3 px-6 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activePanel === 'participation'
                      ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/25'
                      : 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/25'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>
                    Generate Official {activePanel === 'participation' ? 'Participation' : 'Volunteer'} Certificate
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};

