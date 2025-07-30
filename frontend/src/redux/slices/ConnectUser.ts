import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { type User, type UserState } from "../../types/interfaces/connectUser";

const initialState: UserState = {
    user: { name: "moshe", id: "105", transportId: "8" },
    userID: null,
    loading: false,
    error: null,
};

export const fetchUser = createAsyncThunk<User, string>(
    "user/fetchUser",
    async (tokenIdForSSO) => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/users?tokenIdForSSO=${tokenIdForSSO}`,
        );
        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }
        const data = await response.json();
        if (data.length === 0) {
            throw new Error("User not found");
        }
        return data[0];
    },
);

const connectUserSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
        },
        connectUser: (state, action) => {
            state.userID = action.payload.id;
        },
        disconnectUser: (state) => {
            state.userID = null;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Unknown error";
            });
    },
});

export const { setUser, connectUser, disconnectUser } =
    connectUserSlice.actions;

export default connectUserSlice.reducer;
