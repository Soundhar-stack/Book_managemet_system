import { api } from "../api/axios";

export const authService = {
    login: async (credentials: { email: string; password: string }) => {
        try {
            const response = await api.post("/login", credentials);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Login failed");
        }
    }
};
