import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  Printer,
  FileImage,
  Sparkles,
  Award,
  ShieldCheck,
  Edit3,
  ArrowLeft,
  CheckCircle2,
  Share2,
  Copy,
  ExternalLink,
  QrCode,
  Sliders,
  Upload,
  RefreshCw,
} from 'lucide-react';
import { CertificateType } from '../types';
import { CertificateParticipationView } from './CertificateParticipationView';
import { CertificateVolunteerView } from './CertificateVolunteerView';
import { generateCertNumber, markCertificateClaimed } from '../utils/storage';
import {
  downloadCertificateAsPDF,
  downloadCertificateAsPNG,
  printCertificate,
} from '../utils/exportCertificate';
import { KjeiLogoImg, ECellTaeCircleLogo } from './OfficialLogos';
import {
  getCustomAssets,
  updateCustomAsset,
  getFieldCoordinates,
  updateFieldCoordinates,
  resetFieldCoordinates,
  DynamicFieldCoordinates,
} from '../utils/customTemplate';

interface CertificateViewProps {
  session: {
    email: string;
    recipientName: string;
    eligibleTypes: CertificateType[];
    activeType: CertificateType;
  };
  onEditName: () => void;
  onReset: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  session,
  onEditName,
  onReset,
}) => {
  const [activeType, setActiveType] = useState<CertificateType>(session.activeType);
  const [isExporting, setIsExporting] = useState<'pdf' | 'png' | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showCoordsModal, setShowCoordsModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [coords, setCoords] = useState<DynamicFieldCoordinates>(getFieldCoordinates());
  const [customAssets, setCustomAssets] = useState(getCustomAssets());

  const certContainerRef = useRef<HTMLDivElement>(null);

  const certNumber = generateCertNumber(activeType, session.email);

  // Mark as claimed when viewed
  useEffect(() => {
    markCertificateClaimed(session.email, activeType, session.recipientName, certNumber);
  }, [session.email, activeType, session.recipientName, certNumber]);

  const handleDownloadPDF = async () => {
    const elementId = activeType === 'participation' ? 'certificate-participation-node' : 'certificate-volunteer-node';
    const fileName = `E-Cell_TAE_${activeType === 'participation' ? 'Participation' : 'Volunteer'}_Certificate_${session.recipientName.replace(/\s+/g, '_')}`;

    setIsExporting('pdf');
    setDownloadSuccess(null);
    try {
      await downloadCertificateAsPDF(elementId, fileName);
      setDownloadSuccess('PDF generated and downloaded successfully!');
      setTimeout(() => setDownloadSuccess(null), 5000);
    } catch (err) {
      console.error('Error generating PDF', err);
      alert('Failed to generate PDF. You can also use the "Print" or "Download Image" button.');
    } finally {
      setIsExporting(null);
    }
  };

  const handleDownloadPNG = async () => {
    const elementId = activeType === 'participation' ? 'certificate-participation-node' : 'certificate-volunteer-node';
    const fileName = `E-Cell_TAE_${activeType === 'participation' ? 'Participation' : 'Volunteer'}_Certificate_${session.recipientName.replace(/\s+/g, '_')}`;

    setIsExporting('png');
    setDownloadSuccess(null);
    try {
      await downloadCertificateAsPNG(elementId, fileName);
      setDownloadSuccess('High-resolution PNG image downloaded successfully!');
      setTimeout(() => setDownloadSuccess(null), 5000);
    } catch (err) {
      console.error('Error generating image', err);
      alert('Failed to generate PNG image.');
    } finally {
      setIsExporting(null);
    }
  };

  const handleCopyVerification = () => {
    const verifyText = `Official Certificate from E-Cell TAE (KJEI)\nEvent: IGNITION-T3\nRecipient: ${session.recipientName}\nType: ${activeType === 'participation' ? 'Participation' : 'Volunteer Appreciation'}\nCertificate ID: ${certNumber}`;
    navigator.clipboard.writeText(verifyText);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleUploadBgFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      if (base64) {
        updateCustomAsset('participationBgImage', base64);
        setCustomAssets(getCustomAssets());
        setDownloadSuccess('Original Canva template image loaded as fixed background!');
        setTimeout(() => setDownloadSuccess(null), 4000);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Top Header & Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 no-print">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <button
                onClick={onReset}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                title="Verify another email"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Official Credential Issued
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-600 ml-8">
              <span className="font-semibold text-slate-800">{session.recipientName}</span>
              <span>•</span>
              <span className="text-slate-500">{session.email}</span>
              <span>•</span>
              <span className="font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {certNumber}
              </span>
            </div>
          </div>

          {/* Quick Certificate Switcher if user is eligible for both */}
          {session.eligibleTypes.length > 1 && (
            <div className="flex flex-col items-start md:items-end gap-1.5 w-full md:w-auto">
              <span className="text-[11px] font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-600" />
                Dual Whitelisted Member
              </span>
              <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200/80 w-full md:w-auto">
                <button
                  onClick={() => setActiveType('participation')}
                  className={`flex-1 md:flex-none px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeType === 'participation'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>Participation</span>
                </button>

                <button
                  onClick={() => setActiveType('volunteer')}
                  className={`flex-1 md:flex-none px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeType === 'volunteer'
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Volunteer Appreciation</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action Button Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              disabled={isExporting !== null}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-amber-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting === 'pdf' ? 'Generating PDF...' : 'Download PDF (A4)'}</span>
            </button>

            <button
              onClick={handleDownloadPNG}
              disabled={isExporting !== null}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <FileImage className="w-4 h-4 text-slate-300" />
              <span>{isExporting === 'png' ? 'Rendering Image...' : 'Download Image (PNG)'}</span>
            </button>

            <button
              onClick={printCertificate}
              className="px-3.5 py-2.5 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCoordsModal(!showCoordsModal)}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Fine-tune name coordinates on certificate"
            >
              <Sliders className="w-3.5 h-3.5 text-slate-600" />
              <span>Positioning</span>
            </button>

            <button
              onClick={onEditName}
              className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Name</span>
            </button>

            <button
              onClick={() => setShowVerifyModal(true)}
              className="px-3 py-2 text-xs font-semibold text-amber-800 hover:text-amber-900 bg-amber-50 hover:bg-amber-100/80 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer border border-amber-200/60"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Verify Seal</span>
            </button>
          </div>
        </div>

        {/* Quick Canva Template Loader & Status Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                customAssets.participationBgImage ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
            <span className="font-semibold text-slate-700">
              {customAssets.participationBgImage
                ? 'Original Canva Template (ParticipationCert.png) Loaded as Fixed Background'
                : '1:1 Pixel-Perfect Official Canva Design Active'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-lg font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>{customAssets.participationBgImage ? 'Replace Canva Template' : 'Load ParticipationCert.png'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUploadBgFile(file);
                }}
              />
            </label>

            {customAssets.participationBgImage && (
              <button
                type="button"
                onClick={() => {
                  updateCustomAsset('participationBgImage', undefined);
                  setCustomAssets(getCustomAssets());
                  setDownloadSuccess('Reset to default official high-resolution vector layout.');
                  setTimeout(() => setDownloadSuccess(null), 3000);
                }}
                className="text-[11px] text-slate-500 hover:text-rose-600 underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Coordinates Quick Tuning Drawer */}
        <AnimatePresence>
          {showCoordsModal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-slate-100 space-y-4 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-amber-600" />
                  <span>Participant Name Coordinate Tuning (Live Preview)</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetFieldCoordinates();
                    setCoords(getFieldCoordinates());
                    setDownloadSuccess('Coordinates reset to Canva defaults.');
                    setTimeout(() => setDownloadSuccess(null), 3000);
                  }}
                  className="text-[11px] text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset to Default Baseline</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                {/* Horizontal Position */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-700">
                    <span>nameX (Horizontal)</span>
                    <span className="font-mono text-amber-700">{coords.nameX}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.5"
                    value={coords.nameX}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      const updated = { ...coords, nameX: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameX: val });
                    }}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                {/* Vertical Position */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-700">
                    <span>nameY (Vertical)</span>
                    <span className="font-mono text-amber-700">{coords.nameY}%</span>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="75"
                    step="0.5"
                    value={coords.nameY}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      const updated = { ...coords, nameY: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameY: val });
                    }}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                {/* Font Size */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-700">
                    <span>nameFontSize</span>
                    <span className="font-mono text-amber-700">{coords.nameFontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="52"
                    step="1"
                    value={coords.nameFontSize}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      const updated = { ...coords, nameFontSize: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameFontSize: val });
                    }}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                {/* Font Family */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700">
                    nameFontFamily
                  </label>
                  <select
                    value={coords.nameFontFamily}
                    onChange={(e) => {
                      const val = e.target.value;
                      const updated = { ...coords, nameFontFamily: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameFontFamily: val });
                    }}
                    className="w-full p-1 bg-white border border-slate-200 rounded text-xs text-slate-800"
                  >
                    <option value="Playfair Display, Georgia, serif">Playfair Display</option>
                    <option value="Cinzel, Georgia, serif">Cinzel</option>
                    <option value="Montserrat, sans-serif">Montserrat</option>
                    <option value="Great Vibes, cursive">Great Vibes</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {downloadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{downloadSuccess}</span>
            </div>
            <span className="text-[10px] text-emerald-700 font-normal">Check your browser downloads folder</span>
          </motion.div>
        )}
      </div>

      {/* Certificate Canvas / Display Wrapper */}
      <div className="w-full overflow-x-auto pb-4 flex justify-center">
        <motion.div
          key={activeType}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="w-full flex justify-center"
        >
          {activeType === 'participation' ? (
            <CertificateParticipationView
              ref={certContainerRef}
              recipientName={session.recipientName}
              certificateNumber={certNumber}
              email={session.email}
            />
          ) : (
            <CertificateVolunteerView
              ref={certContainerRef}
              recipientName={session.recipientName}
              certificateNumber={certNumber}
              email={session.email}
            />
          )}
        </motion.div>
      </div>

      {/* Verification / Authenticity Details Modal */}
      <AnimatePresence>
        {showVerifyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Credential Verification</span>
                </div>
                <button
                  onClick={() => setShowVerifyModal(false)}
                  className="text-slate-400 hover:text-slate-700 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="py-4 space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase">Verification ID</div>
                  <div className="font-mono text-sm font-bold text-amber-800">{certNumber}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">Awarded To</div>
                    <div className="font-bold text-slate-800 text-xs mt-0.5 truncate">{session.recipientName}</div>
                    <div className="text-[10px] text-slate-500 truncate">{session.email}</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">Certificate Type</div>
                    <div className="font-bold text-slate-800 text-xs mt-0.5 capitalize">
                      {activeType === 'participation' ? 'Participation' : 'Volunteer Appreciation'}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3 h-3" /> Valid & Authorized
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="text-[10px] font-semibold text-slate-400 uppercase">Issuing Authority</div>
                  <div className="flex items-center gap-3">
                    <KjeiLogoImg className="w-8 h-10" />
                    <ECellTaeCircleLogo className="w-8 h-8" />
                    <div>
                      <div className="font-semibold text-slate-800">
                        E-Cell TAE • Trinity Academy of Engineering
                      </div>
                      <div className="text-[10px] text-slate-500">KJ's Educational Institutes (KJEI)</div>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-slate-200/60">
                    Event: IGNITION-T3 (Eureka Pitch Perfect & Entrepreneurship Summit)
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={handleCopyVerification}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedLink ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied to Clipboard!' : 'Copy Verification Summary'}</span>
                </button>

                <button
                  onClick={() => setShowVerifyModal(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
