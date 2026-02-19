import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services';
import type { AuthLoginBody, AuthLoginResponse, AuthorizeUrlResponse } from '@/types';
import { TokenService } from '../client';

// Query Keys
export const authKeys = {
    all: ['auth'] as const,
    authorizeUrl: () => [...authKeys.all, 'authorizeUrl'] as const,
};

/**
 * Hook to get OAuth authorization URL
 */
export function useAuthorizeUrl() {
    return useMutation<AuthorizeUrlResponse, Error>({
        mutationFn: authService.authorizeUrl,
    });
}

/**
 * Hook for login mutation
 */
export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation<AuthLoginResponse, Error, AuthLoginBody>({
        mutationFn: authService.authLogin,
        onSuccess: (data) => {
            if (data.access) {
                TokenService.setTokens(data.access, data.refresh);
                // Invalidate user-related queries after login
                queryClient.invalidateQueries({ queryKey: ['user'] });
            }
        },
    });
}

/**
 * Hook for logout
 */
export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation<void, Error>({
        mutationFn: async () => {
            TokenService.clearTokens();
        },
        onSuccess: () => {
            // Clear all queries on logout
            queryClient.clear();
        },
    });
}
