import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { couponService } from "../../services/couponService";
import type { Coupon } from "../../type/couponType";


interface CouponState {
    coupon: Coupon | null;
    discountAmount: number;
    loading: boolean;
    error: string | null;
    message: string | null;
}

const initialState: CouponState = {
    coupon: null,
    discountAmount: 0,
    loading: false,
    error: null,
    message: null,
};

export const applyCoupon = createAsyncThunk("coupon/applyCoupon",async (code: string, { rejectWithValue }) => {
        try {
            const data = await couponService.applyCoupon(code);
            return data;
        } catch (error: any) {
            return rejectWithValue(error.message );
        }
    }
);

const couponSlice = createSlice({
    name: "coupon",
    initialState,
    reducers: {
        clearCoupon: (state) => {
            state.coupon = null;
            state.discountAmount = 0;
            state.error = null;
            state.message = null;
        },
        
    },
    extraReducers: (builder) => {
        builder
            .addCase(applyCoupon.pending, (state) => {
                state.loading = true;
                state.error = null;
               state.message=null
            })
            .addCase(applyCoupon.fulfilled, (state, action) => {
                state.loading = false;
                state.coupon = action.payload.coupon || action.payload;
                state.message = action.payload.message;
                state.error = null;
            })
            .addCase(applyCoupon.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.coupon = null;
                state.discountAmount = 0;
            });
    }
});

export const { clearCoupon } = couponSlice.actions;
export default couponSlice.reducer;