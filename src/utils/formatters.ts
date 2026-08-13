import { LocalizedString } from "@/types";

/**
 * Format phone number to: +998 (XX) XXX-XX-XX
 * @param value - raw phone number (e.g., "998901234567" or "+998901234567")
 * @returns formatted phone number (e.g., "+998 (90) 123-45-67")
 */
export const formatPhoneNumber = (value: string): string => {
  if (!value) return "";

  // Extract only digits
  const cleaned = value.replace(/\D/g, "");

  // Add 998 if not present
  const withCountryCode = cleaned.startsWith("998") ? cleaned : `998${cleaned}`;

  // Format: +998 (XX) XXX-XX-XX
  if (withCountryCode.length === 12) {
    return `+${withCountryCode.slice(0, 3)} (${withCountryCode.slice(3, 5)}) ${withCountryCode.slice(5, 8)}-${withCountryCode.slice(8, 10)}-${withCountryCode.slice(10, 12)}`;
  }

  // Return original value if not complete
  return value;
};

/**
 * Format TIN (Taxpayer Identification Number) to: XXX XXX XXX (9 digits)
 * @param value - raw TIN number (e.g., "123456789")
 * @returns formatted TIN (e.g., "123 456 789")
 */
export const formatTIN = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 9);

  if (digits.length === 0) return "";

  let formatted = digits.slice(0, 3);
  if (digits.length > 3) {
    formatted += " " + digits.slice(3, 6);
  }
  if (digits.length > 6) {
    formatted += " " + digits.slice(6, 9);
  }

  return formatted;
};

/**
 * Format a number as currency with space-separated thousands (e.g. 10000 -> "10 000")
 */
export const formatPrice = (value: number | string | null | undefined): string => {
  if (value === null || value === undefined) return "";

  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "";

  return num.toLocaleString("uz-UZ", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

/**
 * Format currency with symbol
 */
export const formatCurrency = (
  value: number | string | null | undefined,
  currency: string = "UZS",
): string => {
  if (value === null || value === undefined) return "";

  const formatted = formatPrice(value);
  return `${formatted} ${currency}`;
};

/**
 * Format percentage with 2 decimal places (e.g. 88.88 -> "88.88%")
 */
export const formatPercentage = (value: number | null | undefined): string => {
  if (value === null || value === undefined) return "";
  return `${value.toFixed(2)}%`;
};

/**
 * Format file size to human readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

/**
 * Familiya + ism + eng ko'pi bilan ikki so'zli sharif ("OTABEK O'G'LI").
 */
export const MAX_FULL_NAME_WORDS = 4;

/**
 * Normalise the "full name" registration field as it is typed: collapses runs
 * of whitespace, forbids a leading space, caps the word count and upper-cases
 * the result to match how Science ID stores names.
 *
 * A word past the limit is never accepted rather than silently trimmed on
 * submit, so the user sees the limit immediately.
 */
export const formatFullNameInput = (value: string): string => {
  const collapsed = value.replace(/\s+/g, " ").replace(/^\s/, "");
  if (!collapsed) return "";

  const endsWithSpace = collapsed.endsWith(" ");
  const words = collapsed.trim().split(" ").filter(Boolean).slice(0, MAX_FULL_NAME_WORDS);

  // Keep the space just typed only while another word may still follow.
  const keepTrailingSpace = endsWithSpace && words.length < MAX_FULL_NAME_WORDS;

  return words.join(" ").toLocaleUpperCase() + (keepTrailingSpace ? " " : "");
};

/**
 * Format number with leading zeros
 */
export const padNumber = (num: number, length: number = 2): string => {
  return num.toString().padStart(length, "0");
};

/**
 * Get content from LocalizedString with fallback
 */
export const getLocalizedContent = (
  obj: Partial<LocalizedString> | null | undefined,
  currentLocale: string,
  fallback: string = "",
): string => {
  if (!obj) return fallback;
  const localeKey = currentLocale as keyof LocalizedString;
  return obj[localeKey] || obj.uz || obj.ru || obj.en || fallback;
};
