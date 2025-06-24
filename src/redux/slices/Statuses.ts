import { createSlice } from '@reduxjs/toolkit';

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

//After there are functions, remove the indentation.
// export const {  } = statusSlice.actions;

export default statusSlice.reducer;
