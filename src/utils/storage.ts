import { WhitelistEntry, CertificateType, UserEligibility, AdminStats } from '../types';
import { DEFAULT_PARTICIPATION_WHITELIST, DEFAULT_VOLUNTEER_WHITELIST } from '../data/initialData';

const PARTICIPATION_STORAGE_KEY = 'ecell_tae_ignition_participation_whitelist_v2';
const VOLUNTEER_STORAGE_KEY = 'ecell_tae_ignition_volunteer_whitelist_v2';
const CLAIMED_CERTS_KEY = 'ecell_tae_ignition_claimed_certs_v2';

// Purge any legacy cached mock data keys on initial script load
try {
  const legacyKeys = [
    'ecell_tae_ignition_participation_whitelist_v1',
    'ecell_tae_ignition_volunteer_whitelist_v1',
    'ecell_tae_ignition_claimed_certs_v1',
  ];
  legacyKeys.forEach((k) => localStorage.removeItem(k));
} catch {
  // safe fallback
}

export function getParticipationWhitelist(): WhitelistEntry[] {
  try {
    const raw = localStorage.getItem(PARTICIPATION_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PARTICIPATION_STORAGE_KEY, JSON.stringify(DEFAULT_PARTICIPATION_WHITELIST));
      return DEFAULT_PARTICIPATION_WHITELIST;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed reading participation whitelist', e);
    return DEFAULT_PARTICIPATION_WHITELIST;
  }
}

export function getVolunteerWhitelist(): WhitelistEntry[] {
  try {
    const raw = localStorage.getItem(VOLUNTEER_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(VOLUNTEER_STORAGE_KEY, JSON.stringify(DEFAULT_VOLUNTEER_WHITELIST));
      return DEFAULT_VOLUNTEER_WHITELIST;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed reading volunteer whitelist', e);
    return DEFAULT_VOLUNTEER_WHITELIST;
  }
}

export function saveParticipationWhitelist(entries: WhitelistEntry[]): void {
  localStorage.setItem(PARTICIPATION_STORAGE_KEY, JSON.stringify(entries));
}

export function saveVolunteerWhitelist(entries: WhitelistEntry[]): void {
  localStorage.setItem(VOLUNTEER_STORAGE_KEY, JSON.stringify(entries));
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function checkEmailEligibility(rawEmail: string): UserEligibility {
  const email = normalizeEmail(rawEmail);
  const partList = getParticipationWhitelist();
  const volList = getVolunteerWhitelist();

  const partEntry = partList.find((item) => normalizeEmail(item.email) === email);
  const volEntry = volList.find((item) => normalizeEmail(item.email) === email);

  const eligibleTypes: CertificateType[] = [];
  const entries: WhitelistEntry[] = [];

  if (partEntry) {
    eligibleTypes.push('participation');
    entries.push(partEntry);
  }
  if (volEntry) {
    eligibleTypes.push('volunteer');
    entries.push(volEntry);
  }

  return {
    email,
    isWhitelisted: eligibleTypes.length > 0,
    eligibleTypes,
    entries,
  };
}

export function addParticipationEmails(
  newItems: { email: string; defaultName?: string; departmentOrRole?: string }[]
): { added: number; duplicates: number } {
  const current = getParticipationWhitelist();
  let added = 0;
  let duplicates = 0;

  const existingMap = new Set(current.map((e) => normalizeEmail(e.email)));

  const toAdd: WhitelistEntry[] = [];
  for (const item of newItems) {
    const cleanEmail = normalizeEmail(item.email);
    if (!cleanEmail || !cleanEmail.includes('@')) continue;

    if (existingMap.has(cleanEmail)) {
      duplicates++;
    } else {
      existingMap.add(cleanEmail);
      toAdd.push({
        id: 'part-' + Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
        email: cleanEmail,
        type: 'participation',
        defaultName: item.defaultName?.trim() || '',
        departmentOrRole: item.departmentOrRole?.trim() || '',
        addedAt: new Date().toISOString(),
        claimed: false,
      });
      added++;
    }
  }

  if (toAdd.length > 0) {
    saveParticipationWhitelist([...toAdd, ...current]);
  }

  return { added, duplicates };
}

export function addVolunteerEmails(
  newItems: { email: string; defaultName?: string; departmentOrRole?: string }[]
): { added: number; duplicates: number } {
  const current = getVolunteerWhitelist();
  let added = 0;
  let duplicates = 0;

  const existingMap = new Set(current.map((e) => normalizeEmail(e.email)));

  const toAdd: WhitelistEntry[] = [];
  for (const item of newItems) {
    const cleanEmail = normalizeEmail(item.email);
    if (!cleanEmail || !cleanEmail.includes('@')) continue;

    if (existingMap.has(cleanEmail)) {
      duplicates++;
    } else {
      existingMap.add(cleanEmail);
      toAdd.push({
        id: 'vol-' + Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
        email: cleanEmail,
        type: 'volunteer',
        defaultName: item.defaultName?.trim() || '',
        departmentOrRole: item.departmentOrRole?.trim() || '',
        addedAt: new Date().toISOString(),
        claimed: false,
      });
      added++;
    }
  }

  if (toAdd.length > 0) {
    saveVolunteerWhitelist([...toAdd, ...current]);
  }

  return { added, duplicates };
}

export function removeParticipationEntry(id: string): void {
  const current = getParticipationWhitelist().filter((e) => e.id !== id);
  saveParticipationWhitelist(current);
}

export function removeVolunteerEntry(id: string): void {
  const current = getVolunteerWhitelist().filter((e) => e.id !== id);
  saveVolunteerWhitelist(current);
}

export function updateParticipationEntry(updated: WhitelistEntry): void {
  const current = getParticipationWhitelist().map((e) => (e.id === updated.id ? updated : e));
  saveParticipationWhitelist(current);
}

export function updateVolunteerEntry(updated: WhitelistEntry): void {
  const current = getVolunteerWhitelist().map((e) => (e.id === updated.id ? updated : e));
  saveVolunteerWhitelist(current);
}

export function markCertificateClaimed(
  email: string,
  type: CertificateType,
  recipientName: string,
  certNumber: string
): void {
  const cleanEmail = normalizeEmail(email);
  if (type === 'participation') {
    const list = getParticipationWhitelist();
    const updated = list.map((item) => {
      if (normalizeEmail(item.email) === cleanEmail) {
        return {
          ...item,
          claimed: true,
          claimedAt: new Date().toISOString(),
          claimedName: recipientName,
          certificateNumber: certNumber,
        };
      }
      return item;
    });
    saveParticipationWhitelist(updated);
  } else {
    const list = getVolunteerWhitelist();
    const updated = list.map((item) => {
      if (normalizeEmail(item.email) === cleanEmail) {
        return {
          ...item,
          claimed: true,
          claimedAt: new Date().toISOString(),
          claimedName: recipientName,
          certificateNumber: certNumber,
        };
      }
      return item;
    });
    saveVolunteerWhitelist(updated);
  }
}

export function generateCertNumber(type: CertificateType, email: string): string {
  // Generate deterministic serial number based on email and type
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash << 5) - hash + email.charCodeAt(i);
    hash |= 0;
  }
  const positiveHash = Math.abs(hash).toString(16).toUpperCase().padStart(6, '0').slice(-6);
  const prefix = type === 'participation' ? 'IGN-PART' : 'IGN-VOL';
  return `TAE-${prefix}-2026-${positiveHash}`;
}

export function getAdminStats(): AdminStats {
  const partList = getParticipationWhitelist();
  const volList = getVolunteerWhitelist();

  return {
    totalParticipationWhitelisted: partList.length,
    totalVolunteerWhitelisted: volList.length,
    claimedParticipation: partList.filter((e) => e.claimed).length,
    claimedVolunteer: volList.filter((e) => e.claimed).length,
  };
}

export function clearAllWhitelists(): void {
  localStorage.setItem(PARTICIPATION_STORAGE_KEY, JSON.stringify([]));
  localStorage.setItem(VOLUNTEER_STORAGE_KEY, JSON.stringify([]));
  localStorage.removeItem(CLAIMED_CERTS_KEY);
}

export function resetAllWhitelistsToDefault(): void {
  clearAllWhitelists();
}
