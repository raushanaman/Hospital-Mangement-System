
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

axiosInstance.interceptors.request.use(
    (config) => {

        // Public APIs: no authentication required
        const publicRoutes = [
            "/auth/register",
            "/auth/login"
        ];

       const isPublicRoute = publicRoutes.some(
             (route) => config.url?.includes(route)
         );

        if (!isPublicRoute) {
            const token = localStorage.getItem("token");

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosInstance;
