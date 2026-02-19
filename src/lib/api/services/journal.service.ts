import apiClient from '@/lib/api/client';
import { JournalDetailResponse, ChiefEditorResponse, JournalRequirementResponse } from '@/types';

const urls = {
    journalDetail: (id: number | string) => `/journal/detail/${id}`,
    chiefEditor: (id: number | string) => `/chief-editor/${id}`,
    journalRequirements: (journalId: number) =>
        `/journal/${journalId}/requirements`,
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
        const response = await apiClient.get<JournalRequirementResponse>(urls.journalRequirements(journalId));
        return response.data;
    }

};
