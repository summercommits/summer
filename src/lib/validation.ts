/**
 * Validates standard Bangladesh mobile numbers:
 * Accepts 013XXXXXXXX - 019XXXXXXXX (11 digits), with optional +88 or 880 prefix.
 */
export function normalizeBdPhone(raw: string): string {
  const digits = raw.replace(/[\s\-()]/g, '');
  if (digits.startsWith('+880')) {
    return '0' + digits.slice(4);
  }
  if (digits.startsWith('880')) {
    return '0' + digits.slice(3);
  }
  return digits;
}

export function isValidBdPhone(raw: string): boolean {
  const normalized = normalizeBdPhone(raw);
  return /^01[3-9]\d{8}$/.test(normalized);
}

export function isValidOptionalEmail(email?: string): boolean {
  if (!email || email.trim() === '') return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
