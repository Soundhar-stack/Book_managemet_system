import { api } from "../api/axios";

export const categoryService = {
    getCategories: async () => {
        try {
            const response = await api.get("/categories");
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to fetch categories");
        }
    },

    createCategory: async (categoryData: { name: string }) => {
        try {
            const response = await api.post("/categories", categoryData);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to create category");
        }
    },

    deleteCategory: async (id: number) => {
        try {
            await api.delete(`/categories/${id}`);
            return id;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to delete category");
        }
    },
};



