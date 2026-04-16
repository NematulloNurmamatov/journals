import apiClient from "@/lib/api/client";
import { GLOBAL_JOURNAL_ID } from "@/constants";
import {
  JournalDetailResponse,
  ChiefEditorResponse,
  JournalRequirementResponse,
  JournalRatingListResponse,
  JournalRatingCreatePayload,
  JournalRatingStatsResponse,
} from "@/types";

const urls = {
  journalConfig: "/journal-config",
  journalDetail: (id: number | string) => `/journal/detail/${id}`,
  chiefEditor: (id: number | string) => `/chief-editor/${id}`,
  journalRequirements: (journalId: number) => `/journal/${journalId}/requirements`,
  journalRatings: (journalId: number) => `/journal-rating/list/${journalId}`,
  journalRatingStats: (journalId: number) => `/journal-rating/stats/${journalId}`,
  createJournalRating: "/journal-rating/create",
  deleteJournalRating: (id: number) => `/journal-rating/${id}`,
};

export const journalService = {
  getJournalDetail: async (): Promise<JournalDetailResponse> => {
    const isNotProduction =
      process.env.NODE_ENV !== "production" ||
      (typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1" ||
          window.location.hostname.includes("ngrok-free.app")));

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    // const cleanUrl = origin.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split(/[?#]/)[0];

    const params = isNotProduction ? { journal_id: GLOBAL_JOURNAL_ID } : { website_url: origin };

    const response = await apiClient.get<JournalDetailResponse>(urls.journalConfig, { params });

    // After getting the config, fetch the detailed journal data using the id
    if (response.data?.data?.journal_id) {
      try {
        const detailResponse = await apiClient.get(
          urls.journalDetail(response.data.data.journal_id),
        );
        if (detailResponse.data?.data) {
          response.data.data.journal = detailResponse.data.data;
        }
      } catch (error) {
        console.error("Failed to fetch journal detail:", error);
      }
    }

    return response.data;
  },
  getChiefEditor: async (id: number | string): Promise<ChiefEditorResponse> => {
    const response = await apiClient.get<ChiefEditorResponse>(urls.chiefEditor(id));
    return response.data;
  },
  getJournalRequirements: async (journalId: number): Promise<JournalRequirementResponse> => {
    const response = await apiClient.get<JournalRequirementResponse>(
      urls.journalRequirements(journalId),
    );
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
};
