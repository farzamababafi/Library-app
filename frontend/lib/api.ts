// lib/axiosClient.ts
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8000/api",
});
let isRefreshing = false;
let refreshPromise: Promise<string> | null = null; // holds the ongoing refresh Promise

// Add access token to every request
axiosClient.interceptors.request.use(
  async (req) => {
    try {
      const response = await axios.get("/api/getaccesstoken");

      if (response.status === 200) {
        const token = response.data.accessToken;

        if (token) {
          req.headers.Authorization = `Bearer ${token}`;
        } else {
          console.warn("No access token found in response.");
        }
      } else {
        console.warn("Token request failed with status:", response.status);
      }
    } catch (err) {
      console.error("Error fetching access token from Next.js:", err);
    }

    return req;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response, // pass through successful responses

  async (error) => {
    const originalRequest = error.config;

    // If unauthorized and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;

        // Start refresh and store the Promise
        refreshPromise = axios
          .post("/api/getnewaccesstoken")
          .then((res) => {
            const newToken = res.data.accessToken;
            axiosClient.defaults.headers.common[
              "Authorization"
            ] = `Bearer ${newToken}`;
            isRefreshing = false;
            return newToken;
          })
          .catch(async (err) => {
            isRefreshing = false;
            return axios.post("/api/logout").then(() => {
              // Optional: redirect or clear cookies
              if (typeof window !== "undefined") {
                window.location.href = "/signin";
              }
              return err;
            });
          });
      }

      try {
        const newToken = await refreshPromise;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return axiosClient(originalRequest); // retry the failed request
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);
export default axiosClient;
