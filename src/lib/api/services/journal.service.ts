import apiClient from "@/lib/api/client";
import { GLOBAL_JOURNAL_ID } from "@/constants";
import {
  JournalDetailResponse,
  JournalDetail,
  ChiefEditorResponse,
  JournalRatingListResponse,
  JournalRatingCreatePayload,
  JournalRatingStatsResponse,
  ReviewerResponse,
  EditorialBoardListResponse,
} from "@/types";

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

let cachedJournalResponse: JournalDetailResponse | null = null;

export const journalService = {
  getJournalDetail: async (): Promise<JournalDetailResponse> => {
    let finalResponse: JournalDetailResponse | null = null;

    // 1. Try to get config from memory or localStorage
    if (cachedJournalResponse) {
      finalResponse = { ...cachedJournalResponse };
    } else if (typeof window !== "undefined") {
      const saved = localStorage.getItem("journal_config");
      if (saved) {
        try {
          finalResponse = JSON.parse(saved);
          cachedJournalResponse = { ...finalResponse! };
        } catch (e) {
          console.error("Failed to parse cached journal config", e);
        }
      }
    }

    // 2. If no config, fetch it
    if (!finalResponse) {
      const isNotProduction =
        process.env.NODE_ENV !== "production" ||
        (typeof window !== "undefined" &&
          (window.location.hostname === "localhost" ||
            window.location.hostname === "127.0.0.1" ||
            window.location.hostname.includes("ngrok-free.app")));

      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const params = isNotProduction ? { journal_id: GLOBAL_JOURNAL_ID } : { website_url: origin };

      const response = await apiClient.get<JournalDetailResponse>(urls.journalConfig, { params });
      finalResponse = response.data;

      // Initial cache for config
      if (finalResponse?.data) {
        cachedJournalResponse = { ...finalResponse };
        if (typeof window !== "undefined") {
          localStorage.setItem("journal_config", JSON.stringify(finalResponse));
          localStorage.setItem("journal_id", String(finalResponse.data.journal_id));
        }
      }
    }

    // 3. ALWAYS fetch the detailed journal data using the id (as requested)
    if (finalResponse?.data?.journal_id) {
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

          // Update cache with fresh journal details too
          cachedJournalResponse = { ...finalResponse };
          if (typeof window !== "undefined") {
            localStorage.setItem("journal_config", JSON.stringify(finalResponse));
          }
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
