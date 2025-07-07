import React from 'react';
import TransportDatePicker from './TransportDatePicker';
import SelectedDates from './SelectedDates';
import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import './i18n'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center text-blue-700">
          סינון משימות לפי תאריך
        </h1>
  
        <TransportDatePicker />
        <SelectedDates />
      </div>
    </div>
  );
  
};

export default App;
