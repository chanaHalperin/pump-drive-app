import { configureStore, createSlice } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

type DateRange = {
  start: Date | null;
  end: Date | null;
};

interface TransportState {
  selectedDates: DateRange | null;
}

const initialState: TransportState = {
  selectedDates: null,
};

const transportSlice = createSlice({
  name: 'transport',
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
