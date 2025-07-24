import { configureStore } from "@reduxjs/toolkit";

import activeOrder from "../slices/ActiveOrder";
import connectUserReducer from "../slices/ConnectUser";
import optionsReducer from "../slices/OptionBarSelected";
import statusesReducer from "../slices/Statuses";
import transportListReducer from "../slices/TransportList";
import authReducer from "../slices/authSlice";
import transportFilterReducer from "../slices/TransportSelectedDates";

export const store = configureStore({
  reducer: {
    status: statusesReducer,
    transport: transportListReducer,
    user: connectUserReducer,
    auth: authReducer,
    options: optionsReducer,
<<<<<<< HEAD:src/redux/store/srore.ts
    transportFilter: transportFilterReducer,
=======
    activeOrder: activeOrder,
>>>>>>> origin/dev:frontend/src/redux/store/store.ts
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
