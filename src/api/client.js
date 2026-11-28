
import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every API request
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize API errors
client.interceptors.response.use(
  (res) => res,
  (err) => {
    const apiError = err.response?.data?.error;

    err.userMessage =
      apiError?.message ||
      err.response?.data?.message ||
      "Could not reach the server. Check your connection and try again.";

    err.fieldErrors = Array.isArray(apiError?.details)
      ? Object.fromEntries(
          apiError.details.map((d) => [d.field, d.message])
        )
      : {};

    return Promise.reject(err);
  }
);

export default client;
