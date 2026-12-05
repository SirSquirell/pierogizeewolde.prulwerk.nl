// Versleuteling van de catalogus en van foto's in de inbox. Werkt in de browser en in Node (globalThis.crypto).
// PBKDF2-SHA256 maakt van het wachtwoord een AES-GCM-sleutel; de repo bevat alleen versleutelde bestanden.
const ITERATIES = 310000;
const enc = new TextEncoder();
const dec = new TextDecoder();

// In stukken, zodat grote foto's niet tegen de limiet van String.fromCharCode lopen.
const b64 = buf => {
  const a = new Uint8Array(buf); let s = '';
  for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode(...a.subarray(i, i + 0x8000));
  return btoa(s);
};
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function sleutel(wachtwoord, zout) {
  const basis = await crypto.subtle.importKey('raw', enc.encode(wachtwoord), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: zout, iterations: ITERATIES },
    basis, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function sluitBytes(bytes, wachtwoord) {
  const zout = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const k = await sleutel(wachtwoord, zout);
  const tekst = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, bytes);
  return { v: 1, kdf: 'PBKDF2-SHA256', iteraties: ITERATIES, zout: b64(zout), iv: b64(iv), data: b64(tekst) };
}

// Gooit een fout bij een verkeerd wachtwoord (AES-GCM controleert zelf).
export async function openBytes(doos, wachtwoord) {
  const k = await sleutel(wachtwoord, unb64(doos.zout));
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(doos.iv) }, k, unb64(doos.data)));
}

export const sluit = (data, wachtwoord) => sluitBytes(enc.encode(JSON.stringify(data)), wachtwoord);
export const open = async (doos, wachtwoord) => JSON.parse(dec.decode(await openBytes(doos, wachtwoord)));
