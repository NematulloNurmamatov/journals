"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services";
import type { UserProfileResponse } from "@/types";

// Query Keys
export const userKeys = {
  all: ["user"] as const,
  profile: () => [...userKeys.all, "profile"] as const,
};

/**
 * Hook to get detailed user profile
 */
export function useUserProfile() {
  return useQuery<UserProfileResponse, Error>({
    queryKey: userKeys.profile(),
    queryFn: () => userService.getProfile(),
    retry: false,
  });
}

/**
 * Hook to update user profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: any) => userService.updateProfile(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile() });
    },
  });
}
