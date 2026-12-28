import { api } from "../api/axios";

export const cartService = {
    getCart: async () => {
        try {
            const response = await api.get("/cart");
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to fetch cart");
        }
    },

    addToCart: async (payload: { bookId: number; quantity: number }) => {
        try {
            const response = await api.post("/cart/items", payload);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to add item to cart");
        }
    },

    updateCartItem: async (cartItemId: number, quantity: number) => {
        try {
            const response = await api.put(`/cart/items/${cartItemId}`, { quantity });
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to update cart item");
        }
    },

    deleteCartItem: async (cartItemId: number) => {
        try {
            const response = await api.delete(`/cart/items/${cartItemId}`);
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to remove item from cart");
        }
    },
    clearCart: async () => {
        try {
            const response = await api.delete("/cart");
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message || "Failed to clear cart");
        }
    }
};
