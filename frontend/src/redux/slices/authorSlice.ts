import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authorService } from "../../services/authorService";
import type { Author } from "../../type/AuthorType";

interface AuthorState{
    authors:Author[];
    loading:boolean;
    error:null |string
}

const initialState:AuthorState={
    authors:[],
    loading:false,
    error:null
}

export const fetchAuthor = createAsyncThunk("author/fetchAuthor", async (_, { rejectWithValue }) => {
    try {
        return await authorService.getAuthors();
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const createAuthor = createAsyncThunk("author/createAuthor", async (authorData: { name: string }, { rejectWithValue }) => {
    try {
        return await authorService.createAuthor(authorData);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const deleteAuthor = createAsyncThunk("author/deleteAuthor", async (id: number, { rejectWithValue }) => {
    try {
        return await authorService.deleteAuthor(id);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

const authorSlice = createSlice({
    name: "author",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAuthor.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAuthor.fulfilled, (state, action) => {
                state.loading = false;
                if (Array.isArray(action.payload)) {
                    state.authors = action.payload;
                } else {
                    state.authors = [];
                    state.error =
                        typeof action.payload === "string"
                            ? action.payload
                            : "Failed to load authors";
                }
            })
            .addCase(fetchAuthor.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createAuthor.fulfilled, (state, action) => {
                state.loading = false;
                if (!Array.isArray(state.authors)) state.authors = [];
                if (action.payload && typeof action.payload === "object") {
                    state.authors.push(action.payload);
                }
            })
            .addCase(createAuthor.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(deleteAuthor.fulfilled, (state, action) => {
                state.loading = false;
                if (!Array.isArray(state.authors)) {
                    state.authors = [];
                    return;
                }
                state.authors = state.authors.filter((a) => a.author_id !== action.payload);
            })
            .addCase(deleteAuthor.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

export default authorSlice.reducer