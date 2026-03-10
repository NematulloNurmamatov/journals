import apiClient from "@/lib/api/client";
import {
  JournalDetailResponse,
  ChiefEditorResponse,
  JournalRequirementResponse,
  JournalRatingListResponse,
  JournalRatingCreatePayload,
} from "@/types";

const urls = {
  journalDetail: (id: number | string) => `/journal/detail/${id}`,
  chiefEditor: (id: number | string) => `/chief-editor/${id}`,
  journalRequirements: (journalId: number) => `/journal/${journalId}/requirements`,
  journalRatings: (journalId: number) => `/journal-rating/list/${journalId}`,
  createJournalRating: "/journal-rating/create",
  deleteJournalRating: (id: number) => `/journal-rating/${id}`,
};

export const journalService = {
  getJournalDetail: async (id: number | string): Promise<JournalDetailResponse> => {
    const response = await apiClient.get<JournalDetailResponse>(urls.journalDetail(id));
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
  createJournalRating: async (payload: JournalRatingCreatePayload) => {
    const response = await apiClient.post(urls.createJournalRating, payload);
    return response.data;
  },
  deleteJournalRating: async (id: number) => {
    const response = await apiClient.delete(urls.deleteJournalRating(id));
    return response.data;
  },
};
