import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Transport } from "../../types/interfaces/transport";

interface TransportListState {
    transportList: Transport[];
}
const mockTransportList: Transport[] = [
    {
        id: "1",
        driverId: "100",
        statusId: 1,
        quantity: 0,
        pump: "Pump A",
        rubberHose: "Hose A",
        waiting: "No",
        transfer: "Transfer A",
        vibrationAmount: "Low",
        driverNotes: "Note A",
    },
    {
        id: "2",
        driverId: "101",
        statusId: 2,
        quantity: 1,
        pump: "Pump B",
        rubberHose: "Hose B",
        waiting: "Yes",
        transfer: "Transfer B",
        vibrationAmount: "Medium",
        driverNotes: "Note B",
    },
    {
        id: "3",
        driverId: "100",
        statusId: 3,
        quantity: 2,
        pump: "Pump C",
        rubberHose: "Hose C",
        waiting: "No",
        transfer: "Transfer C",
        vibrationAmount: "High",
        driverNotes: "Note C",
    },
    {
        id: "4",
        driverId: "102",
        statusId: 1,
        quantity: 0,
        pump: "Pump D",
        rubberHose: "Hose D",
        waiting: "No",
        transfer: "Transfer D",
        vibrationAmount: "Low",
        driverNotes: "Note D",
    },
    {
        id: "5",
        driverId: "103",
        statusId: 4,
        quantity: 3,
        pump: "Pump E",
        rubberHose: "Hose E",
        waiting: "Yes",
        transfer: "Transfer E",
        vibrationAmount: "Medium",
        driverNotes: "Note E",
    },
    {
        id: "6",
        driverId: "104",
        statusId: 5,
        quantity: 4,
        pump: "Pump F",
        rubberHose: "Hose F",
        waiting: "No",
        transfer: "Transfer F",
        vibrationAmount: "High",
        driverNotes: "Note F",
    },
    {
        id: "7",
        driverId: "101",
        statusId: 6,
        quantity: 1,
        pump: "Pump G",
        rubberHose: "Hose G",
        waiting: "No",
        transfer: "Transfer G",
        vibrationAmount: "Medium",
        driverNotes: "Note G",
    },
    {
        id: "8",
        driverId: "105",
        statusId: 1,
        quantity: 0,
        pump: "Pump H",
        rubberHose: "Hose H",
        waiting: "Yes",
        transfer: "Transfer H",
        vibrationAmount: "Low",
        driverNotes: "Note H",
    },
];

const initialState: TransportListState = {
    transportList: mockTransportList,
};

const transportListSlice = createSlice({
    name: "transportList",
    initialState,
    reducers: {
        addTransport: (state, action: PayloadAction<Transport>) => {
            state.transportList.push(action.payload);
        },
        updateTransport: (state, action: PayloadAction<Transport>) => {
            const index = state.transportList.findIndex(
                (t) => t.id === action.payload.id,
            );
            if (index !== -1) state.transportList[index] = action.payload;
        },
        deleteTransport: (state, action: PayloadAction<string>) => {
            state.transportList = state.transportList.filter(
                (t) => t.id !== action.payload,
            );
        },
        createTransportList: (state, action: PayloadAction<Transport[]>) => {
            state.transportList = action.payload;
        },
    },
});

export const {
    addTransport,
    updateTransport,
    deleteTransport,
    createTransportList,
} = transportListSlice.actions;

export default transportListSlice.reducer;
