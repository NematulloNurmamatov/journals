import apiClient from '@/lib/api/client';
import { UserProfileResponse } from '@/types/user-type';

const urls = {
    getProfile: '/user/profile',
};

export const userService = {
    getProfile: async (): Promise<UserProfileResponse> => {
        const response = await apiClient.get<UserProfileResponse>(urls.getProfile);
        return response.data;
    }
};
