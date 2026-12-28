import { api } from "../api/axios";

export const couponService = {
    applyCoupon: async (code: string) => {
        try {
            const response = await api.post("/coupon/apply", { code });
            return response.data;
        } catch (err: any) {
            throw new Error(err.response?.data?.message );
        }
    }
};
