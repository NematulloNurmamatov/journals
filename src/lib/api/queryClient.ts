import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Data will be considered stale after 5 minutes
            staleTime: 5 * 60 * 1000,
            // Cache will be garbage collected after 30 minutes
            gcTime: 30 * 60 * 1000,
            // Retry failed requests 3 times
            retry: 3,
            // Don't refetch on window focus in development
            refetchOnWindowFocus: process.env.NODE_ENV === 'production',
        },
        mutations: {
            // Retry mutations once
            retry: 1,
        },
    },
});

export default queryClient;
