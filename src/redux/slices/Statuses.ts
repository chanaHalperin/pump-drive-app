import { createSlice } from '@reduxjs/toolkit';

interface Status {
    status: string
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


export default statusSlice.reducer;
