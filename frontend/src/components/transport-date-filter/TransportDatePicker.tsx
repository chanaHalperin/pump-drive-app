import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../redux/store/store";
import { setSelectedDates } from "../../redux/slices/TransportSelectedDates";

const TransportDatePicker: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const selectedDates = useSelector(
    (state: RootState) => state.transportFilter.selectedDates
  );

  const [isRange, setIsRange] = useState(false);
  const [singleDate, setSingleDate] = useState<Date | null>(null);
  const [rangeDates, setRangeDates] = useState<[Date | null, Date | null]>([null, null]);

  useEffect(() => {
    console.log("[TransportDatePicker] selectedDates changed:", selectedDates);

    if (selectedDates?.start && selectedDates?.end) {
      setIsRange(true);
      setRangeDates([new Date(selectedDates.start), new Date(selectedDates.end)]);
      setSingleDate(null);
    } else if (selectedDates?.start) {
      setIsRange(false);
      setSingleDate(new Date(selectedDates.start));
      setRangeDates([null, null]);
    } else {
      setIsRange(false);
      setSingleDate(null);
      setRangeDates([null, null]);
    }
  }, [selectedDates]);

  const handleSingleChange = (date: Date | null) => {
    console.log("[TransportDatePicker] Single date selected:", date);
    setSingleDate(date);
    dispatch(setSelectedDates({ 
      start: date?.toISOString() ?? null, 
      end: null 
    }));
  };

  const handleRangeChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    console.log("[TransportDatePicker] Range dates selected:", start, end);
    
    setRangeDates(dates);
    
    if (start && end) {
      dispatch(setSelectedDates({ 
        start: start.toISOString(), 
        end: end.toISOString() 
      }));
    } else if (!start && !end) {
      dispatch(setSelectedDates({ start: null, end: null }));
    }
  };

  const handleCheckboxChange = () => {
    const newValue = !isRange;
    console.log("[TransportDatePicker] Toggle range picker:", newValue);
    
    setIsRange(newValue);
    
    setSingleDate(null);
    setRangeDates([null, null]);
    
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <div className="flex items-center space-x-2 text-right font-medium text-gray-700">
        <input
          type="checkbox"
          className="form-checkbox text-blue-600"
          checked={isRange}
          onChange={handleCheckboxChange}
        />
        <span>{t("TransportDatePicker.selectRange")}</span>
      </div>

      {isRange ? (
        <DatePicker
          selectsRange
          startDate={rangeDates[0]}
          endDate={rangeDates[1]}
          onChange={handleRangeChange}
          isClearable
          placeholderText={t("TransportDatePicker.selectRange")}
          dateFormat="dd/MM/yyyy"
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      ) : (
        <DatePicker
          selected={singleDate}
          onChange={handleSingleChange}
          isClearable
          placeholderText={t("TransportDatePicker.selectDate")}
          dateFormat="dd/MM/yyyy"
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}

      {isRange ? (       
        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
          {rangeDates[0] && (
            <p>
              <strong>{t("TransportDatePicker.startDate")}</strong>{" "}
              {rangeDates[0].toLocaleDateString("he-IL")}
            </p>
          )}
          {rangeDates[1] && (
            <p>
              <strong>{t("TransportDatePicker.endDate")}</strong>{" "}
              {rangeDates[1].toLocaleDateString("he-IL")}
            </p>
          )}
          {rangeDates[0] && !rangeDates[1] && (
            <p className="text-blue-600 italic">
              {t("TransportDatePicker.endDate")}
            </p>
          )}
          {!rangeDates[0] && (
            <p className="text-gray-400 italic">
              {t("TransportDatePicker.startDate")}
            </p>
          )}
        </div>
      ) : (
        selectedDates?.start && (
          <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
            <p>
              <strong>{t("TransportDatePicker.startDate")}</strong>{" "}
              {new Date(selectedDates.start).toLocaleDateString("he-IL")}
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default TransportDatePicker;