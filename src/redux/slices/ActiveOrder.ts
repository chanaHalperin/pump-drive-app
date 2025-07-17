import { createSlice } from "@reduxjs/toolkit";
import type { Transport } from "../../types/interfaces/transport";

interface ActiveOrderState {
  activeOrder: Transport | null;
}

const initialState: ActiveOrderState = {
  activeOrder: null,
};

const activeOrderSlice = createSlice({
  name: "activeOrder",
  initialState,
  reducers: {
    setActiveOrder: (state, action) => {
      state.activeOrder = action.payload;
    },
    updateActiveOrder: (state, action) => {
      state.activeOrder = { ...state.activeOrder, ...action.payload };
    },
    clearActiveOrder: (state) => {
      state.activeOrder = null;
    },
  },
});

export const { setActiveOrder,updateActiveOrder, clearActiveOrder } = activeOrderSlice.actions;
export default activeOrderSlice.reducer;
