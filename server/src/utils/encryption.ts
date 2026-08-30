import crypto from 'crypto';
import { env } from '../config/env';

const ALGORITHM = 'aes-256-cbc';

// Normalize key to 32 bytes
const getKey = (): Buffer => {
  const hash = crypto.createHash('sha256');
  hash.update(env.TOKEN_ENCRYPTION_KEY);
  return hash.digest();
};

export const encryptToken = (text: string): string => {
  if (!text) return '';
  try {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return `${iv.toString('hex')}:${encrypted}`;
  } catch (err) {
    console.error('[Encryption Error]', err);
    return text;
  }
};

export const decryptToken = (encryptedText: string): string => {
  if (!encryptedText) return '';
  if (!encryptedText.includes(':')) return encryptedText; // Fallback if plain
  try {
    const [ivHex, text] = encryptedText.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, getKey(), iv);
    let decrypted = decipher.update(text, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (err) {
    console.error('[Decryption Error]', err);
    return encryptedText;
  }
};
