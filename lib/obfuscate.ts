/**
 * Light anti-scraping obfuscation for the email address and phone number (§5):
 * the server only ever emits an encoded string; the browser assembles the real value.
 */
export function encodeContact(value: string): string {
  return Buffer.from([...value].reverse().join(''), 'utf8').toString('base64');
}

export function decodeContact(encoded: string): string {
  if (!encoded) return '';
  const bin = atob(encoded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return [...new TextDecoder().decode(bytes)].reverse().join('');
}
