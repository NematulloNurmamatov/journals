import { DOI_URI, ROI_URI } from "@/constants/envUrl";

/** Standart DOI hal qiluvchisi — `NEXT_PUBLIC_DOI_URI` berilmaganda ishlatiladi. */
const DOI_FALLBACK = "https://doi.org/";

const isAbsoluteUrl = (value: string): boolean => /^https?:\/\//i.test(value);

/** Bazaviy URL va kodni qo'shadi, ikkilangan `/` bo'lmasligini ta'minlaydi. */
const joinUrl = (base: string, code: string): string => {
  const cleanBase = (base || "").replace(/\/+$/, "");
  const cleanCode = code.replace(/^\/+/, "");
  return cleanBase ? `${cleanBase}/${cleanCode}` : cleanCode;
};

/**
 * DOI uchun to'liq havola quradi.
 *
 * - API allaqachon to'liq URL qaytarsa — o'zgartirmasdan qaytaradi.
 * - Aks holda `NEXT_PUBLIC_DOI_URI` bazasiga qo'shadi.
 *
 * Bo'sh/yo'q qiymat uchun `''` qaytaradi.
 */
export const buildDoiUrl = (doi?: string | null): string => {
  const trimmed = doi?.trim();
  if (!trimmed) {
    return "";
  }
  return isAbsoluteUrl(trimmed) ? trimmed : joinUrl(DOI_URI || DOI_FALLBACK, trimmed);
};

/** ROI uchun to'liq havola quradi — qoidalar DOI bilan bir xil, bazasi `NEXT_PUBLIC_ROI_URI`. */
export const buildRoiUrl = (roi?: string | null): string => {
  const trimmed = roi?.trim();
  if (!trimmed) {
    return "";
  }
  return isAbsoluteUrl(trimmed) ? trimmed : joinUrl(ROI_URI ?? "", trimmed);
};
