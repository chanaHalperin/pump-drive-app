import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Suspense } from 'react';
import AppRouter from './router/AppRouter';
import Loading from './components/Loading';
import './i18n';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <div className="min-h-screen bg-gray-100 py-10 px-4">
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-center text-blue-700">
              סינון משימות לפי תאריך
            </h1>
            <AppRouter />
          </div>
        </div>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
