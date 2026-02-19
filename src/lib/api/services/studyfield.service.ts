import apiClient from '@/lib/api/client';
import { StudyFieldListResponse } from '@/types';

const urls = {
    list: '/studyfield/list',
};

export const studyFieldService = {
    getStudyFields: async (journalId?: number, search?: string): Promise<StudyFieldListResponse> => {
        const response = await apiClient.get<StudyFieldListResponse>(urls.list, {
            params: {
                journal_id: journalId,
                search,
            },
        });
        return response.data;
    },
};
