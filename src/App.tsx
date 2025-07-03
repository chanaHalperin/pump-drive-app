import React from 'react';
import TransportDatePicker from './TransportDatePicker';
import SelectedDates from './SelectedDates';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>סינון משימות לפי תאריך</h1>
      <TransportDatePicker />
      <hr />
      <SelectedDates />
    </div>
  );
};

export default App;
