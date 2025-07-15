import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface TransportState {
  id: string | null;
  userId: string | null;
}

const initialState: TransportState = {
  id: "null",
  userId: null,
};

const transportSlice = createSlice({
  name: "transport",
  initialState,
  reducers: {
    setId(state, action: PayloadAction<string>) {
      state.id = action.payload;
    },
    setUserId(state, action: PayloadAction<string>) {
      state.userId = action.payload;
    },
    clearTransport(state) {
      state.id = null;
      state.userId = null;
    },
  },
});

export const { setId, setUserId, clearTransport } = transportSlice.actions;
export default transportSlice.reducer;
