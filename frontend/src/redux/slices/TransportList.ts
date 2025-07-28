import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { FullTransport } from "../../types/interfaces/transport";

const mockTransportList: FullTransport[] = [
];

interface TransportState {
  transportList: FullTransport[];
}
const initialState: TransportState = {
  transportList: mockTransportList,
};
const transportListSlice = createSlice({
  name: "transportList",
  initialState,
  reducers: {
    addTransport: (state, action: PayloadAction<FullTransport>) => {
      state.transportList.push(action.payload);
    },
    updateTransport: (state, action: PayloadAction<FullTransport>) => {
      const index = state.transportList.findIndex(
        (t) => t.id === action.payload.id,
      );
      if (index !== -1) {
        state.transportList[index] = action.payload;
      }
    },
    deleteTransport: (state, action: PayloadAction<string>) => {
      state.transportList = state.transportList.filter(
        (t) => t.id !== action.payload,
      );
    },
    createTransportList: (state, action: PayloadAction<FullTransport[]>) => {
      state.transportList = action.payload;
    },
    readTranspotrList: (state) => {
      return state;
    },
  },
});

export const {
  addTransport,
  updateTransport,
  deleteTransport,
  createTransportList,
  readTranspotrList,
} = transportListSlice.actions;

export default transportListSlice.reducer;
