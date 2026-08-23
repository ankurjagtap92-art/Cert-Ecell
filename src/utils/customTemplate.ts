// Custom certificate template and coordinates configuration utility
// Allows direct loading of the original Canva exported template as fixed background
// and exact configurable dynamic coordinate positioning.

export interface DynamicFieldCoordinates {
  nameX: number; // percentage (0-100), default: 50 (centered)
  nameY: number; // percentage (0-100), default: 44.5
  nameFontSize: number; // font size in px at 1000px base width, default: 32
  nameFontFamily: string; // font family, default: 'Playfair Display, serif'
  nameFontWeight: string | number; // default: 700
  nameColor: string; // default: '#111827'
  nameAlignment: 'center' | 'left' | 'right'; // default: 'center'
  nameLetterSpacing: string; // default: '0.02em'
  nameUnderline: boolean; // default: false

  // Certificate ID coordinates
  showCertId: boolean; // default: true
  certIdX: number; // percentage (0-100), default: 50
  certIdY: number; // percentage (0-100), default: 94.5
  certIdFontSize: number; // in px, default: 10
  certIdColor: string; // default: '#64748b'

  // Additional custom fields if needed
  dateX?: number;
  dateY?: number;
  showDate?: boolean;
}

export interface CustomTemplateAssets {
  participationBgImage?: string; // base64 or URL of the Canva exported template
  volunteerBgImage?: string;     // base64 or URL
  signatureGulnazImage?: string; // base64 or URL
  signaturePratimaImage?: string;// base64 or URL
  signaturePatilImage?: string;  // base64 or URL
  coordinates?: Partial<DynamicFieldCoordinates>;
}

export const DEFAULT_COORDINATES: DynamicFieldCoordinates = {
  nameX: 50,
  nameY: 44.5,
  nameFontSize: 32,
  nameFontFamily: 'Playfair Display, Georgia, serif',
  nameFontWeight: '700',
  nameColor: '#111827',
  nameAlignment: 'center',
  nameLetterSpacing: '0.02em',
  nameUnderline: false,
  showCertId: true,
  certIdX: 50,
  certIdY: 94.5,
  certIdFontSize: 10,
  certIdColor: '#64748b',
  showDate: false,
};

const CUSTOM_ASSETS_KEY = 'ecell_tae_custom_certificate_assets_v2';

export function getCustomAssets(): CustomTemplateAssets {
  try {
    const raw = localStorage.getItem(CUSTOM_ASSETS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed reading custom template assets', e);
  }
  return {
    coordinates: DEFAULT_COORDINATES,
  };
}

export function getFieldCoordinates(): DynamicFieldCoordinates {
  const assets = getCustomAssets();
  return {
    ...DEFAULT_COORDINATES,
    ...(assets.coordinates || {}),
  };
}

export function saveCustomAssets(assets: CustomTemplateAssets): void {
  try {
    localStorage.setItem(CUSTOM_ASSETS_KEY, JSON.stringify(assets));
  } catch (e) {
    console.error('Failed saving custom template assets', e);
  }
}

export function updateCustomAsset<K extends keyof CustomTemplateAssets>(
  key: K,
  value?: CustomTemplateAssets[K]
): void {
  const current = getCustomAssets();
  if (value !== undefined) {
    current[key] = value;
  } else {
    delete current[key];
  }
  saveCustomAssets(current);
}

export function updateFieldCoordinates(coords: Partial<DynamicFieldCoordinates>): void {
  const current = getCustomAssets();
  current.coordinates = {
    ...DEFAULT_COORDINATES,
    ...(current.coordinates || {}),
    ...coords,
  };
  saveCustomAssets(current);
}

export function resetFieldCoordinates(): void {
  const current = getCustomAssets();
  current.coordinates = { ...DEFAULT_COORDINATES };
  saveCustomAssets(current);
}
