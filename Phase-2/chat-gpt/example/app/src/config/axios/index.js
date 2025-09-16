import axios from "axios";

const baseURL = import.meta.env.VITE_SERVER_BASE_URL;

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

export default axiosInstance;
