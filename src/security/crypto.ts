const encoder = new TextEncoder();
const decoder = new TextDecoder();

const PBKDF2_ITERATIONS = 100_000;

function getSubtle(): SubtleCrypto {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.subtle) {
    throw new Error('Web Crypto SubtleCrypto is unavailable in this environment');
  }
  return cryptoObj.subtle;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function validatePinFormat(pin: string): boolean {
  return /^\d{4,8}$/.test(pin.trim());
}

export function generateSaltBase64(length = 16): string {
  const bytes = new Uint8Array(length);
  globalThis.crypto.getRandomValues(bytes);
  return bytesToBase64(bytes);
}

/**
 * Derives 512 bits from the user PIN using PBKDF2-SHA256:
 * - First 256 bits -> non-extractable AES-GCM CryptoKey kept strictly in memory
 * - Second 256 bits -> salted verifier digest safe to store locally
 */
export async function derivePinMaterial(
  pin: string,
  saltBase64: string
): Promise<{aesKey: CryptoKey; verifierBase64: string}> {
  const subtle = getSubtle();
  const saltBytes = base64ToBytes(saltBase64);
  const baseKey = await subtle.importKey(
    'raw',
    encoder.encode(pin.trim()),
    {name: 'PBKDF2'},
    false,
    ['deriveBits']
  );

  const derivedBuffer = await subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    512
  );

  const fullBytes = new Uint8Array(derivedBuffer);
  const encryptionKeyBytes = fullBytes.slice(0, 32);
  const verifierBytes = fullBytes.slice(32, 64);

  const aesKey = await subtle.importKey(
    'raw',
    encryptionKeyBytes,
    {name: 'AES-GCM'},
    false,
    ['encrypt', 'decrypt']
  );

  return {
    aesKey,
    verifierBase64: bytesToBase64(verifierBytes),
  };
}

export async function verifyPinAndUnlockKey(
  pin: string,
  saltBase64: string,
  expectedVerifierBase64: string
): Promise<CryptoKey | null> {
  if (!validatePinFormat(pin)) {
    return null;
  }
  const {aesKey, verifierBase64} = await derivePinMaterial(pin, saltBase64);
  const actualBytes = base64ToBytes(verifierBase64);
  const expectedBytes = base64ToBytes(expectedVerifierBase64);
  if (!timingSafeEqual(actualBytes, expectedBytes)) {
    return null;
  }
  return aesKey;
}

export async function encryptJsonPayload<T>(
  aesKey: CryptoKey,
  payload: T
): Promise<{ivBase64: string; ciphertextBase64: string}> {
  const subtle = getSubtle();
  const iv = new Uint8Array(12);
  globalThis.crypto.getRandomValues(iv);

  const plaintextBytes = encoder.encode(JSON.stringify(payload));
  const encryptedBuffer = await subtle.encrypt(
    {name: 'AES-GCM', iv: iv as BufferSource},
    aesKey,
    plaintextBytes
  );

  return {
    ivBase64: bytesToBase64(iv),
    ciphertextBase64: bytesToBase64(new Uint8Array(encryptedBuffer)),
  };
}

export async function decryptJsonPayload<T>(
  aesKey: CryptoKey,
  ivBase64: string,
  ciphertextBase64: string
): Promise<T> {
  const subtle = getSubtle();
  const iv = base64ToBytes(ivBase64);
  const ciphertext = base64ToBytes(ciphertextBase64);

  const decryptedBuffer = await subtle.decrypt(
    {name: 'AES-GCM', iv: iv as BufferSource},
    aesKey,
    ciphertext as BufferSource
  );

  return JSON.parse(decoder.decode(decryptedBuffer)) as T;
}
