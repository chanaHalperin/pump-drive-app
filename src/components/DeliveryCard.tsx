import React from 'react';
import { LuMapPin } from "react-icons/lu";


interface Delivery {
  location: string;
  date: Date;
  status: string;
  color: string;
}

interface DeliveryCardProps {
  delivery: Delivery;
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery }) => {
  const { location, date, status, color } = delivery;
  const localDate = new Date(date).toLocaleString();

  return (
    <div className={`p-4 m-4 border-green-600 border-4 rounded-xl shadow-md `}>
      < LuMapPin />
      <div className="mb-2">
        <span className={`font-bold ${status === 'active' ? 'animate-pulse' : ''}`}>
          {status}
        </span>
      </div>
      <div className="mb-2">
        <span className="text-gray-600">{localDate}</span>
      </div>
      <div className="mb-2">
        <span className="text-gray-800">{location}</span>
      </div>
      <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-400 transition-colors">
        Open Map
      </button>
    </div>
  );
};

export default DeliveryCard;
