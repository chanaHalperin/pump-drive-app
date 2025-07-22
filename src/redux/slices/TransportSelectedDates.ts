import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { DateRange } from "../../types/interfaces/transport";

interface TransportFiltersState {
  selectedDates: DateRange | null;
}

const initialState: TransportFiltersState = {
  selectedDates: {
    start:null,
    end:null,
  },
};

const transportFiltersSlice = createSlice({
  name: "transportFilters",
  initialState,
  reducers: {
    setSelectedDates: (state, action: PayloadAction<{ start: string | null; end: string | null }>) => {
      state.selectedDates = action.payload;
    }    
  },
});

export const { setSelectedDates } = transportFiltersSlice.actions;

export default transportFiltersSlice.reducer;
