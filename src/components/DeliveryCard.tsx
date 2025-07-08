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
  const localDate = new Date(date).toLocaleDateString();
  const localTime = new Date(date).toLocaleTimeString(); 

  return (
    <div className="m-2 p-4 border-2 border-green-600 rounded-3xl shadow-md flex flex-row max-w-sm h-24">

      <button className='flex-none'>
        <LuMapPin className="text-green-600 text-5xl" />
        <span className="text-gray-800 text-lg">{location}</span>
      </button>

      <div className="flex flex-1 justify-center">
        <span className={`${color} rounded-2xl p-1 mb-2 font-bold text-2xl ${status === 'active' ? 'animate-pulse' : ''}`}>
          {status}
        </span>
      </div>
      
      <div className="text-right flex-none">
        <div className="font-bold text-lg">{localDate}</div>
        <div className="text-gray-600">{localTime}</div>
      </div>
    </div>
  );
};

export default DeliveryCard;