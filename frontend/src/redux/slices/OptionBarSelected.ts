import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface OptionsState {
    status: string;
}

const initialState: OptionsState = {
    status: "today",
};

const optionsSlice = createSlice({
    name: "Options",
    initialState,
    reducers: {
        insertSelected(state, action: PayloadAction<string>) {
            state.status = action.payload;
        },
    },
});

export const { insertSelected } = optionsSlice.actions;
export default optionsSlice.reducer;
