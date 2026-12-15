import {Capacitor} from '@capacitor/core';
import {Filesystem} from '@capacitor/filesystem';

const STORAGE_ACCESS_KEY = 'himoya_storage_access_granted_v1';
export const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024; // 25 MB

export interface AttachmentMetadata {
  name: string;
  type: string;
  size: number;
  previewUrl?: string;
}

export function validatePassportInputs(
  fullName: string,
  passportSeriesNumber: string
): {ok: true; normalizedName: string; masked: string} | {ok: false; reason: 'name' | 'passport'} {
  const cleanedName = fullName.trim().replace(/\s+/g, ' ');
  const parts = cleanedName.split(' ').filter((p) => p.length >= 2);
  if (cleanedName.length < 4 || parts.length < 2) {
    return {ok: false, reason: 'name'};
  }

  const normalizedPassport = passportSeriesNumber
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');

  // Accepts Tajik/CIS & international passport formats: e.g. A1234567, AB1234567, 401234567
  if (!/^[A-ZА-Я0-9]{7,14}$/.test(normalizedPassport) || !/\d{5,}/.test(normalizedPassport)) {
    return {ok: false, reason: 'passport'};
  }

  const head = normalizedPassport.slice(0, 2);
  const tail = normalizedPassport.slice(-2);
  const masked = `${head}${'*'.repeat(Math.max(3, normalizedPassport.length - 4))}${tail}`;

  return {ok: true, normalizedName: cleanedName, masked};
}

export async function digestPassportIdentity(
  fullName: string,
  passportSeriesNumber: string
): Promise<string> {
  const raw = `${fullName.trim().toLowerCase()}|${passportSeriesNumber
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '')}`;

  if (typeof globalThis.crypto?.subtle?.digest === 'function') {
    const encoded = new TextEncoder().encode(raw);
    const buffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  // Deterministic 64-hex fallback for constrained test runtimes
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (code + i), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
}

export function validateMediaAttachment(file: {
  name: string;
  type: string;
  size: number;
}): {ok: true} | {ok: false; reason: 'size' | 'type'} {
  if (file.size < 0 || file.size > MAX_ATTACHMENT_BYTES) {
    return {ok: false, reason: 'size'};
  }
  const mime = file.type.toLowerCase();
  const ext = file.name.toLowerCase();
  const allowedMime =
    mime.startsWith('image/') ||
    mime.startsWith('video/') ||
    mime === 'application/pdf' ||
    mime.includes('wordprocessingml') ||
    mime === 'application/msword' ||
    mime === 'text/plain' ||
    mime === '';

  const allowedExt = /\.(png|jpe?g|webp|gif|mp4|webm|mov|pdf|docx?|txt)$/i.test(ext);

  if (!allowedMime || (!mime && !allowedExt)) {
    return {ok: false, reason: 'type'};
  }
  return {ok: true};
}

export function hasStoredStoragePermission(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_ACCESS_KEY) === 'true';
  } catch {
    return false;
  }
}

export async function checkDeviceStoragePermission(): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      const status = await Filesystem.checkPermissions();
      return status.publicStorage === 'granted';
    } catch {
      return false;
    }
  }
  return hasStoredStoragePermission();
}

export async function requestDeviceStoragePermission(): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      const current = await Filesystem.checkPermissions();
      if (current.publicStorage === 'granted') {
        return true;
      }
      const req = await Filesystem.requestPermissions();
      return req.publicStorage === 'granted';
    } catch {
      return false;
    }
  }

  if (typeof window === 'undefined' || typeof FileReader === 'undefined') {
    return false;
  }

  try {
    window.localStorage.setItem(STORAGE_ACCESS_KEY, 'true');
  } catch {
    // Ignore storage error
  }
  return true;
}
