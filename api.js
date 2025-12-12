import axios from "axios";
import backendUrl from "./backendUrl";

const API = axios.create({
  baseURL: backendUrl,
  withCredentials: false,
});

// Auto-attach token on every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["x-auth-token"] = token;
  }
  return config;
});

export default API;
