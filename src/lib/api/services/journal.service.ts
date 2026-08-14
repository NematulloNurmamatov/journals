import apiClient from "@/lib/api/client";
import { GLOBAL_JOURNAL_ID } from "@/constants";
import {
  JournalDetailResponse,
  JournalConfigNotFoundResponse,
  JournalDetail,
  ChiefEditorResponse,
  JournalRatingListResponse,
  JournalRatingCreatePayload,
  JournalRatingStatsResponse,
  ReviewerResponse,
  EditorialBoardListResponse,
} from "@/types";

export class JournalSubscriptionExpiredError extends Error {
  constructor(public readonly hostname: string) {
    super("Journal subscription expired");
    this.name = "JournalSubscriptionExpiredError";
  }
}

const urls = {
  journalConfig: "/journal-config",
  journalDetail: (id: number | string) => `/journal/detail/${id}`,
  chiefEditor: (id: number | string) => `/chief-editor/${id}`,
  secretary: (id: number | string) => `/secretary/${id}`,
  journalRatings: (journalId: number) => `/journal-rating/list/${journalId}`,
  journalRatingStats: (journalId: number) => `/journal-rating/stats/${journalId}`,
  createJournalRating: "/journal-rating/create",
  deleteJournalRating: (id: number) => `/journal-rating/${id}`,
  reviewers: (id: number | string) => `/journal/${id}/reviewers`,
  editorialBoard: (id: number | string) => `/journal-editorial/${id}/list`,
};

const JOURNAL_CONFIG_KEY = "journal_config";
const JOURNAL_CONFIG_AT_KEY = "journal_config_at";
const JOURNAL_ID_KEY = "journal_id";

/**
 * Tarmoq uzilganda eski konfigga qancha vaqt tayanamiz.
 *
 * Bu fallback qisqa uzilishdan omon qolish uchun — u soniyalar/daqiqalar
 * masalasi. Cheklovsiz qoldirilsa, obunasi tugagan sayt eski nusxa hisobiga
 * cheksiz ochilib turaveradi.
 */
const STALE_CONFIG_TTL_MS = 60 * 60 * 1000;

let cachedJournalResponse: JournalDetailResponse | null = null;

/** Obuna tugagani aniqlanganda chaqiriladi — eski konfig hech qayerda qolmasligi kerak. */
function clearJournalConfigCache(): void {
  cachedJournalResponse = null;
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(JOURNAL_CONFIG_KEY);
  localStorage.removeItem(JOURNAL_CONFIG_AT_KEY);
  localStorage.removeItem(JOURNAL_ID_KEY);
}

function storeJournalConfig(response: JournalDetailResponse): void {
  cachedJournalResponse = { ...response };
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(JOURNAL_CONFIG_KEY, JSON.stringify(response));
  localStorage.setItem(JOURNAL_CONFIG_AT_KEY, String(Date.now()));
  localStorage.setItem(JOURNAL_ID_KEY, String(response.data.journal_id));
}

/** Saqlangan konfig hali TTL ichidami. Vaqt belgisi yo'q bo'lsa — eskirgan deb hisoblaymiz. */
function readFreshStoredConfig(): JournalDetailResponse | null {
  if (typeof window === "undefined") {
    return null;
  }
  const saved = localStorage.getItem(JOURNAL_CONFIG_KEY);
  if (!saved) {
    return null;
  }
  const savedAt = Number(localStorage.getItem(JOURNAL_CONFIG_AT_KEY));
  if (!savedAt || Date.now() - savedAt > STALE_CONFIG_TTL_MS) {
    clearJournalConfigCache();
    return null;
  }
  try {
    return JSON.parse(saved) as JournalDetailResponse;
  } catch (e) {
    console.error("Failed to parse cached journal config", e);
    clearJournalConfigCache();
    return null;
  }
}

const currentHostname = (): string =>
  typeof window !== "undefined" ? window.location.hostname : "";

export const journalService = {
  getJournalDetail: async (): Promise<JournalDetailResponse> => {
    let finalResponse: JournalDetailResponse | null = null;

    const isNotProduction =
      process.env.NODE_ENV !== "production" ||
      (typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1" ||
          window.location.hostname.includes("ngrok-free.app")));

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const params = isNotProduction ? { journal_id: GLOBAL_JOURNAL_ID } : { website_url: origin };

    try {
      const response = await apiClient.get<JournalDetailResponse | JournalConfigNotFoundResponse>(
        urls.journalConfig,
        { params },
      );
      const rawResponse = response.data;

      // Konfig umuman topilmadi (domen ulanmagan yoki o'chirilgan).
      if ("code" in rawResponse && rawResponse.code === 4004) {
        clearJournalConfigCache();
        throw new JournalSubscriptionExpiredError(currentHostname());
      }

      finalResponse = rawResponse as JournalDetailResponse;

      // Obuna tugagani shu bayroq bilan bildiriladi: javob oddiy 200 va to'liq
      // ma'lumot bilan keladi, faqat `is_active` false bo'ladi. Tekshiruv
      // saqlashdan OLDIN turishi shart — aks holda o'chirilgan journal konfigi
      // keshga tushib, keyingi tarmoq uzilishida saytni qayta ochib yuboradi.
      if (finalResponse?.data?.is_active === false) {
        clearJournalConfigCache();
        throw new JournalSubscriptionExpiredError(currentHostname());
      }

      if (finalResponse?.data) {
        storeJournalConfig(finalResponse);
      }
    } catch (error) {
      if (error instanceof JournalSubscriptionExpiredError) {
        throw error;
      }

      // Tarmoq yoki boshqa nosozlik — foydalanuvchini bo'sh ekran bilan
      // qoldirmaslik uchun yaqinda saqlangan konfigga tayanamiz. Faqat TTL
      // ichidagisiga: undan eskisi ishlatilsa, obunasi tugagan sayt eski nusxa
      // hisobiga cheksiz ochilib turadi.
      if (cachedJournalResponse) {
        finalResponse = { ...cachedJournalResponse };
      } else {
        const stored = readFreshStoredConfig();
        if (stored) {
          finalResponse = stored;
          cachedJournalResponse = { ...stored };
        }
      }

      if (!finalResponse) {
        throw error;
      }
    }

    // Jurnal ma'lumotini faqat hali yo'q bo'lsa olamiz.
    //
    // Ilgari bu har safar so'ralardi ("ALWAYS fetch"), lekin
    // `GET /journal/detail/:id` backendda ko'rish deb hisoblanadi va bu so'rov
    // konfig oqimining ichida — ya'ni har sahifa yuklanishida jurnalning
    // ko'rishlar soni oshib borardi. Konfig obunani tekshirish uchun
    // kerakligicha tez-tez yangilanaveradi; jurnal ma'lumoti esa keshdan
    // qayta ishlatiladi.
    const alreadyHasJournal =
      finalResponse?.data?.journal != null &&
      cachedJournalResponse?.data?.journal_id === finalResponse?.data?.journal_id;

    if (finalResponse?.data?.journal_id && !alreadyHasJournal) {
      try {
        const detailResponse = await apiClient.get(
          urls.journalDetail(finalResponse.data.journal_id),
        );
        if (detailResponse.data?.data) {
          finalResponse = {
            ...finalResponse!,
            data: {
              ...finalResponse!.data,
              journal: detailResponse.data.data,
            },
          };

          // Kesh yangi jurnal ma'lumoti bilan ham yangilanadi — vaqt belgisi
          // birga yozilishi uchun o'sha yordamchi orqali.
          storeJournalConfig(finalResponse);
        }
      } catch (error) {
        console.error("Failed to fetch journal detail:", error);
      }
    }

    return finalResponse!;
  },
  getChiefEditor: async (id: number | string): Promise<ChiefEditorResponse> => {
    const response = await apiClient.get<ChiefEditorResponse>(urls.chiefEditor(id));
    return response.data;
  },
  getSecretary: async (id: number | string): Promise<ChiefEditorResponse> => {
    const response = await apiClient.get<ChiefEditorResponse>(urls.secretary(id));
    return response.data;
  },
  getJournalRatings: async (
    journalId: number,
    params?: { page?: number; page_size?: number; ordering?: string },
  ): Promise<JournalRatingListResponse> => {
    const response = await apiClient.get<JournalRatingListResponse>(
      urls.journalRatings(journalId),
      {
        params,
      },
    );
    return response.data;
  },
  getJournalRatingStats: async (journalId: number): Promise<JournalRatingStatsResponse> => {
    const response = await apiClient.get<JournalRatingStatsResponse>(
      urls.journalRatingStats(journalId),
    );
    return response.data;
  },
  createJournalRating: async (payload: JournalRatingCreatePayload) => {
    const response = await apiClient.post(urls.createJournalRating, payload);
    return response.data;
  },
  deleteJournalRating: async (id: number) => {
    const response = await apiClient.delete(urls.deleteJournalRating(id));
    return response.data;
  },
  getReviewers: async (id: number | string): Promise<ReviewerResponse> => {
    const response = await apiClient.get<ReviewerResponse>(urls.reviewers(id));
    return response.data;
  },

  getJournalById: async (id: number | string): Promise<{ data: JournalDetail }> => {
    const response = await apiClient.get<{ data: JournalDetail }>(urls.journalDetail(id));
    return response.data;
  },

  getEditorialBoard: async (
    id: number | string,
    params?: { page?: number; page_size?: number },
  ): Promise<EditorialBoardListResponse> => {
    const response = await apiClient.get<EditorialBoardListResponse>(urls.editorialBoard(id), {
      params,
    });
    return response.data;
  },
};
