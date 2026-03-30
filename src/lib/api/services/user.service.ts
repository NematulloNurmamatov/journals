import apiClient from "@/lib/api/client";
import { UserProfileResponse } from "@/types/user-type";

const urls = {
  getProfile: "/user/profile",
  updateProfile: "/user/profile/update",
};

export const userService = {
  getProfile: async (): Promise<UserProfileResponse> => {
    const response = await apiClient.get<UserProfileResponse>(urls.getProfile);
    return response.data;
  },

  updateProfile: async (body: any): Promise<any> => {
    const response = await apiClient.patch<any>(urls.updateProfile, body);
    return response.data;
  },
};
