import axios from "axios";

const apiClient = axios.create({
    baseURL: "https://fakestoreapi.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add token later if needed
        // config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message =
            error?.response?.data?.message || "Something went wrong";
        return Promise.reject(message);
    }
);

export default apiClient;
