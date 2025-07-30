import { configureStore } from "@reduxjs/toolkit";

import activeOrder from "../slices/ActiveOrder";
import connectUserReducer from "../slices/ConnectUser";
import optionsReducer from "../slices/OptionBarSelected";
import statusesReducer from "../slices/Statuses";
import transportListReducer from "../slices/TransportList";
import transportFilterReducer from "../slices/TransportSelectedDates";
import authReducer from "../slices/authSlice";

export const store = configureStore({
    reducer: {
        status: statusesReducer,
        transport: transportListReducer,
        user: connectUserReducer,
        auth: authReducer,
        options: optionsReducer,
        transportFilter: transportFilterReducer,
        activeOrder: activeOrder,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
