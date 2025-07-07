import { createSlice } from '@reduxjs/toolkit';
import type { StatusOption } from '../../types/interfaces/status';

interface StatusState {
    statuses: StatusOption[];
}

const initialState: StatusState = {
    statuses: [
        { id: 0, description: "Order" },
        { id: 1, description: "Awaiting execution" },
        { id: 2, description: "Set off" },
        { id: 3, description: "Arrived at the location" },
        { id: 4, description: "Settled down" },
        { id: 5, description: "Started pumping" },
        { id: 6, description: "Finished" },
    ],
};


const statusSlice = createSlice({
    name: 'status',
    initialState,
    reducers: {

    },
});


export default statusSlice.reducer;