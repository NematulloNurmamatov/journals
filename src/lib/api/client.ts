import axios, {
    AxiosError,
    AxiosInstance,
    AxiosRequestConfig,
    InternalAxiosRequestConfig,
} from 'axios';
import { TokenService } from '@/utils';

// Next.js environment variables
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

// Axios instance
const apiClient: AxiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000,
});

// Request interceptor - attach token
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = TokenService.getToken();
        if (token && !config.headers['Authorization']) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - handle errors & token refresh
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        // Skip refresh for refresh-token endpoint
        if (originalRequest?.url?.includes('/auth/refresh-token')) {
            return Promise.reject(error);
        }

        // Handle 401 - try to refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = TokenService.getRefreshToken();
                if (!refreshToken) {
                    TokenService.clearTokens();
                    window.location.href = '/';
                    return Promise.reject(error);
                }

                // Call refresh endpoint
                const response = await axios.get(
                    `${API_URL}/auth/refresh-token?refresh_token=${refreshToken}`
                );

                const { access, refresh } = response.data?.data || response.data || {};

                if (access) {
                    TokenService.setTokens(access, refresh || refreshToken);

                    // Retry original request
                    if (originalRequest.headers) {
                        originalRequest.headers['Authorization'] = `Bearer ${access}`;
                    }
                    return apiClient(originalRequest);
                }
            } catch (refreshError) {
                TokenService.clearTokens();
                window.location.href = '/';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export { TokenService, apiClient };
export default apiClient;
