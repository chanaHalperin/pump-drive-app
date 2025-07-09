import React from 'react';
import { LuMapPin } from "react-icons/lu";
import type { DeliveryCardProps } from '../types/interfaces/IDeliveryCard';
import '../redux/slices/Statuses';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

interface Status {
    statuses: Status[];
    id: number;
    description: string;
}

interface Statuses {
    status: Status;
    statuses: Status[];
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery }) => {
  const { location, date, status, color } = delivery;
  const localDate = new Date(date).toLocaleDateString();
  const localTime = new Date(date).toLocaleTimeString();
  const statuses = useSelector((state: Statuses) => state.status.statuses);
  const statusDescription = statuses.find((s: Status) => s.id === status)?.description || 'Unknown';
  const navigate = useNavigate();

  return (
    <div className="flex justify-center">
      <div className="m-2 p-4 border-2 border-green-600 rounded-3xl shadow-md flex flex-row w-96 h-24"
        onClick={() => navigate(`/transport/${delivery.id}`)}
      >
        <button className='flex-none'>
          <LuMapPin className="text-green-600 text-5xl" />
          <span className="text-gray-800 text-lg">{location}</span>
        </button>

        <div className="flex flex-1 justify-center">
          <span className={`${color} rounded-2xl p-1 mb-2 font-bold text-md ${status === 6 ? 'animate-pulse' : ''}`}>
            {statusDescription}
          </span>
        </div>

        <div className="text-right flex-none">
          <div className="font-bold text-lg">{localDate}</div>
          <div className="text-gray-600">{localTime}</div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryCard;
