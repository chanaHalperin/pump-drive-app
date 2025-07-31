import React from "react";

interface DetailProps {
    label: string;
    value: string | Date | number | null | undefined;
}

const Detail: React.FC<DetailProps> = ({ label, value }) => {
    const formatValue = (
        value: string | Date | number | null | undefined,
    ): string => (value == null || value === 0 ? "None" : String(value));

    return (
        <div>
            <p className="font-bold">{label}</p>
            <p className="font-thin">{formatValue(value)}</p>
        </div>
    );
};

export default Detail;
