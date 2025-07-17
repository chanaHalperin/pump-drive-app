import { createSlice } from "@reduxjs/toolkit";

import type { Transport } from "../../types/interfaces/transport";

interface ActiveOrderState {
  activeOrder: Transport | null;
  justLogin: false;
}

const initialState: ActiveOrderState = {
  activeOrder: null,
  justLogin: false,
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
    updateJustLogin: (state, action) => {
      state.justLogin = action.payload;
    },
    clearActiveOrder: (state) => {
      state.activeOrder = null;
    },
  },
});

export const {
  setActiveOrder,
  updateActiveOrder,
  updateJustLogin,
  clearActiveOrder,
} = activeOrderSlice.actions;
export default activeOrderSlice.reducer;
