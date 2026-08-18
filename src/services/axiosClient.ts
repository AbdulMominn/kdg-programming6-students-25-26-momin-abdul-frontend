import axios from "axios";
import { keycloak } from "../context/SecurityContextProvider";

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

const axiosClient = axios.create({
    baseURL: BACKEND_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

//Attaches Tokens
axiosClient.interceptors.request.use((config) => {
    config.headers = config.headers ?? {};
    if (keycloak?.token) {
        config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
});

// handle errors globally
axiosClient.interceptors.response.use(
    (response) => response, // pass through successful responses
    (error) => {
        console.error("API Error:", error.response?.status, error.response?.data);

        // Customize error message
        const message =
            error.response?.data?.message ||
            error.message ||
            "An unexpected error occurred";

        return Promise.reject(new Error(message));
    }
);

export default axiosClient;