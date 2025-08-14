import React, { useMemo, useState } from "react";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { setSelectedDates } from "../../redux/slices/TransportSelectedDates";
import type { RootState } from "../../redux/store/store";

const TransportDatePicker: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const selectedDates = useSelector(
        (state: RootState) => state.transportFilter.selectedDates,
    );

    const [isRange, setIsRange] = useState(!!selectedDates?.end);

    const dates = useMemo(
        () => ({
            single: selectedDates?.start ? new Date(selectedDates.start) : null,
            range: [
                selectedDates?.start ? new Date(selectedDates.start) : null,
                selectedDates?.end ? new Date(selectedDates.end) : null,
            ] as [Date | null, Date | null],
        }),
        [selectedDates],
    );

    const handleDateChange = (
        dateOrDates: Date | null | [Date | null, Date | null],
    ) => {
        if (Array.isArray(dateOrDates)) {
            const [start, end] = dateOrDates;
            dispatch(
                setSelectedDates({
                    start: start?.toISOString() ?? null,
                    end: end?.toISOString() ?? null,
                }),
            );
        } else {
            dispatch(
                setSelectedDates({
                    start: dateOrDates?.toISOString() ?? null,
                    end: null,
                }),
            );
        }
    };

    const toggleRangeMode = () => {
        setIsRange(!isRange);
        dispatch(setSelectedDates({ start: null, end: null }));
    };

    const formatDate = (date: Date) => date.toLocaleDateString("he-IL");

    return (
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
            <div className="flex items-center space-x-2 text-right font-medium text-gray-700">
                <input
                    type="checkbox"
                    className="form-checkbox text-blue-600"
                    checked={isRange}
                    onChange={toggleRangeMode}
                />
                <span>{t("TransportDatePicker.selectRange")}</span>
            </div>

            <DatePicker
                {...(isRange
                    ? {
                          selectsRange: true,
                          startDate: dates.range[0],
                          endDate: dates.range[1],
                          onChange: handleDateChange as (
                              dates: [Date | null, Date | null],
                          ) => void,
                          placeholderText: t("TransportDatePicker.selectRange"),
                      }
                    : {
                          selected: dates.single,
                          onChange: handleDateChange as (
                              date: Date | null,
                          ) => void,
                          placeholderText: t("TransportDatePicker.selectDate"),
                      })}
                isClearable
                dateFormat="dd/MM/yyyy"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {(selectedDates?.start || selectedDates?.end) && (
                <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    {isRange ? (
                        <>
                            {dates.range[0] && (
                                <p>
                                    <strong>
                                        {t("TransportDatePicker.startDate")}
                                    </strong>{" "}
                                    {formatDate(dates.range[0])}
                                </p>
                            )}
                            {dates.range[1] && (
                                <p>
                                    <strong>
                                        {t("TransportDatePicker.endDate")}
                                    </strong>{" "}
                                    {formatDate(dates.range[1])}
                                </p>
                            )}
                            {dates.range[0] && !dates.range[1] && (
                                <p className="text-blue-600 italic">
                                    {t("TransportDatePicker.endDate")}
                                </p>
                            )}
                        </>
                    ) : (
                        dates.single && (
                            <p>
                                <strong>
                                    {t("TransportDatePicker.startDate")}
                                </strong>{" "}
                                {formatDate(dates.single)}
                            </p>
                        )
                    )}
                </div>
            )}
        </div>
    );
};

export default TransportDatePicker;
