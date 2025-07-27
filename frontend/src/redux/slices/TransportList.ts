import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Transport,Pump } from "../../types/interfaces/transport";

const mockTransportList: Transport[] = [

];

interface TransportState {
  transportList: Transport[];
}
const initialState: TransportState = {
  transportList: mockTransportList,
};
const transportListSlice = createSlice({
  name: "transportList",
  initialState,
  reducers: {
    addTransport: (state, action: PayloadAction<Transport>) => {
      state.transportList.push(action.payload);
    },
    updateTransport: (state, action: PayloadAction<Transport>) => {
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
    createTransportList: (state, action: PayloadAction<Transport[]>) => {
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
