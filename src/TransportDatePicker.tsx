import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch } from 'react-redux';
import { setSelectedDates } from './store';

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
    <div className="date-picker-wrapper">
      <label>
        <input
          type="checkbox"
          checked={isRange}
          onChange={() => {
            setIsRange(!isRange);
            setSingleDate(null);
            setRangeDates([null, null]);
            dispatch(setSelectedDates({ start: null, end: null }));
          }}
        />
        בחירת טווח תאריכים
      </label>

      {isRange ? (
        <DatePicker
          selectsRange
          startDate={rangeDates[0]}
          endDate={rangeDates[1]}
          onChange={handleRangeChange}
          isClearable
          placeholderText="בחר טווח תאריכים"
          dateFormat="dd/MM/yyyy"
        />
      ) : (
        <DatePicker
          selected={singleDate}
          onChange={handleSingleChange}
          isClearable
          placeholderText="בחר תאריך בודד"
          dateFormat="dd/MM/yyyy"
        />
      )}
    </div>
  );
};

export default TransportDatePicker;
