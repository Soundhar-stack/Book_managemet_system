import { api } from "../api/axios";

export const authorService = {
    getAuthors: async () => {
        try {
            const response = await api.get("/authors");
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to fetch authors");
        }
    },

    createAuthor: async (authorData: { name: string }) => {
        try {
            const response = await api.post("/authors", authorData);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to create author");
        }
    },
    deleteAuthor: async (id: number) => {
        try {
            await api.delete(`/authors/${id}`);
            return id;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to delete author");
        }
    },
};
