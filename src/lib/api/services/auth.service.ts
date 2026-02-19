import apiClient from '@/lib/api/client';
import { AuthLoginBody, AuthLoginResponse, AuthorizeUrlResponse } from '@/types';

const urls = {
    authorizeUrl: '/auth/oauth/authorize/url',
    authLogin: '/auth/oauth/login',
};

const REDIRECT_URL = process.env.NEXT_PUBLIC_REDIRECT_URL || (typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : '');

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
