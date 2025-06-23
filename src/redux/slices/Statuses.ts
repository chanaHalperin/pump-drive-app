import { createSlice } from '@reduxjs/toolkit';
// import type { PayloadAction } from '@reduxjs/toolkit';

interface Status {

}

interface StatusState {
    statuses: Status[];
}

const initialState: StatusState = {
    statuses: [],
};

const statusSlice = createSlice({
    name: 'status',
    initialState,
    reducers: {

    },
});

export const {  } = statusSlice.actions;

export default statusSlice.reducer;
