import React from 'react';

interface DetailProps {
  label: string;
  value: string | Date | number | null | undefined;
  formatValue: (value: string | Date | number | null | undefined) => string;
}

const Detail: React.FC<DetailProps> = ({ label, value, formatValue }) => {
  return (
    <div>
      <p className="font-bold">{label}</p>
      <p className="font-thin">{formatValue(value)}</p>
    </div>
  );
};

export default Detail;