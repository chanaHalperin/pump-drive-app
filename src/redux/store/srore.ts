import { configureStore } from '@reduxjs/toolkit';
import statusesReducer from '../slices/Statuses';
import transportListReducer from '../slices/TransportList';
import connectUserReducer from '../slices/ConnectUser';
<<<<<<< HEAD
import authReducer from '../slices/authSlice';

=======
import optionsReducer from '../slices/OptionBarSelected';
>>>>>>> origin/dev
export const store = configureStore({
  reducer: {
    status: statusesReducer,
    transports: transportListReducer,
    user: connectUserReducer,
<<<<<<< HEAD
    auth: authReducer
=======
    options: optionsReducer
>>>>>>> origin/dev
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;