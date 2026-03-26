/**
 * Science ID (O'zbekiston) - format va validatsiya
 *
 * Format: XXX-XXXX-XXXX
 * - 1-harf: Ta'lim darajasi (O, P, B, M, F, D)
 * - 2-3 harflar: Viloyat/kod (AN, BX, SN, ...)
 * - 1-2 raqamlar: 01-12 (oy)
 * - 3-4 raqamlar: >= 24 (yil)
 * - keyingi 4 raqam: ketma-ket raqam
 */

export const EDUCATION_CODES = {
  O: "O\u02BBrta yoki o\u02BBrta maxsus",
  P: "Professional ta\u02BBLim",
  B: "Bakalavr",
  M: "Magistr",
  F: "Falsafa doktori",
  D: "Fan Doktori",
} as const;

export const REGION_CODES = [
  "AN",
  "BX",
  "FR",
  "JZ",
  "XR",
  "NM",
  "NV",
  "QD",
  "QR",
  "SN",
  "SR",
  "SD",
  "TV",
  "TN",
  "FC",
] as const;

const VALID_FIRST_LETTERS = Object.keys(EDUCATION_CODES) as (keyof typeof EDUCATION_CODES)[];
const REGION_SET = new Set(REGION_CODES);

const REGION_FIRST_CHARS = new Set(REGION_CODES.map((code) => code[0]));

const REGION_SECOND_CHARS: Record<string, Set<string>> = {};
for (const code of REGION_CODES) {
  const first = code[0];
  if (!REGION_SECOND_CHARS[first]) REGION_SECOND_CHARS[first] = new Set();
  REGION_SECOND_CHARS[first].add(code[1]);
}

export const SCIENCE_ID_UZ_REGEX = /^[OPBMFD][A-Z]{2}-\d{4}-\d{4}$/;

/** Science ID ni formatlash (maska): XXX-XXXX-XXXX */
export const formatScienceIdUz = (value: string): string => {
  const cleaned = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

  let letters = "";
  let numbers = "";

  for (const c of cleaned) {
    if (letters.length < 3) {
      if (letters.length === 0) {
        if (VALID_FIRST_LETTERS.includes(c as keyof typeof EDUCATION_CODES)) letters += c;
      } else if (letters.length === 1) {
        if (REGION_FIRST_CHARS.has(c)) letters += c;
      } else {
        const allowed = REGION_SECOND_CHARS[letters[1]];
        if (allowed?.has(c)) letters += c;
      }
    } else if (numbers.length < 8 && /\d/.test(c)) {
      const idx = numbers.length;
      if (idx < 4) {
        if (idx === 0) {
          if (c === "0" || c === "1") numbers += c;
        } else if (idx === 1) {
          const first = numbers[0];
          if (first === "0" && c >= "1" && c <= "9") numbers += c;
          else if (first === "1" && (c === "0" || c === "1" || c === "2")) numbers += c;
        } else if (idx === 2) {
          if (c >= "2" && c <= "9") numbers += c;
        } else if (idx === 3) {
          const third = numbers[2];
          if (third === "2") {
            if (c >= "4" && c <= "9") numbers += c;
          } else numbers += c;
        } else {
          numbers += c;
        }
      } else {
        numbers += c;
      }
    }
  }

  let result = letters;
  if (numbers.length > 0) result += "-" + numbers.slice(0, 4);
  if (numbers.length > 4) result += "-" + numbers.slice(4, 8);
  return result;
};

/** Science ID ni validatsiya qilish */
export const validateScienceIdUz = (value: string): { valid: boolean; message?: string } => {
  const trimmed = value.trim();
  if (!trimmed) return { valid: false, message: "Science ID kiriting" };

  if (!SCIENCE_ID_UZ_REGEX.test(trimmed)) {
    return {
      valid: false,
      message: "Science ID formati: BTN-0124-5678 (ta'lim harfi + viloyat + raqamlar)",
    };
  }

  const firstLetter = trimmed[0];
  if (!VALID_FIRST_LETTERS.includes(firstLetter as keyof typeof EDUCATION_CODES)) {
    return { valid: false, message: "Birinchi harf: O, P, B, M, F yoki D bo'lishi kerak" };
  }

  const regionCode = trimmed.slice(1, 3);
  if (!REGION_SET.has(regionCode as (typeof REGION_CODES)[number])) {
    return { valid: false, message: "Viloyat kodi noto'g'ri (masalan: AN, BX, SN, TN)" };
  }

  const firstFourDigits = trimmed.slice(4, 8);
  const firstTwo = firstFourDigits.slice(0, 2);
  const lastTwo = firstFourDigits.slice(2, 4);
  const lastTwoNum = parseInt(lastTwo, 10);

  const validMonths = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
  if (!validMonths.includes(firstTwo)) {
    return { valid: false, message: "Birinchi 2 ta raqam 01-12 orasida bo'lishi kerak (oy)" };
  }
  if (isNaN(lastTwoNum) || lastTwoNum < 24) {
    return { valid: false, message: "Keyingi 2 ta raqam 24 dan kam bo'lmasligi kerak (yil)" };
  }

  return { valid: true };
};
