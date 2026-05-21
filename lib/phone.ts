/** Normalize user-entered Indian numbers to stored digits (typically last 10 digits). */
export function normalizeIndianPhoneInput(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("91")) {
    return digits.slice(-10);
  }
  if (digits.length >= 11 && digits.startsWith("0")) {
    return digits.slice(-10);
  }
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits;
}

/** Display helper for MVP: prefers +91 formatting when we have exactly 10 digits. */
export function formatIndianPhoneForDisplay(storedDigits: string): string {
  const digits = storedDigits.replace(/\D/g, "");
  if (/^\d{10}$/.test(digits)) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length > 0) {
    return `+91 ${digits}`;
  }
  return "";
}
