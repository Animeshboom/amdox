import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

const getBaseUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (envUrl && !envUrl.includes("localhost:8000") && !envUrl.includes("127.0.0.1:8000")) {
    return envUrl;
  }
  return "http://localhost:3001/api/v1";
};

const BASE_URL = getBaseUrl();

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// ─── Request Interceptor ──────────────────────────────────────
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("amdox_access_token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      const tenantId = localStorage.getItem("amdox_tenant_id");
      if (tenantId) config.headers["X-Tenant-ID"] = tenantId;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      if (
        originalRequest.url?.includes("/auth/refresh") ||
        originalRequest.url?.includes("/auth/login")
      ) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("amdox_access_token");
          localStorage.removeItem("amdox_refresh_token");
          localStorage.removeItem("amdox_user");
          localStorage.removeItem("amdox_tenant_id");
        }
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = typeof window !== "undefined" ? localStorage.getItem("amdox_refresh_token") : null;
      if (!refreshToken) {
        isRefreshing = false;
        if (typeof window !== "undefined") {
          localStorage.removeItem("amdox_access_token");
          localStorage.removeItem("amdox_refresh_token");
          localStorage.removeItem("amdox_user");
          localStorage.removeItem("amdox_tenant_id");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
        const data = response.data.data;
        
        const newAccessToken = data.accessToken;
        const newRefreshToken = data.refreshToken;

        if (typeof window !== "undefined") {
          localStorage.setItem("amdox_access_token", newAccessToken);
          localStorage.setItem("amdox_refresh_token", newRefreshToken);
        }

        processQueue(null, newAccessToken);
        isRefreshing = false;

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        if (typeof window !== "undefined") {
          localStorage.removeItem("amdox_access_token");
          localStorage.removeItem("amdox_refresh_token");
          localStorage.removeItem("amdox_user");
          localStorage.removeItem("amdox_tenant_id");
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
