import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Users,
  Award,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  Search,
  Download,
  Upload,
  Check,
  AlertCircle,
  Copy,
  RefreshCw,
  ArrowRight,
  FileSpreadsheet,
  Layers,
  ArrowLeft,
  CheckCircle2,
  LogOut,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  User,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { WhitelistEntry, CertificateType } from '../types';
import { KjeiLogoImg, ECellTaeCircleLogo } from './OfficialLogos';
import {
  getParticipationWhitelist,
  getVolunteerWhitelist,
  addParticipationEmails,
  addVolunteerEmails,
  removeParticipationEntry,
  removeVolunteerEntry,
  updateParticipationEntry,
  updateVolunteerEntry,
  clearAllWhitelists,
  normalizeEmail,
} from '../utils/storage';
import {
  getAdminCredentials,
  changeAdminCredentials,
  logoutAdmin,
} from '../utils/adminAuth';
import {
  getCustomAssets,
  saveCustomAssets,
  updateCustomAsset,
  CustomTemplateAssets,
  getFieldCoordinates,
  updateFieldCoordinates,
  resetFieldCoordinates,
  DynamicFieldCoordinates,
} from '../utils/customTemplate';

interface AdminPortalProps {
  onClose: () => void;
  onLogout: () => void;
  onSelectEmailToTest: (email: string) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  onClose,
  onLogout,
  onSelectEmailToTest,
}) => {
  const [activeTab, setActiveTab] = useState<'participation' | 'volunteer' | 'security' | 'canva_assets'>('participation');
  const [customAssets, setCustomAssets] = useState<CustomTemplateAssets>(getCustomAssets());
  const [coords, setCoords] = useState<DynamicFieldCoordinates>(getFieldCoordinates());

  // Lists
  const [partList, setPartList] = useState<WhitelistEntry[]>([]);
  const [volList, setVolList] = useState<WhitelistEntry[]>([]);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');

  // Single Entry Form state (Participation)
  const [partSingleEmail, setPartSingleEmail] = useState('');
  const [partSingleName, setPartSingleName] = useState('');
  const [partSingleRole, setPartSingleRole] = useState('');

  // Single Entry Form state (Volunteer)
  const [volSingleEmail, setVolSingleEmail] = useState('');
  const [volSingleName, setVolSingleName] = useState('');
  const [volSingleRole, setVolSingleRole] = useState('');

  // Bulk Entry states
  const [partBulkText, setPartBulkText] = useState('');
  const [volBulkText, setVolBulkText] = useState('');

  // Feedback notifications
  const [alertInfo, setAlertInfo] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Security & Password Form
  const [currentAdminUser, setCurrentAdminUser] = useState('');
  const [currentPass, setCurrentPass] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmNewPass, setConfirmNewPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [securitySuccess, setSecuritySuccess] = useState('');
  const [securityError, setSecurityError] = useState('');

  // Clear data confirmation modal
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const refreshLists = () => {
    setPartList(getParticipationWhitelist());
    setVolList(getVolunteerWhitelist());
  };

  useEffect(() => {
    refreshLists();
    const creds = getAdminCredentials();
    setCurrentAdminUser(creds.username);
    setNewUsername(creds.username);
  }, []);

  const triggerAlert = (type: 'success' | 'error', message: string) => {
    setAlertInfo({ type, message });
    setTimeout(() => {
      setAlertInfo(null);
    }, 4000);
  };

  // --- Participation Whitelist Actions ---
  const handleAddSingleParticipation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partSingleEmail.trim()) return;

    const result = addParticipationEmails([
      {
        email: partSingleEmail.trim(),
        defaultName: partSingleName.trim(),
        departmentOrRole: partSingleRole.trim(),
      },
    ]);

    if (result.added > 0) {
      triggerAlert('success', `Whitelisted ${partSingleEmail} for Participation Certificate.`);
      setPartSingleEmail('');
      setPartSingleName('');
      setPartSingleRole('');
      refreshLists();
    } else {
      triggerAlert('error', `Email ${partSingleEmail} is already on the Participation whitelist.`);
    }
  };

  const handleAddBulkParticipation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partBulkText.trim()) return;

    // Parse emails from lines or commas
    const lines = partBulkText.split(/[\n,;]+/);
    const entriesToAdd = lines
      .map((line) => line.trim())
      .filter((line) => line.includes('@'))
      .map((email) => ({ email }));

    if (entriesToAdd.length === 0) {
      triggerAlert('error', 'No valid email addresses found in the bulk input.');
      return;
    }

    const result = addParticipationEmails(entriesToAdd);
    triggerAlert(
      'success',
      `Added ${result.added} new participation email(s). (${result.duplicates} duplicates ignored)`
    );
    setPartBulkText('');
    refreshLists();
  };

  // --- Volunteer Whitelist Actions ---
  const handleAddSingleVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volSingleEmail.trim()) return;

    const result = addVolunteerEmails([
      {
        email: volSingleEmail.trim(),
        defaultName: volSingleName.trim(),
        departmentOrRole: volSingleRole.trim(),
      },
    ]);

    if (result.added > 0) {
      triggerAlert('success', `Whitelisted ${volSingleEmail} for Volunteer Certificate of Appreciation.`);
      setVolSingleEmail('');
      setVolSingleName('');
      setVolSingleRole('');
      refreshLists();
    } else {
      triggerAlert('error', `Email ${volSingleEmail} is already on the Volunteer whitelist.`);
    }
  };

  const handleAddBulkVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volBulkText.trim()) return;

    const lines = volBulkText.split(/[\n,;]+/);
    const entriesToAdd = lines
      .map((line) => line.trim())
      .filter((line) => line.includes('@'))
      .map((email) => ({ email }));

    if (entriesToAdd.length === 0) {
      triggerAlert('error', 'No valid email addresses found in the bulk input.');
      return;
    }

    const result = addVolunteerEmails(entriesToAdd);
    triggerAlert(
      'success',
      `Added ${result.added} new volunteer email(s). (${result.duplicates} duplicates ignored)`
    );
    setVolBulkText('');
    refreshLists();
  };

  // Delete
  const handleDeleteParticipation = (id: string, email: string) => {
    if (confirm(`Remove ${email} from Participation Whitelist?`)) {
      removeParticipationEntry(id);
      refreshLists();
      triggerAlert('success', `Removed ${email} from Participation Whitelist.`);
    }
  };

  const handleDeleteVolunteer = (id: string, email: string) => {
    if (confirm(`Remove ${email} from Volunteer Whitelist?`)) {
      removeVolunteerEntry(id);
      refreshLists();
      triggerAlert('success', `Removed ${email} from Volunteer Whitelist.`);
    }
  };

  // Quick cross-whitelist action
  const handleCrossWhitelist = (email: string, targetType: CertificateType, defaultName?: string) => {
    if (targetType === 'participation') {
      const res = addParticipationEmails([{ email, defaultName }]);
      if (res.added > 0) {
        triggerAlert('success', `Also whitelisted ${email} for Participation!`);
        refreshLists();
      } else {
        triggerAlert('error', `${email} is already in Participation list.`);
      }
    } else {
      const res = addVolunteerEmails([{ email, defaultName }]);
      if (res.added > 0) {
        triggerAlert('success', `Also whitelisted ${email} for Volunteer!`);
        refreshLists();
      } else {
        triggerAlert('error', `${email} is already in Volunteer list.`);
      }
    }
  };

  // Export CSV
  const handleExportCSV = (type: CertificateType) => {
    const list = type === 'participation' ? partList : volList;
    const rows = [
      ['Email', 'Default Name', 'Department/Role', 'Claimed', 'Claimed Name', 'Certificate Number', 'Date Added'],
      ...list.map((item) => [
        item.email,
        item.defaultName || '',
        item.departmentOrRole || '',
        item.claimed ? 'Yes' : 'No',
        item.claimedName || '',
        item.certificateNumber || '',
        item.addedAt,
      ]),
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `E-Cell_TAE_${type}_Whitelist_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Clear all data
  const handleConfirmClearAll = () => {
    clearAllWhitelists();
    refreshLists();
    setShowClearConfirm(false);
    triggerAlert('success', 'All whitelist entries and cache have been wiped successfully.');
  };

  // Handle Credential change
  const handleChangeCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');
    setSecuritySuccess('');

    if (!currentPass) {
      setSecurityError('Please enter your current administrator password.');
      return;
    }

    if (newPass && newPass !== confirmNewPass) {
      setSecurityError('New password and confirmation do not match.');
      return;
    }

    if (newPass && newPass.length < 6) {
      setSecurityError('New password must be at least 6 characters long.');
      return;
    }

    const res = changeAdminCredentials(currentPass, newUsername, newPass || currentPass);
    if (res.success) {
      setSecuritySuccess('Admin credentials updated successfully!');
      setCurrentPass('');
      setNewPass('');
      setConfirmNewPass('');
      const updatedCreds = getAdminCredentials();
      setCurrentAdminUser(updatedCreds.username);
    } else {
      setSecurityError(res.error || 'Failed updating credentials.');
    }
  };

  const filteredPartList = partList.filter(
    (item) =>
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.defaultName && item.defaultName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.departmentOrRole && item.departmentOrRole.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredVolList = volList.filter(
    (item) =>
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.defaultName && item.defaultName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.departmentOrRole && item.departmentOrRole.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Return to User Portal"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 bg-slate-950/60 p-1.5 px-2.5 rounded-xl border border-slate-800 hidden sm:flex">
              <KjeiLogoImg className="w-9 h-11" />
              <div className="w-[1px] h-7 bg-slate-700" />
              <ECellTaeCircleLogo className="w-9 h-9" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Authenticated Administrator
                </span>
                <span className="text-xs text-slate-400">User: {currentAdminUser}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                Whitelist Management Systems
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-3 py-1.5 text-xs font-semibold text-rose-300 hover:text-rose-100 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/50 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Wipe Whitelists</span>
            </button>

            <button
              onClick={onLogout}
              className="px-3.5 py-1.5 text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-amber-400" />
              <span>Log Out</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer"
            >
              Exit to User Portal
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800/80">
          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Participation Whitelist</span>
              <Award className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">{partList.length}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {partList.filter((e) => e.claimed).length} claimed
            </div>
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Volunteer Whitelist</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">{volList.length}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {volList.filter((e) => e.claimed).length} claimed
            </div>
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Total Unique Members</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">
              {new Set([...partList.map((e) => normalizeEmail(e.email)), ...volList.map((e) => normalizeEmail(e.email))]).size}
            </div>
            <div className="text-[11px] text-emerald-400 mt-0.5">Verified Access Enabled</div>
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Dual-Eligible (Both)</span>
              <Layers className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mt-1">
              {partList.filter((p) => volList.some((v) => normalizeEmail(v.email) === normalizeEmail(p.email))).length}
            </div>
            <div className="text-[11px] text-purple-300 mt-0.5">Both Certs Unlocked</div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <AnimatePresence>
        {alertInfo && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-xl border text-sm font-semibold flex items-center justify-between shadow-md ${
              alertInfo.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {alertInfo.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-600" />
              )}
              <span>{alertInfo.message}</span>
            </div>
            <button onClick={() => setAlertInfo(null)} className="text-xs opacity-60 hover:opacity-100 font-bold cursor-pointer">
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Tabs for Two Whitelist Systems and Security */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('participation')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'participation'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>1. Participation Whitelist ({partList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('volunteer')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'volunteer'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>2. Volunteer Whitelist ({volList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'security'
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/20'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>3. Admin Password</span>
          </button>

          <button
            onClick={() => setActiveTab('canva_assets')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'canva_assets'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>4. Canva & Asset Manager</span>
          </button>
        </div>

        {/* Search */}
        {activeTab !== 'security' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search email, name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-amber-500"
            />
          </div>
        )}
      </div>

      {/* TAB 1: PARTICIPATION WHITELIST SYSTEM */}
      {activeTab === 'participation' && (
        <div className="space-y-6">
          {/* Manual Entry Sections Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Single Manual Entry Form */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-50 text-blue-700">
                    <Plus className="w-4 h-4" />
                  </div>
                  <h2 className="font-bold text-slate-900 text-sm">
                    Manual Single Email Whitelist
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  Participation
                </span>
              </div>

              <form onSubmit={handleAddSingleParticipation} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Participant Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={partSingleEmail}
                    onChange={(e) => setPartSingleEmail(e.target.value)}
                    placeholder="e.g. student@kjei.edu.in"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-xs outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Default Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={partSingleName}
                    onChange={(e) => setPartSingleName(e.target.value)}
                    placeholder="e.g. Ankur Jagtap"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Department / Track (Optional)
                  </label>
                  <input
                    type="text"
                    value={partSingleRole}
                    onChange={(e) => setPartSingleRole(e.target.value)}
                    placeholder="e.g. Computer Engineering (Pitch Lead)"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-xs outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Whitelist Participant</span>
                </button>
              </form>
            </div>

            {/* Bulk Batch Entry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <h2 className="font-bold text-slate-900 text-sm">
                    Bulk Batch Whitelist (Paste Multiple Emails)
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Fast Batch
                </span>
              </div>

              <form onSubmit={handleAddBulkParticipation} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Paste participant emails (separated by commas or new lines):
                  </label>
                  <textarea
                    rows={4}
                    value={partBulkText}
                    onChange={(e) => setPartBulkText(e.target.value)}
                    placeholder="participant1@gmail.com&#10;participant2@kjei.edu.in&#10;team.alpha@gmail.com, team.beta@gmail.com"
                    className="w-full p-3 bg-slate-50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-xs font-mono outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    Duplicate emails will be skipped automatically.
                  </span>
                  <button
                    type="submit"
                    className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Batch Whitelist Participants</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Participation Whitelist Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Participation Whitelisted List ({filteredPartList.length} records)
                </h3>
              </div>

              {filteredPartList.length > 0 && (
                <button
                  onClick={() => handleExportCSV('participation')}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase font-semibold border-b border-slate-200/80">
                  <tr>
                    <th className="py-3 px-4">Email Address</th>
                    <th className="py-3 px-4">Participant Name</th>
                    <th className="py-3 px-4">Track / Department</th>
                    <th className="py-3 px-4">Certificate Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPartList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        <div className="max-w-sm mx-auto flex flex-col items-center">
                          <Award className="w-8 h-8 text-slate-300 mb-2" />
                          <p className="font-semibold text-slate-700 text-sm">No Participation Whitelist Entries</p>
                          <p className="text-xs text-slate-400 mt-1">
                            Add individual attendees or paste batch email lists above to grant certificate access.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredPartList.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-medium text-slate-800">
                          {item.email}
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-semibold">
                          {item.claimedName || item.defaultName || <span className="text-slate-400 italic">User fills at issue</span>}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {item.departmentOrRole || <span className="text-slate-300">-</span>}
                        </td>
                        <td className="py-3 px-4">
                          {item.claimed ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                              <Check className="w-3 h-3" /> Claimed ({item.certificateNumber?.slice(-6)})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                              Ready to Claim
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => onSelectEmailToTest(item.email)}
                              className="px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50 rounded border border-blue-200 transition-colors cursor-pointer"
                              title="Test generate certificate as this user"
                            >
                              Test Issue
                            </button>

                            {!volList.some((v) => normalizeEmail(v.email) === normalizeEmail(item.email)) && (
                              <button
                                onClick={() => handleCrossWhitelist(item.email, 'volunteer', item.defaultName)}
                                className="px-2 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-50 rounded border border-amber-200 transition-colors cursor-pointer"
                                title="Also add to Volunteer Whitelist"
                              >
                                + Volunteer
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteParticipation(item.id, item.email)}
                              className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                              title="Remove participation whitelist entry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VOLUNTEER WHITELIST SYSTEM */}
      {activeTab === 'volunteer' && (
        <div className="space-y-6">
          {/* Manual Entry Sections Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Single Manual Entry Form */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-50 text-amber-700">
                    <Plus className="w-4 h-4" />
                  </div>
                  <h2 className="font-bold text-slate-900 text-sm">
                    Manual Single Volunteer Whitelist
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                  Volunteer
                </span>
              </div>

              <form onSubmit={handleAddSingleVolunteer} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Volunteer Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={volSingleEmail}
                    onChange={(e) => setVolSingleEmail(e.target.value)}
                    placeholder="e.g. volunteer@kjei.edu.in"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-xs outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Default Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={volSingleName}
                    onChange={(e) => setVolSingleName(e.target.value)}
                    placeholder="e.g. Tanmay More"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Domain / Responsibility (Optional)
                  </label>
                  <input
                    type="text"
                    value={volSingleRole}
                    onChange={(e) => setVolSingleRole(e.target.value)}
                    placeholder="e.g. Event Management & Tech Volunteer"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-xs outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs shadow-md shadow-amber-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Whitelist Volunteer</span>
                </button>
              </form>
            </div>

            {/* Bulk Batch Entry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-50 text-amber-700">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <h2 className="font-bold text-slate-900 text-sm">
                    Bulk Batch Whitelist (Paste Multiple Volunteer Emails)
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                  Fast Batch
                </span>
              </div>

              <form onSubmit={handleAddBulkVolunteer} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Paste volunteer emails (separated by commas or new lines):
                  </label>
                  <textarea
                    rows={4}
                    value={volBulkText}
                    onChange={(e) => setVolBulkText(e.target.value)}
                    placeholder="volunteer1@gmail.com&#10;volunteer2@kjei.edu.in&#10;team.ecell@gmail.com, lead.stage@gmail.com"
                    className="w-full p-3 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-xs font-mono outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    Duplicate volunteer emails will be skipped automatically.
                  </span>
                  <button
                    type="submit"
                    className="py-2.5 px-5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-xl text-xs shadow-md shadow-amber-700/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Batch Whitelist Volunteers</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Volunteer Whitelist Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Volunteer Whitelisted List ({filteredVolList.length} records)
                </h3>
              </div>

              {filteredVolList.length > 0 && (
                <button
                  onClick={() => handleExportCSV('volunteer')}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase font-semibold border-b border-slate-200/80">
                  <tr>
                    <th className="py-3 px-4">Volunteer Email</th>
                    <th className="py-3 px-4">Volunteer Name</th>
                    <th className="py-3 px-4">Domain / Responsibility</th>
                    <th className="py-3 px-4">Certificate Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredVolList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        <div className="max-w-sm mx-auto flex flex-col items-center">
                          <Sparkles className="w-8 h-8 text-slate-300 mb-2" />
                          <p className="font-semibold text-slate-700 text-sm">No Volunteer Whitelist Entries</p>
                          <p className="text-xs text-slate-400 mt-1">
                            Add organizing committee members or volunteers above to grant Certificate of Appreciation access.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredVolList.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-medium text-slate-800">
                          {item.email}
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-semibold">
                          {item.claimedName || item.defaultName || <span className="text-slate-400 italic">User fills at issue</span>}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {item.departmentOrRole || <span className="text-slate-300">-</span>}
                        </td>
                        <td className="py-3 px-4">
                          {item.claimed ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                              <Check className="w-3 h-3" /> Claimed ({item.certificateNumber?.slice(-6)})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                              Ready to Claim
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => onSelectEmailToTest(item.email)}
                              className="px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-50 rounded border border-amber-200 transition-colors cursor-pointer"
                              title="Test generate certificate as this user"
                            >
                              Test Issue
                            </button>

                            {!partList.some((p) => normalizeEmail(p.email) === normalizeEmail(item.email)) && (
                              <button
                                onClick={() => handleCrossWhitelist(item.email, 'participation', item.defaultName)}
                                className="px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50 rounded border border-blue-200 transition-colors cursor-pointer"
                                title="Also add to Participation Whitelist"
                              >
                                + Participant
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteVolunteer(item.id, item.email)}
                              className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                              title="Remove volunteer whitelist entry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADMIN SECURITY & CREDENTIALS SETTINGS */}
      {activeTab === 'security' && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Admin Credentials & Access Settings</h2>
              <p className="text-xs text-slate-500">
                Update the administrator password and username protecting the whitelist manager
              </p>
            </div>
          </div>

          <form onSubmit={handleChangeCredentials} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Current Admin Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-slate-900 text-xs font-medium outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Current Password (Required to apply changes)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-10 pr-11 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-slate-900 text-xs font-medium outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                New Password (Optional, leave blank to keep unchanged)
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Enter at least 6 characters"
                className="w-full px-4 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-slate-900 text-xs font-medium outline-none"
              />
            </div>

            {newPass && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={confirmNewPass}
                  onChange={(e) => setConfirmNewPass(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-4 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-slate-900 text-xs font-medium outline-none"
                />
              </div>
            )}

            {securityError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{securityError}</span>
              </div>
            )}

            {securitySuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{securitySuccess}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Save & Update Administrator Credentials</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: CANVA ASSET & IMAGE MANAGER */}
      {activeTab === 'canva_assets' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-950 text-white p-6 rounded-2xl border border-indigo-800/60 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold uppercase tracking-wider">
                  Canva Design Integration
                </span>
                <h2 className="text-xl font-bold text-white mt-2">
                  Official Canva Design Asset Manager
                </h2>
                <p className="text-xs text-indigo-200 mt-1 max-w-2xl leading-relaxed">
                  Exported images from your Canva project (
                  <a
                    href="https://www.canva.com/design/DAHS6DR9STs/0pobkhTToTpjMdp8U7pbew/edit"
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-amber-300 font-semibold"
                  >
                    DAHS6DR9STs
                  </a>
                  ) can be uploaded or replaced here at any time. Uploaded high-resolution assets immediately replace default vectors across all certificates and PDF/PNG downloads.
                </p>
              </div>
              <a
                href="https://www.canva.com/design/DAHS6DR9STs/0pobkhTToTpjMdp8U7pbew/edit"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-md flex-shrink-0"
              >
                <span>Open Canva Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* DYNAMIC FIELD COORDINATES & CANVA ALIGNMENT CONTROLS */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Dynamic Field Coordinates & Positioning</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure the exact coordinates where participant name and dynamic data render over the Canva template.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  resetFieldCoordinates();
                  setCoords(getFieldCoordinates());
                  triggerAlert('success', 'Reset coordinates to Canva default baseline.');
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                <span>Reset Coordinates</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* nameX */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>nameX (Horizontal %)</span>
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
                <div className="text-[10px] text-slate-400">50% = perfectly centered</div>
              </div>

              {/* nameY */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>nameY (Vertical %)</span>
                  <span className="font-mono text-amber-700">{coords.nameY}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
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
                <div className="text-[10px] text-slate-400">Default: 44.5% (above diamond)</div>
              </div>

              {/* nameFontSize */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>nameFontSize (px)</span>
                  <span className="font-mono text-amber-700">{coords.nameFontSize}px</span>
                </div>
                <input
                  type="range"
                  min="18"
                  max="54"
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
                <div className="text-[10px] text-slate-400">Scales proportionally on export</div>
              </div>

              {/* nameFontFamily */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold text-slate-800">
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
                  className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 outline-none"
                >
                  <option value="Playfair Display, Georgia, serif">Playfair Display (Serif)</option>
                  <option value="Cinzel, Georgia, serif">Cinzel (Classic Trajan)</option>
                  <option value="Montserrat, sans-serif">Montserrat (Modern Sans)</option>
                  <option value="Great Vibes, cursive">Great Vibes (Calligraphic)</option>
                </select>
                <div className="text-[10px] text-slate-400">Rendered with sharp text vector</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              {/* nameAlignment */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  nameAlignment
                </label>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {(['left', 'center', 'right'] as const).map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => {
                        const updated = { ...coords, nameAlignment: align };
                        setCoords(updated);
                        updateFieldCoordinates({ nameAlignment: align });
                      }}
                      className={`flex-1 py-1 text-xs font-bold capitalize rounded-lg transition-all cursor-pointer ${
                        coords.nameAlignment === align
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>

              {/* nameColor */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  nameColor
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={coords.nameColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      const updated = { ...coords, nameColor: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameColor: val });
                    }}
                    className="w-8 h-8 rounded-lg border border-slate-200 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={coords.nameColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      const updated = { ...coords, nameColor: val };
                      setCoords(updated);
                      updateFieldCoordinates({ nameColor: val });
                    }}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              {/* showCertId & certIdY */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Certificate ID Overlay
                </label>
                <div className="flex items-center gap-3 pt-1">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={coords.showCertId}
                      onChange={(e) => {
                        const val = e.target.checked;
                        const updated = { ...coords, showCertId: val };
                        setCoords(updated);
                        updateFieldCoordinates({ showCertId: val });
                      }}
                      className="rounded text-amber-600 focus:ring-amber-500"
                    />
                    <span>Show ID on template</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Custom Certificate Background Image */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Certificate Background (Canva Export)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Upload full certificate background PNG/JPG exported from Canva without recipient name text.
                  </p>
                </div>
                {customAssets.participationBgImage && (
                  <button
                    onClick={() => {
                      updateCustomAsset('participationBgImage', undefined);
                      setCustomAssets(getCustomAssets());
                      triggerAlert('success', 'Reset to built-in official high-precision vector frame.');
                    }}
                    className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    Reset to Vector
                  </button>
                )}
              </div>

              {customAssets.participationBgImage ? (
                <div className="relative rounded-xl border border-slate-200 overflow-hidden aspect-[1.414/1] bg-slate-100 flex items-center justify-center">
                  <img
                    src={customAssets.participationBgImage}
                    alt="Custom Canva Background"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                    Active Custom Background
                  </div>
                </div>
              ) : (
                <div className="p-6 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 text-center space-y-2">
                  <FileSpreadsheet className="w-8 h-8 text-slate-400 mx-auto" />
                  <div className="text-xs font-semibold text-slate-700">Using Default Vector Frame</div>
                  <p className="text-[11px] text-slate-500">
                    High-res SVG border, KJEI seal, E-Cell TAE crest, gold accents, and guilloche pattern active.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Upload / Replace Certificate Background
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64 = event.target?.result as string;
                      if (base64) {
                        updateCustomAsset('participationBgImage', base64);
                        setCustomAssets(getCustomAssets());
                        triggerAlert('success', 'Custom Canva background image loaded successfully!');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                />
              </div>
            </div>

            {/* Custom Signatures Manager */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Official Signatures (Canva Cutouts)</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload transparent PNG signature images or use authentic traced vector paths.
                </p>
              </div>

              {/* Signature 1: Prof. Gulnaz Thakur */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>1. Prof. Gulnaz Thakur (Coordinator)</span>
                  {customAssets.signatureGulnazImage && (
                    <button
                      onClick={() => {
                        updateCustomAsset('signatureGulnazImage', undefined);
                        setCustomAssets(getCustomAssets());
                      }}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      const b64 = ev.target?.result as string;
                      if (b64) {
                        updateCustomAsset('signatureGulnazImage', b64);
                        setCustomAssets(getCustomAssets());
                        triggerAlert('success', 'Prof. Gulnaz signature image updated!');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-slate-200 file:text-slate-800 cursor-pointer"
                />
              </div>

              {/* Signature 2: Dr. Pratima Patil */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>2. Dr. Pratima Patil (HOD IT)</span>
                  {customAssets.signaturePratimaImage && (
                    <button
                      onClick={() => {
                        updateCustomAsset('signaturePratimaImage', undefined);
                        setCustomAssets(getCustomAssets());
                      }}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      const b64 = ev.target?.result as string;
                      if (b64) {
                        updateCustomAsset('signaturePratimaImage', b64);
                        setCustomAssets(getCustomAssets());
                        triggerAlert('success', 'Dr. Pratima Patil signature image updated!');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-slate-200 file:text-slate-800 cursor-pointer"
                />
              </div>

              {/* Signature 3: Dr. R. J. Patil */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>3. Dr. R. J. Patil (Principal)</span>
                  {customAssets.signaturePatilImage && (
                    <button
                      onClick={() => {
                        updateCustomAsset('signaturePatilImage', undefined);
                        setCustomAssets(getCustomAssets());
                      }}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      const b64 = ev.target?.result as string;
                      if (b64) {
                        updateCustomAsset('signaturePatilImage', b64);
                        setCustomAssets(getCustomAssets());
                        triggerAlert('success', 'Dr. R.J. Patil signature image updated!');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-slate-200 file:text-slate-800 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wipe Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-900">Wipe All Whitelist Records?</h3>
              <p className="text-xs text-slate-600 mt-2">
                This will delete all Participation and Volunteer whitelist entries and claimed certificates from local cache. This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2.5 border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmClearAll}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-md shadow-rose-600/20 transition-all cursor-pointer"
              >
                Yes, Wipe Everything
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
