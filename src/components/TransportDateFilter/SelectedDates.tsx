import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/slices/TransportSelectedDates';
import { format } from 'date-fns';

const SelectedDates: React.FC = () => {
  const selectedDates = useSelector((state: RootState) => state.transport.selectedDates);

  const formatDate = (date: Date | null) =>
    date ? format(new Date(date), 'dd/MM/yyyy') : null;

    if (!selectedDates || !selectedDates.start) {
        return <p>No dates selected</p>;
      }
      return (
        <div className="bg-white p-6 rounded-xl shadow-md space-y-2">
          <h3 className="text-lg font-semibold text-gray-800">Selected dates:</h3>
          {selectedDates.end ? (
            <p className="text-gray-600">
              {formatDate(selectedDates.start)} - {formatDate(selectedDates.end)}
            </p>
          ) : (
            <p className="text-gray-600">{formatDate(selectedDates.start)}</p>
          )}
        </div>
      );
      
};

export default SelectedDates;
