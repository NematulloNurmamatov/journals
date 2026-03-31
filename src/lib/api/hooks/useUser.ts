"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services";
import type { UserProfileResponse } from "@/types";

export const userKeys = {
  all: ["user"] as const,
  profile: () => [...userKeys.all, "profile"] as const,
};

export function useUserProfile() {
  return useQuery<UserProfileResponse, Error>({
    queryKey: userKeys.profile(),
    queryFn: () => userService.getProfile(),
    retry: false,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: any) => userService.updateProfile(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile() });
    },
  });
}
