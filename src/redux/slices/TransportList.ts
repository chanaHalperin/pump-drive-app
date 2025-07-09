import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Transport } from '../../types/interfaces/transport';

const mockTransportList: Transport[] = [
  { id: "1", driverId: "100", statusId: 1 },
  { id: "2", driverId: "101", statusId: 2 },
  { id: "3", driverId: "100", statusId: 3 },
  { id: "4", driverId: "102", statusId: 1 },
  { id: "5", driverId: "103", statusId: 4 },
  { id: "6", driverId: "104", statusId: 5 },
  { id: "7", driverId: "101", statusId: 6 },
  { id: "8", driverId: "105", statusId: 1 },
];

interface TransportState {
    transportList: Transport[];
}
const initialState: TransportState = {
    transportList: mockTransportList,
};
const transportListSlice = createSlice({
    name: 'transportList',
    initialState,
    reducers: {
        addTransport: (state, action: PayloadAction<Transport>) => {
            state.transportList.push(action.payload);
        },
        updateTransport: (state, action: PayloadAction<Transport>) => {
            const index = state.transportList.findIndex(t => t.id === action.payload.id);
            if (index !== -1) {
                state.transportList[index] = action.payload;
            }
        },
        deleteTransport: (state, action: PayloadAction<string>) => {
            state.transportList = state.transportList.filter(t => t.id !== action.payload);
        },
        createTransportList: (state, action: PayloadAction<Transport[]>) => {
            state.transportList = action.payload;
        },
        readTranspotrList: (state) => {
            return state;
        }
    },
});

export const { addTransport, updateTransport, deleteTransport, createTransportList, readTranspotrList } = transportListSlice.actions;

export default transportListSlice.reducer;