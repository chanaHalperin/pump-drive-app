import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch } from 'react-redux';
import { setSelectedDates } from '../../redux/slices/TransportSelectedDates';
import SelectedDates from './SelectedDates';

const TransportDatePicker: React.FC = () => {
  const dispatch = useDispatch();
  const [isRange, setIsRange] = useState(false);
  const [singleDate, setSingleDate] = useState<Date | null>(null);
  const [rangeDates, setRangeDates] = useState<[Date | null, Date | null]>([null, null]);

  const handleSingleChange = (date: Date | null) => {
    setSingleDate(date);
    dispatch(setSelectedDates({ start: date, end: null }));
  };

  const handleRangeChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setRangeDates(dates);
    dispatch(setSelectedDates({ start, end }));
  };
  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <label className="flex items-center space-x-2 text-right font-medium text-gray-700">
        <input
          type="checkbox"
          className="form-checkbox text-blue-600"
          checked={isRange}
          onChange={() => {
            setIsRange(!isRange);
            setSingleDate(null);
            setRangeDates([null, null]);
            dispatch(setSelectedDates({ start: null, end: null }));
          }}
        />
        <span>Select a date range</span>
      </label>
  
      {isRange ? (
        <DatePicker
          selectsRange
          startDate={rangeDates[0]}
          endDate={rangeDates[1]}
          onChange={handleRangeChange}
          isClearable
          placeholderText="Select a date range"
          dateFormat="dd/MM/yyyy"
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      ) : (
        <DatePicker
          selected={singleDate}
          onChange={handleSingleChange}
          isClearable
          placeholderText="Select a single date"
          dateFormat="dd/MM/yyyy"
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}
    </div>
  );
}

export default TransportDatePicker;
