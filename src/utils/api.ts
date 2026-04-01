import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

/**
 * Example API client configuration
 * This demonstrates how to set up axios with interceptors
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor - add custom headers or modify requests
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add any custom headers or request modifications here
    // Example: config.headers["X-Custom-Header"] = "value";
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle errors globally
    console.error("API Error:", error);
    return Promise.reject(error);
  },
);

export { api };
