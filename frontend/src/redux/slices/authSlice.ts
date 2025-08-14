import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { checkLogin } from "../../services/api/Mock";
import type { AuthState } from "../../types/interfaces/auth";

const initialState: AuthState = {
    token: localStorage.getItem("token"),
    loading: false,
    error: null,
    driverId: null,
};

export const loginDriver = createAsyncThunk<
    string,
    { id: string; password: string },
    { rejectValue: string }
>("auth/loginDriver", async (credentials, thunkAPI) => {
    try {
        const response = await checkLogin(credentials);
        if (response) {
            return response;
        } else {
            return thunkAPI.rejectWithValue("Invalid credentials");
        }
    } catch {
        return thunkAPI.rejectWithValue("Network error");
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout(state) {
            state.token = null;
            state.error = null;
            state.loading = false;
            state.driverId = null;
            localStorage.removeItem("token");
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginDriver.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                loginDriver.fulfilled,
                (state, action: PayloadAction<string>) => {
                    state.loading = false;
                    state.token = action.payload;
                    localStorage.setItem("token", action.payload);
                },
            )
            .addCase(loginDriver.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Unknown error";
            });
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
