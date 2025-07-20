import { configureStore, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type {
  DateRange,
  TransportState,
} from "../../types/interfaces/TransportState";

const initialState: TransportState = {
  selectedDates: null,
};

const transportSlice = createSlice({
  name: "transport",
  initialState,
  reducers: {
    setSelectedDates: (state, action: PayloadAction<DateRange>) => {
      state.selectedDates = action.payload;
    },
  },
});

export const { setSelectedDates } = transportSlice.actions;

export const store = configureStore({
  reducer: {
    transport: transportSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
