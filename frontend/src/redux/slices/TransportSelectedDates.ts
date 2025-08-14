import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { TransportFiltersState } from "../../types/interfaces/transport";

const initialState: TransportFiltersState = {
    selectedDates: {
        start: null,
        end: null,
    },
    selectedFilter: "today",
};

const transportFiltersSlice = createSlice({
    name: "transportFilters",
    initialState,
    reducers: {
        setSelectedDates: (
            state,
            action: PayloadAction<{ start: string | null; end: string | null }>,
        ) => {
            state.selectedDates = action.payload;
        },
        setSelectedFilter(state, action: PayloadAction<string>) {
            state.selectedFilter = action.payload;
        },
    },
});

export const { setSelectedDates, setSelectedFilter } =
    transportFiltersSlice.actions;

export default transportFiltersSlice.reducer;
