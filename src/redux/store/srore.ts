import { configureStore } from '@reduxjs/toolkit';
import statusesReducer from '../slices/Statuses';
import transportListReducer from '../slices/TransportList';
import connectUserReducer from '../slices/ConnectUser';
import optionsReducer from '../slices/OptionBarSelected';
export const store = configureStore({
  reducer: {
    status: statusesReducer,
    transports: transportListReducer,
    user: connectUserReducer,
    options: optionsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;