import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { cartService } from "../../services/cartService";
import type { CartItem } from '../../type/cartType';

interface CartState {
    items: CartItem[];
    loading: boolean;
    error: string | null;
}
const initialState: CartState = {
    items: [],
    loading: false,
    error: null
};

export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { rejectWithValue }) => {
    try {
        return await cartService.getCart();
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async ({ bookId, quantity }: { bookId: number; quantity: number }, { rejectWithValue }) => {
        try {
            return await cartService.addToCart({ bookId, quantity });
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const updateCartItem = createAsyncThunk(
    "cart/updateCartItem",
    async ({ cartItemId, quantity }: { cartItemId: number; quantity: number }, { rejectWithValue }) => {
        try {
            return await cartService.updateCartItem(cartItemId, quantity);
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const deleteCartItem = createAsyncThunk(
    "cart/deleteCartItem",
    async (cartItemId: number, { rejectWithValue }) => {
        try {
            return await cartService.deleteCartItem(cartItemId);
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const clearCart = createAsyncThunk("cart/clearCart", async (_, { rejectWithValue }) => {
    try {
        return await cartService.clearCart();
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        clearCartt:(state)=>{
            state.loading=true;
            state.items=[];
            state.error=null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                if (Array.isArray(action.payload)) {
                    state.items = action.payload;
                } else {
                    state.items = [];
                    state.error =
                        typeof action.payload === "string"
                            ? action.payload
                            : "Failed to load cart";
                }
            })

            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error =action.payload as string });
        builder
            .addCase(addToCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addToCart.fulfilled, (state, action) => {
                state.loading = false;
                const newItem = action.payload;
                if (!Array.isArray(state.items)) {
                    state.items = [];
                }
                if (newItem && typeof newItem === "object" && "cart_item_id" in newItem) {
                    const existingItemIndex = state.items.findIndex(
                        (item) => item.cart_item_id === newItem.cart_item_id
                    );
                    if (existingItemIndex !== -1) {
                        state.items[existingItemIndex] = newItem;
                    } else {
                        state.items.push(newItem);
                    }
                }
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string });

        builder
            .addCase(updateCartItem.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(updateCartItem.fulfilled, (state, action) => {
                state.loading = false;
                if (!Array.isArray(state.items)) {
                    state.items = [];
                    return;
                }
                const index = state.items.findIndex(
                    (item) =>
                        item.cart_item_id ===
                        action.payload?.cart_item_id
                );

                if (index !== -1) {
                    state.items[index] = {
                        ...state.items[index],
                        ...action.payload
                    };
                }
            })

            .addCase(updateCartItem.rejected, (state, action) => {
                state.loading = false;

                state.error =action.payload as string 
            });

        builder
            .addCase(deleteCartItem.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(deleteCartItem.fulfilled, (state, action) => {
                state.loading = false;
                if (!Array.isArray(state.items)) {
                    state.items = [];
                    return;
                }
                state.items = state.items.filter( (item) =>
                        item.cart_item_id !== action.payload?.cart_item_id);
            })

            .addCase(deleteCartItem.rejected, (state, action) => {
                state.loading = false;
                state.error =  action.payload as string });
        builder
            .addCase(clearCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(clearCart.fulfilled, (state) => {
                state.loading = false;
                state.items = [];
            })

            .addCase(clearCart.rejected, (state, action) => {
                state.loading = false;
                state.error =action.payload as string});
    }
});

export default cartSlice.reducer;
export const{clearCartt}=cartSlice.actions;