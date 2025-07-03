import { configureStore } from '@reduxjs/toolkit';
import statusesReducer from '../slices/Statuses';
import transportListReducer from '../slices/TransportList';

export const store = configureStore({
  reducer: {
    status: statusesReducer,
    transports: transportListReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;