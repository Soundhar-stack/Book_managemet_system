import { authService } from "../../services/authService";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface user{
    userId:number,
    name:string,
    email:string,
}
interface authState{
    user:user | null,
    token:string | null,
    loading:boolean,
    error:string | null,
}

const storedToken = localStorage.getItem("token");
const initialState: authState = {
    user: null,
    token: storedToken || null,
    loading: false,
    error: null,
}

export const loginUser = createAsyncThunk("auth/loginuser", async ({ email, password }: { email: string; password: string }) => {
    try {
        const data = await authService.login({ email, password });
        if (data.token) {
            localStorage.setItem("token", data.token);
        }
        return data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || error.message || "Login failed");
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("token");
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loginUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false;
            const { token, password: _pwd, ...userData } = action.payload;
            state.user = {
                userId: userData.userId ?? userData.id,
                name: userData.name,
                email: userData.email,
            };
            state.token = token;
        });
        builder.addCase(loginUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "Login failed";
        });
    }
});

export const {logout}=authSlice.actions;
export default authSlice.reducer;