import { configureStore } from "@reduxjs/toolkit";

import connectUserReducer from "../slices/ConnectUser";
import optionsReducer from "../slices/OptionBarSelected";
import statusesReducer from "../slices/Statuses";
import transportListReducer from "../slices/TransportList";
import authReducer from "../slices/authSlice";
import transportReducer from "../slices/transportSlice";

export const store = configureStore({
  reducer: {
    status: statusesReducer,
    transports: transportListReducer,
    user: connectUserReducer,
    auth: authReducer,
    options: optionsReducer,
    transport: transportReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
