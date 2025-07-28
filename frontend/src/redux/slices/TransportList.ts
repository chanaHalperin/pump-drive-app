import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { FullTransport } from "../../types/interfaces/transport";

const mockTransportList: FullTransport[] = [
  {
    id: "1",
    PumpTruckId: 1,
    Lat: 32.0853,
    Lng: 34.7818,
    driverId: "100",
    statusId: 1,
    origin: "רחוב אבן גבירול 30, תל אביב",
    destination: "רחוב המלך ג'ורג' 5, ירושלים",
    date: new Date("2025-06-10").toISOString(),
    quantity: 20,
    pump: "Bunker",
    rubberHose: "10m",
    waiting: "5min",
    transfer: "No",
    vibrationAmount: "Medium",
    driverNotes: "העומס בדרך לירושלים איטי",
  },
  {
    id: "2",
    PumpTruckId: 1,
    Lat: 32.794,
    Lng: 34.9896,
    driverId: "101",
    statusId: 2,
    origin: "שדרות בן גוריון 14, חיפה",
    destination: "רחוב ויצמן 20, באר שבע",
    date: new Date("2025-06-11").toISOString(),
    quantity: 35,
    pump: "Stationary",
    rubberHose: "15m",
    waiting: "10min",
    transfer: "Yes",
    vibrationAmount: "High",
    driverNotes: "נדרש תיאום עם האתר",
  },
  {
    id: "3",
    PumpTruckId: 1,
    Lat: 29.5581,
    Lng: 34.9482,
    driverId: "100",
    statusId: 3,
    origin: "שדרות התמרים 8, אילת",
    destination: "רחוב הרצל 15, נתניה",
    date: new Date("2025-06-12").toISOString(),
    quantity: 25,
    pump: "Mobile",
    rubberHose: "12m",
    waiting: "2min",
    transfer: "No",
    vibrationAmount: "Low",
    driverNotes: "אין גישה למשאית ליד היעד",
  },
  {
    id: "4",
    PumpTruckId: 1,
    Lat: 31.8014,
    Lng: 34.6435,
    driverId: "102",
    statusId: 1,
    origin: "רחוב הבנים 5, אשדוד",
    destination: "רחוב הרצל 102, ראשון לציון",
    date: new Date("2025-06-13").toISOString(),
    quantity: 30,
    pump: "Bunker",
    rubberHose: "8m",
    waiting: "0min",
    transfer: "No",
    vibrationAmount: "Medium",
    driverNotes: "",
  },
  {
    id: "5",
    PumpTruckId: 1,
    Lat: 0,
    Lng: 0,
    driverId: "103",
    statusId: 4,
    origin: "רחוב שטמפפר 12, פתח תקווה",
    destination: "רחוב סוקולוב 45, חולון",
    date: new Date("2025-06-14").toISOString(),
    quantity: 22,
    pump: "Stationary",
    rubberHose: "20m",
    waiting: "15min",
    transfer: "Yes",
    vibrationAmount: "High",
    driverNotes: "לא מצא את הכתובת",
  },
  {
    id: "6",
    PumpTruckId: 1,
    Lat: 0,
    Lng: 0,
    driverId: "104",
    statusId: 5,
    origin: "רחוב יוספטל 30, בת ים",
    destination: "רחוב ירושלים 33, כפר סבא",
    date: new Date("2025-06-15").toISOString(),
    quantity: 18,
    pump: "Mobile",
    rubberHose: "10m",
    waiting: "7min",
    transfer: "No",
    vibrationAmount: "Low",
    driverNotes: "בעיה במערכת הניווט",
  },
  {
    id: "7",
    PumpTruckId: 1,
    Lat: 32.165,
    Lng: 34.8447,
    driverId: "101",
    statusId: 6,
    origin: "שדרות שבעת הכוכבים 2, הרצליה",
    destination: "רחוב אחוזה 77, רעננה",
    date: new Date("2025-06-16").toISOString(),
    quantity: 28,
    pump: "Bunker",
    rubberHose: "6m",
    waiting: "3min",
    transfer: "Yes",
    vibrationAmount: "Medium",
    driverNotes: "העבודה בוצעה בהצלחה",
  },
  {
    id: "8",
    PumpTruckId: 1,
    Lat: 31.8935,
    Lng: 34.8116,
    driverId: "105",
    statusId: 3,
    origin: "רחוב עמק החולה 24, מודיעין",
    destination: "רחוב ויצמן 3, עכו",
    date: new Date("2025-06-17").toISOString(),
    quantity: 24,
    pump: "Stationary",
    rubberHose: "14m",
    waiting: "6min",
    transfer: "No",
    vibrationAmount: "Medium",
    driverNotes: "יש לוודא זמינות חניה מראש",
  },
];

interface TransportState {
  transportList: FullTransport[];
}
const initialState: TransportState = {
  transportList: mockTransportList,
};
const transportListSlice = createSlice({
  name: "transportList",
  initialState,
  reducers: {
    addTransport: (state, action: PayloadAction<FullTransport>) => {
      state.transportList.push(action.payload);
    },
    updateTransport: (state, action: PayloadAction<FullTransport>) => {
      const index = state.transportList.findIndex(
        (t) => t.id === action.payload.id,
      );
      if (index !== -1) {
        state.transportList[index] = action.payload;
      }
    },
    deleteTransport: (state, action: PayloadAction<string>) => {
      state.transportList = state.transportList.filter(
        (t) => t.id !== action.payload,
      );
    },
    createTransportList: (state, action: PayloadAction<FullTransport[]>) => {
      state.transportList = action.payload;
    },
    readTranspotrList: (state) => {
      return state;
    },
  },
});

export const {
  addTransport,
  updateTransport,
  deleteTransport,
  createTransportList,
  readTranspotrList,
} = transportListSlice.actions;

export default transportListSlice.reducer;
