/**
 * Canonicalize locale string fallback solution.
 */
export default function canonicalizeLocaleFallback(locale: string): string {
  return locale.split('-').filter(Boolean).map((v, i) => {
    const lower = v.toLowerCase();
    
    if (i === 1 && v.length === 4) { // script: Hans / Hant
      return lower.replace(/^./, c => c.toUpperCase());
    }
    
    if ((i === 1 || i === 2) && (/^[a-zA-Z]{2}$/.test(v) || /^\d{3}$/.test(v))) { // region: CN, US, 419
      return v.toUpperCase();
    }
    
    return lower;
  }).join('-');
}
