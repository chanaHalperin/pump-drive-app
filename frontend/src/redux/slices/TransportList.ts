import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type {
    DriverTransport,
    Transport,
} from "../../types/interfaces/transport";

interface TransportListState {
    transportList: Transport[];
    driverTransportList: DriverTransport[];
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
const mockDriverTransportList: DriverTransport[] = [
    {
        id: "1",
        PumpTruckId: 1,
        Lat: 32.0853,
        Lng: 34.7818,
        driverId: "100",
        statusId: 1,
        origin: "Tel Aviv",
        destination: "Haifa",
        date: "2025-07-29",
    },
    {
        id: "2",
        PumpTruckId: 2,
        Lat: 32.794,
        Lng: 34.9896,
        driverId: "101",
        statusId: 2,
        origin: "Haifa",
        destination: "Jerusalem",
        date: "2025-07-28",
    },
    {
        id: "3",
        PumpTruckId: 3,
        Lat: 31.7683,
        Lng: 35.2137,
        driverId: "100",
        statusId: 3,
        origin: "Jerusalem",
        destination: "Beer Sheva",
        date: "2025-07-27",
    },
    {
        id: "4",
        PumpTruckId: 4,
        Lat: 31.2518,
        Lng: 34.7913,
        driverId: "102",
        statusId: 1,
        origin: "Beer Sheva",
        destination: "Ashdod",
        date: "2025-07-26",
    },
    {
        id: "5",
        PumpTruckId: 5,
        Lat: 31.8044,
        Lng: 34.6553,
        driverId: "103",
        statusId: 4,
        origin: "Ashdod",
        destination: "Netanya",
        date: "2025-07-25",
    },
    {
        id: "6",
        PumpTruckId: 6,
        Lat: 32.3215,
        Lng: 34.8532,
        driverId: "104",
        statusId: 5,
        origin: "Netanya",
        destination: "Herzliya",
        date: "2025-07-24",
    },
    {
        id: "7",
        PumpTruckId: 7,
        Lat: 32.1624,
        Lng: 34.8447,
        driverId: "101",
        statusId: 6,
        origin: "Herzliya",
        destination: "Eilat",
        date: "2025-07-23",
    },
    {
        id: "8",
        PumpTruckId: 8,
        Lat: 29.5581,
        Lng: 34.9482,
        driverId: "105",
        statusId: 1,
        origin: "Eilat",
        destination: "Tel Aviv",
        date: "2025-07-22",
    },
];

const initialState: TransportListState = {
    transportList: mockTransportList,
    driverTransportList: mockDriverTransportList,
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

        updateDriverTransport: (
            state,
            action: PayloadAction<DriverTransport>,
        ) => {
            const index = state.driverTransportList.findIndex(
                (t) => t.id === action.payload.id,
            );
            if (index !== -1) state.driverTransportList[index] = action.payload;
        },
        createTransportList: (state, action: PayloadAction<Transport[]>) => {
            state.transportList = action.payload;
        },
    },
});

export const {
    addTransport,
    updateTransport,
    updateDriverTransport,
    createTransportList,
} = transportListSlice.actions;

export default transportListSlice.reducer;
