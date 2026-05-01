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

// Request interceptor - attach token from memory
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = TokenService.getToken();

    // Prevent making a request to user profile if there is no token
    if (!token && config.url?.includes("/user/profile")) {
      return Promise.reject(new axios.Cancel("No token provided for profile request"));
    }

    // Har doim xotiradagi token bilan yoziladi — 401 dan keyin refresh qilinganda eski Bearer qolmasin
    // Emma /journal-config uchun tokenni yubormaslik kerak
    if (token && !config.url?.includes("/journal-config")) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    if (!token) {
      const anonymousToken = TokenService.getAnonymousToken();
      if (anonymousToken && !config.headers["x-anonymous-token"]) {
        config.headers["x-anonymous-token"] = anonymousToken;
      }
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

// Response interceptor - handle errors & token refresh via httpOnly cookie
apiClient.interceptors.response.use(
  (response) => {
    const anonymousToken = response.headers?.["x-anonymous-token"];
    if (anonymousToken && typeof anonymousToken === "string") {
      TokenService.setAnonymousToken(anonymousToken);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Skip refresh for refresh-token endpoint
    if (originalRequest?.url?.includes("/auth/refresh-token")) {
      return Promise.reject(error);
    }

    // Handle 401 - try to refresh token via httpOnly cookie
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
        // Refresh via Next.js API route (reads httpOnly cookie server-side)
        const newToken = await TokenService.refreshFromCookie();

        if (newToken) {
          processQueue(null, newToken);
          isRefreshing = false;

          if (originalRequest.headers) {
            originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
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
