import { createSlice } from "@reduxjs/toolkit";

import type { User } from "../../types/interfaces/User";

interface UserState {
  user: User | null;
  userID?: string | null;
}

const initialState: UserState = {
  user: { name: "moshe", id: "105", transportId: "8" },
  userID: null,
};

const connectUserSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    connectUser: (state, action) => {
      state.userID = action.payload.id;
    },
    disconnectUser: (state) => {
      state.userID = null;
    },
  },
});

export const { connectUser, disconnectUser } = connectUserSlice.actions;

export default connectUserSlice.reducer;
