// Admin Authentication and Credential Management for E-Cell TAE Whitelist Portal

const AUTH_CREDENTIALS_KEY = 'ecell_tae_ignition_admin_credentials_v2';
const AUTH_SESSION_KEY = 'ecell_tae_ignition_admin_session_v2';

// Default Master Credentials
const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'admin@ecell2026',
  email: 'ecell.tae@kjei.edu.in',
  role: 'Master Administrator',
};

export interface AdminCredentials {
  username: string;
  passwordHash: string; // Stored password
  email: string;
  role: string;
  updatedAt: string;
}

export interface AdminSession {
  token: string;
  username: string;
  loginTime: number;
  rememberMe: boolean;
}

// Simple hash / obfuscation helper for client-side credential persistence
function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(36) + '_' + btoa(password).replace(/=/g, '');
}

function verifyPassword(inputPassword: string, storedHash: string): boolean {
  return hashPassword(inputPassword) === storedHash;
}

export function getAdminCredentials(): AdminCredentials {
  try {
    const raw = localStorage.getItem(AUTH_CREDENTIALS_KEY);
    if (!raw) {
      const initial: AdminCredentials = {
        username: DEFAULT_ADMIN.username,
        passwordHash: hashPassword(DEFAULT_ADMIN.password),
        email: DEFAULT_ADMIN.email,
        role: DEFAULT_ADMIN.role,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(AUTH_CREDENTIALS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed reading admin credentials', e);
    return {
      username: DEFAULT_ADMIN.username,
      passwordHash: hashPassword(DEFAULT_ADMIN.password),
      email: DEFAULT_ADMIN.email,
      role: DEFAULT_ADMIN.role,
      updatedAt: new Date().toISOString(),
    };
  }
}

export function isUserAdminAuthenticated(): boolean {
  try {
    const raw = sessionStorage.getItem(AUTH_SESSION_KEY) || localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return false;
    const session: AdminSession = JSON.parse(raw);
    
    // Session valid for 4 hours (or 7 days if rememberMe)
    const maxDuration = session.rememberMe ? 7 * 24 * 60 * 60 * 1000 : 4 * 60 * 60 * 1000;
    const isExpired = Date.now() - session.loginTime > maxDuration;
    if (isExpired) {
      logoutAdmin();
      return false;
    }
    return !!session.token;
  } catch {
    return false;
  }
}

export function loginAdmin(
  usernameInput: string,
  passwordInput: string,
  rememberMe = true
): { success: boolean; error?: string } {
  const cleanUser = usernameInput.trim().toLowerCase();
  const cleanPass = passwordInput.trim();

  if (!cleanUser || !cleanPass) {
    return { success: false, error: 'Please provide both admin username and password.' };
  }

  const creds = getAdminCredentials();
  const validUser =
    cleanUser === creds.username.toLowerCase() ||
    cleanUser === creds.email.toLowerCase() ||
    cleanUser === 'admin';

  if (!validUser || !verifyPassword(cleanPass, creds.passwordHash)) {
    return {
      success: false,
      error: 'Invalid credentials. Please verify your Administrator username and password.',
    };
  }

  // Create session
  const session: AdminSession = {
    token: 'admin_tok_' + Math.random().toString(36).substring(2) + '_' + Date.now(),
    username: creds.username,
    loginTime: Date.now(),
    rememberMe,
  };

  const serialized = JSON.stringify(session);
  if (rememberMe) {
    localStorage.setItem(AUTH_SESSION_KEY, serialized);
  } else {
    sessionStorage.setItem(AUTH_SESSION_KEY, serialized);
  }

  return { success: true };
}

export function logoutAdmin(): void {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
  } catch (e) {
    console.error('Logout error', e);
  }
}

export function changeAdminCredentials(
  currentPassword: string,
  newUsername: string,
  newPassword: string
): { success: boolean; error?: string } {
  const creds = getAdminCredentials();

  if (!verifyPassword(currentPassword.trim(), creds.passwordHash)) {
    return { success: false, error: 'Current password does not match.' };
  }

  if (newPassword.trim().length < 6) {
    return { success: false, error: 'New password must be at least 6 characters long.' };
  }

  const updated: AdminCredentials = {
    ...creds,
    username: newUsername.trim() || creds.username,
    passwordHash: hashPassword(newPassword.trim()),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(AUTH_CREDENTIALS_KEY, JSON.stringify(updated));
  return { success: true };
}
