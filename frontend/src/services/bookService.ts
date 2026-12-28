import { api } from "../api/axios";
import type { CreateBookData } from "../type/bookType";

export const bookService = {
    getBooks: async (page:number,limit:number,search:string) => {
        try {
            const response = await api.get("/books",{params:{page,limit,search}});
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to fetch books");
        }
    },

    getBookById: async (id: number) => {
        try {
            const response = await api.get(`/books/${id}`);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to fetch book");
        }
    },

    createBook: async (bookData: CreateBookData) => {
        try {
            const response = await api.post("/books", bookData);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to create book");
        }
    },

    updateBook: async (id: number, bookData: CreateBookData) => {
        try {
            const response = await api.put(`/books/${id}`, bookData);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to update book");
        }
    },

    updateStock: async (id: number, stock: number) => {
        try {
            const response = await api.put(`/stock/${id}`, { stock });
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to update stock");
        }
    },

    deleteBook: async (id: number) => {
        try {
            const response = await api.delete(`/books/${id}`);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to delete book");
        }
    },
};