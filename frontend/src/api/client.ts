import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

client.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.detail || "Something went wrong";
    console.error("[API Error]", message);
    return Promise.reject(new Error(message));
  }
);

export default client;