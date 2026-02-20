import apiClient from '@/lib/api/client';
import { AuthLoginBody, AuthLoginResponse, AuthorizeUrlResponse } from '@/types';
import { REDIRECT_URL_JOURNAL } from '@/constants';

const urls = {
    authorizeUrl: '/auth/oauth/authorize/url',
    authLogin: '/auth/oauth/login',
};

const MAIN_URL = typeof window !== 'undefined' ? window.location.origin.replace(/^https?:\/\//, '') : '';

const REDIRECT_URL = `${REDIRECT_URL_JOURNAL}/oauth/${MAIN_URL}`;

export const authService = {
    authorizeUrl: async (): Promise<AuthorizeUrlResponse> => {
        const response = await apiClient.post<AuthorizeUrlResponse>(urls.authorizeUrl, {
            redirect_url: REDIRECT_URL
        });
        return response.data;
    },

    authLogin: async (data: AuthLoginBody): Promise<AuthLoginResponse> => {
        const response = await apiClient.post<AuthLoginResponse>(urls.authLogin, data);
        return response.data;
    }
};