import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { categoryService } from "../../services/categoryService";
import type { Category } from "../../type/categoryType";

interface CategoryState {
    categories: Category[];
    loading: boolean;
    error: string | null;
}

const initialState: CategoryState = {
    categories: [],
    loading: false,
    error: null
};

export const fetchCategories = createAsyncThunk("categories/fetchCategories", async (_, { rejectWithValue }) => {
    try {
        return await categoryService.getCategories();
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const createCategory = createAsyncThunk("categories/createCategory", async (categoryData: { name: string }, { rejectWithValue }) => {
    try {
        return await categoryService.createCategory(categoryData);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const deleteCategory = createAsyncThunk("categories/deleteCategory", async (id: number, { rejectWithValue }) => {
    try {
        return await categoryService.deleteCategory(id);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.categories = action.payload;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.categories.push(action.payload);
            })
            .addCase(createCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.categories = state.categories.filter((c) => c.category_id !== action.payload);
            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

export default categorySlice.reducer;