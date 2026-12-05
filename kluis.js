// Versleuteling van de catalogus. Werkt in de browser en in Node (globalThis.crypto).
// PBKDF2-SHA256 maakt van het wachtwoord een AES-GCM-sleutel; de repo bevat alleen de versleutelde versie.
const ITERATIES = 310000;
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function sleutel(wachtwoord, zout) {
  const basis = await crypto.subtle.importKey('raw', enc.encode(wachtwoord), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: zout, iterations: ITERATIES },
    basis, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function sluit(data, wachtwoord) {
  const zout = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const k = await sleutel(wachtwoord, zout);
  const tekst = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(data)));
  return { v: 1, kdf: 'PBKDF2-SHA256', iteraties: ITERATIES, zout: b64(zout), iv: b64(iv), data: b64(tekst) };
}

// Gooit een fout bij een verkeerd wachtwoord (AES-GCM controleert zelf).
export async function open(doos, wachtwoord) {
  const k = await sleutel(wachtwoord, unb64(doos.zout));
  const tekst = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(doos.iv) }, k, unb64(doos.data));
  return JSON.parse(dec.decode(tekst));
}
