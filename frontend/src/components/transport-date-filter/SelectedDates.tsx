import React from "react";

import { format } from "date-fns";
import { useSelector } from "react-redux";

import type { RootState } from "../../redux/store/store";

const SelectedDates: React.FC = () => {
    const selectedDates = useSelector(
        (state: RootState) => state.transportFilter.selectedDates,
    );

    const formatDate = (dateStr: string | null): string | null => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? null : format(date, "dd/MM/yyyy");
    };

    const formattedStart = formatDate(selectedDates?.start ?? null);
    const formattedEnd = formatDate(selectedDates?.end ?? null);

    if (!formattedStart) {
        return <p className="text-gray-600">לא נבחר תאריך</p>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md space-y-2">
            <h3 className="text-lg font-semibold text-gray-800">
                התאריכים שנבחרו:
            </h3>
            {formattedEnd ? (
                <p className="text-gray-600">
                    {formattedStart} - {formattedEnd}
                </p>
            ) : (
                <p className="text-gray-600">{formattedStart}</p>
            )}
        </div>
    );
};

export default SelectedDates;
