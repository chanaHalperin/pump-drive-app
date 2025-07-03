import { createSlice } from '@reduxjs/toolkit';
import type { StatusOption } from '../../types/interfaces/status';

interface StatusState {
    statuses: StatusOption[];
}

const initialState: StatusState = {
    statuses: [
        { code: 0, label: "Order" },
        { code: 1, label: "Awaiting execution" },
        { code: 2, label: "Set off" },
        { code: 3, label: "Arrived at the location" },
        { code: 4, label: "Settled down" },
        { code: 5, label: "Started pumping" },
        { code: 6, label: "Finished" },
    ],
};


const statusSlice = createSlice({
    name: 'status',
    initialState,
    reducers: {

    },
});


export default statusSlice.reducer;