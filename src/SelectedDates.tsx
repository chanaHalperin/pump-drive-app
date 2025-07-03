import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from './store';
import { format } from 'date-fns';

const SelectedDates: React.FC = () => {
  const selectedDates = useSelector((state: RootState) => state.transport.selectedDates);

  const formatDate = (date: Date | null) =>
    date ? format(new Date(date), 'dd/MM/yyyy') : null;

    if (!selectedDates || !selectedDates.start) {
        return <p>לא נבחרו תאריכים</p>;
      }
    
      return (
        <div className="date-picker-wrapper">
          <h3>תאריכים שנבחרו:</h3>
          {selectedDates.end ? (
            <p>
              {formatDate(selectedDates.start)} - {formatDate(selectedDates.end)}
            </p>
          ) : (
            <p>{formatDate(selectedDates.start)}</p>
          )}
        </div>
      );
};

export default SelectedDates;
