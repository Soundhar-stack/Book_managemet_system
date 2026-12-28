import { createSlice, createAsyncThunk,type PayloadAction } from '@reduxjs/toolkit';
import type { Book, CreateBookData } from '../../type/bookType';
import { bookService } from '../../services/bookService';

interface BookState {
    books: Book[];
    selectedbook: Book | null;
    loading: boolean;
    error: string | null;
     page: number;
    limit: number;
    totalBooks: number;
    totalPages: number;
}

const initialState: BookState = {
    books: [],
    selectedbook: null,
    loading: false,
    error: null,
    page: 1,
    limit: 3,
    totalBooks: 0,
    totalPages: 1,
};

export const fetchBooks = createAsyncThunk("books/fetchbook",async (params: { page?: number; limit?: number;search?:string } | void,{ rejectWithValue }) => {
        const queryParams = params || {};
        const page = queryParams.page ?? 1;
        const limit = queryParams.limit ?? 3;
        const search = queryParams.search ?? "";
        try {
            return await bookService.getBooks(page, limit,search);
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

export const fetchbookById = createAsyncThunk("books/fetchBookById", async (id: number, { rejectWithValue }) => {
    try {
        return await bookService.getBookById(id);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const createBook = createAsyncThunk("books/newBook", async (bookData: CreateBookData, { rejectWithValue }) => {
    try {
        return await bookService.createBook(bookData);
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const updateBook = createAsyncThunk("books/updateBook",async ({ id, bookData }: { id: number; bookData: CreateBookData }, { rejectWithValue }) => {
        try {
            return await bookService.updateBook(id,bookData)
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);
export const updateStock=createAsyncThunk("stock/updatestock",async({id,stock}:{id:number;stock:number},{rejectWithValue})=>{
    try{
        return await bookService.updateStock(id,stock)
    }
    catch(err:any){
        return rejectWithValue(err.response?.data?.message || err.message)
    }
})

export const deleteBook = createAsyncThunk("books/deleteBook",async (id: number, { rejectWithValue }) => {
        try {
            return await bookService.deleteBook(id);
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);


export const bookSlice=createSlice({
    name:"book",
    initialState,
    reducers:{
          setPage: (state, action: PayloadAction<number>) => {
            state.page = Math.max(1, action.payload);
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchBooks.pending,(state)=>{
            state.loading=true,
            state.error=null
        })
        .addCase(fetchBooks.fulfilled, (state, action) => {
            state.loading = false;
            if (action.payload && Array.isArray(action.payload.books)) {
                state.books = action.payload.books;
                const p = action.payload;
                state.totalBooks = Number(p.totalBooks ?? p.total ?? 0);
                state.totalPages = Math.max(1, Number(p.totalPages ?? 1));
                state.page = Number(p.page ?? 1);
                state.limit = Number(p.limit ?? 3);
            } else {
                state.books = Array.isArray(action.payload) ? action.payload : [];
            }
        })
        .addCase(fetchBooks.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload as string
        })
        .addCase(fetchbookById.pending,(state)=>{
            state.loading=true,
            state.error=null
        })
         .addCase(fetchbookById.fulfilled,(state,action)=>{
            state.loading=false,
            state.selectedbook=action.payload
        })
        .addCase(fetchbookById.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload as string
        })
        .addCase(createBook.pending, (state) => {
             state.loading = true;
             state.error = null;
})
        .addCase(createBook.fulfilled, (state, action) => {
             state.loading = false;
             state.books.push(action.payload);
})
        .addCase(createBook.rejected, (state, action) => {
               state.loading = false;
            state.error =action.payload as string;
           })
           .addCase(updateBook.pending, (state) => {
              state.loading = true;
               state.error = null;
})
           .addCase(updateBook.fulfilled, (state, action) => {
               state.loading = false;
               const index = state.books.findIndex((book) => 
                book.book_id === action.payload.book_id);
               if (index !== -1) {
              state.books[index] = action.payload;}
})
              .addCase(updateBook.rejected, (state, action) => {
                  state.loading = false;
                   state.error = action.payload as string})
                   .addCase(deleteBook.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                 })
                 .addCase(updateStock.pending,(state)=>{
                    state.loading=true;
                    state.error=null
                 })
                 .addCase(updateStock.fulfilled, (state, action) => {
               state.loading = false;
               const index = state.books.findIndex((book) => 
                book.book_id === action.payload.book_id);
               if (index !== -1) {
              state.books[index] = action.payload;}
})      
             .addCase(updateStock.rejected, (state, action) => {
                  state.loading = false;
                   state.error = action.payload as string})
                  .addCase(deleteBook.fulfilled, (state, action) => {
                    state.loading = false;
                    state.books = state.books.filter((book) => 
                        book.book_id !== action.payload.book_id);
})
                   .addCase(deleteBook.rejected, (state, action) => {
                     state.loading = false;
                     state.error =action.payload as string})
    }
})


export const { setPage } = bookSlice.actions;
export default bookSlice.reducer