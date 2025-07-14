import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Transport } from '../../types/interfaces/transport';

const mockTransportList: Transport[] = [
  {
    id: "1",
    driverId: "100",
    statusId: 1,
    origin: "רחוב אבן גבירול 30, תל אביב",
    destination: "רחוב המלך ג'ורג' 5, ירושלים",
    date: new Date("2025-06-10"),
  },
  {
    id: "2",
    driverId: "101",
    statusId: 2,
    origin: "שדרות בן גוריון 14, חיפה",
    destination: "רחוב ויצמן 20, באר שבע",
    date: new Date("2025-06-11"),
  },
  {
    id: "3",
    driverId: "100",
    statusId: 3,
    origin: "שדרות התמרים 8, אילת",
    destination: "רחוב הרצל 15, נתניה",
    date: new Date("2025-06-12"),
  },
  {
    id: "4",
    driverId: "102",
    statusId: 1,
    origin: "רחוב הבנים 5, אשדוד",
    destination: "רחוב הרצל 102, ראשון לציון",
    date: new Date("2025-06-13"),
  },
  {
    id: "5",
    driverId: "103",
    statusId: 4,
    origin: "רחוב שטמפפר 12, פתח תקווה",
    destination: "רחוב סוקולוב 45, חולון",
    date: new Date("2025-06-14"),
  },
  {
    id: "6",
    driverId: "104",
    statusId: 5,
    origin: "רחוב יוספטל 30, בת ים",
    destination: "רחוב ירושלים 33, כפר סבא",
    date: new Date("2025-06-15"),
  },
  {
    id: "7",
    driverId: "101",
    statusId: 6,
    origin: "שדרות שבעת הכוכבים 2, הרצליה",
    destination: "רחוב אחוזה 77, רעננה",
    date: new Date("2025-06-16"),
  },
  {
    id: "8",
    driverId: "105",
    statusId: 1,
    origin: "רחוב עמק החולה 24, מודיעין",
    destination: "רחוב ויצמן 3, עכו",
    date: new Date("2025-06-17"),
  }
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