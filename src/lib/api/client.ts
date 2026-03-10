import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import { TokenService } from "@/utils";

// Next.js environment variables
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

// Axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

// Request interceptor - attach token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = TokenService.getToken();

    // Prevent making a request to user profile if there is no token
    if (!token && config.url?.includes("/user/profile")) {
      return Promise.reject(new axios.Cancel("No token provided for profile request"));
    }

    if (token && !config.headers["Authorization"]) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

let isRefreshing = false;
let failedQueue: Array<{ resolve: (value?: unknown) => void; reject: (reason?: any) => void }> = [];

const processQueue = (error: AxiosError | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Response interceptor - handle errors & token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Skip refresh for refresh-token endpoint
    if (originalRequest?.url?.includes("/auth/refresh-token")) {
      return Promise.reject(error);
    }

    // Handle 401 - try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers["Authorization"] = `Bearer ${token}`;
            }
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = TokenService.getRefreshToken();
        if (!refreshToken) {
          TokenService.clearTokens();
          isRefreshing = false;
          if (typeof window !== "undefined" && window.location.pathname !== "/") {
            window.location.href = "/";
          }
          return Promise.reject(error);
        }

        // Call refresh endpoint
        const response = await axios.get(
          `${API_URL}/auth/refresh-token?refresh_token=${refreshToken}`,
        );

        const { access, refresh } = response.data?.data || response.data || {};

        if (access) {
          TokenService.setTokens(access, refresh || refreshToken);

          processQueue(null, access);
          isRefreshing = false;

          // Retry original request
          if (originalRequest.headers) {
            originalRequest.headers["Authorization"] = `Bearer ${access}`;
          }
          return apiClient(originalRequest);
        } else {
          TokenService.clearTokens();
          processQueue(error, null);
          isRefreshing = false;
          if (typeof window !== "undefined" && window.location.pathname !== "/") {
            window.location.href = "/";
          }
          return Promise.reject(error);
        }
      } catch (refreshError) {
        TokenService.clearTokens();
        processQueue(refreshError as AxiosError, null);
        isRefreshing = false;
        if (typeof window !== "undefined" && window.location.pathname !== "/") {
          window.location.href = "/";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export { TokenService, apiClient };
export default apiClient;
