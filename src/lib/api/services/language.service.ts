import apiClient from '@/lib/api/client';
import { LanguageListResponse } from '@/types';

const urls = {
    list: '/language/list',
};

export const languageService = {
    getLanguages: async (): Promise<LanguageListResponse> => {
        const response = await apiClient.get<LanguageListResponse>(urls.list);
        return response.data;
    },
};
