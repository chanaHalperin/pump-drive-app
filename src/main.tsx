import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import CompanyDetails from './redux/slices/CompanyDetails.ts';
import ConnectUser from './redux/slices/ConnectUser.ts';
import OptionBarSelected from './redux/slices/OptionBarSelected.ts';
import Statuses from './redux/slices/Statuses.ts';
import TransportList from './redux/slices/TransportList.ts'

import './index.css';
import App from './App.tsx';

const myStore = configureStore({
  reducer: {
    CompanyDetails: CompanyDetails,
    ConnectUser: ConnectUser,
    OptionBarSelected: OptionBarSelected,
    Statuses: Statuses,
    TransportList:TransportList
  }
});

createRoot(document.getElementById('root')!).render(
  <Provider store={myStore}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);
