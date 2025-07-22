import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { TransportList } from "../../types/interfaces/transport";

const mockTransportList: TransportList[] = [ /* ...הרשימה שלך... */ ];

interface TransportListState {
  transportList: TransportList[];
}

const initialState: TransportListState = {
  transportList: mockTransportList,
};

const transportListSlice = createSlice({
  name: "transportList",
  initialState,
  reducers: {
    addTransport: (state, action: PayloadAction<TransportList>) => {
      state.transportList.push(action.payload);
    },
    updateTransport: (state, action: PayloadAction<TransportList>) => {
      const index = state.transportList.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.transportList[index] = action.payload;
    },
    deleteTransport: (state, action: PayloadAction<string>) => {
      state.transportList = state.transportList.filter((t) => t.id !== action.payload);
    },
    createTransportList: (state, action: PayloadAction<TransportList[]>) => {
      state.transportList = action.payload;
    },
  },
});

export const {
  addTransport,
  updateTransport,
  deleteTransport,
  createTransportList,
} = transportListSlice.actions;

export default transportListSlice.reducer;
