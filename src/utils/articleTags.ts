import { Locale } from "@/lib/locale-config";

/**
 * Maqola teglari (kalit so'zlar) — backend ularni tilga ajratib qaytaradi:
 * `{"uz": ["..."], "ru": [...], "en": [...]}`. Eski maqolalarda faqat `uz`
 * kaliti bo'lishi mumkin (migratsiyada barcha teglar o'sha yerga tushgan),
 * ro'yxat endpointi esa umuman `null` qaytaradi — shuning uchun barcha
 * kalitlar ixtiyoriy.
 */
export type ArticleTagsType = {
  uz?: string[] | null;
  ru?: string[] | null;
  en?: string[] | null;
};

/** Yuborish (create/resubmit) payload'i — uchala til ham to'ldirilgan bo'ladi. */
export type ArticleTagsPayload = {
  uz: string[];
  ru: string[];
  en: string[];
};

export const EMPTY_ARTICLE_TAGS: ArticleTagsPayload = {
  uz: [],
  ru: [],
  en: [],
};

const cleanList = (list: string[] | null | undefined): string[] =>
  (list ?? []).map((tag) => tag?.trim()).filter((tag): tag is string => !!tag);

/**
 * Joriy til uchun teglar. Til bo'sh bo'lsa uz → ru → en tartibida qaytadi,
 * shunda faqat bitta tilda tegi bor eski maqolalar ham bo'sh ko'rinmaydi.
 */
export const getTagsByLanguage = (
  tags: ArticleTagsType | null | undefined,
  currentLanguage: Locale,
): string[] => {
  if (!tags) {
    return [];
  }

  const current = cleanList(tags[currentLanguage]);
  if (current.length > 0) {
    return current;
  }

  return (
    [cleanList(tags.uz), cleanList(tags.ru), cleanList(tags.en)].find((list) => list.length > 0) ??
    []
  );
};

/**
 * Barcha tillardagi teglar, takrorlarsiz — SEO kalit so'zlari uchun: qidiruv
 * tizimiga maqolani uchala tilda ham topiladigan qiladi.
 */
export const getAllArticleTags = (tags: ArticleTagsType | null | undefined): string[] => {
  if (!tags) {
    return [];
  }

  const seen = new Set<string>();
  return [...cleanList(tags.uz), ...cleanList(tags.ru), ...cleanList(tags.en)].filter((tag) => {
    const key = tag.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
};

/**
 * Ixtiyoriy shakldagi qiymatni forma kutadigan `{uz, ru, en}` ga keltiradi.
 * Migratsiyagacha yaratilgan maqolalar `string[]` qaytarishi mumkin — ular
 * `uz` ga tushadi, chunki backend migratsiyasi ham shunday qilgan.
 */
export const normalizeArticleTags = (
  tags: ArticleTagsType | string[] | null | undefined,
): ArticleTagsPayload => {
  if (Array.isArray(tags)) {
    return { uz: cleanList(tags), ru: [], en: [] };
  }

  return {
    uz: cleanList(tags?.uz),
    ru: cleanList(tags?.ru),
    en: cleanList(tags?.en),
  };
};
