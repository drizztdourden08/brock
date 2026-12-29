/* @layer core @kind logic */
import { base64ToBytes } from './base64-to-bytes';

const decodeBase64 = (text: string): Uint8Array | null => {
  try {
    return base64ToBytes(text);
  } catch {
    return null;
  }
};

export { decodeBase64 };
