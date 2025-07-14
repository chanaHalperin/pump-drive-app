import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import TransportButton from './TransportButton';
import type {ButtonConfig} from '../types/interfaces/ButtonConfig';

const buttonConfigs: ButtonConfig[] = [
  { 
    name: 'Get Started', 
    validStatuses: [0, 1], 
    message: 'Only if status is Order/Awaiting Execution',
    action: () => { 
      alert('Get Started action'); 
     }
  },
  { 
    name: 'Change Status', 
    validStatuses: [0, 1, 2, 3, 4, 5], 
    message: 'Not possible after completion',
    action: (navigate) => {
      navigate('/status-selection'); 
    }
  },
  { 
    name: 'Edit', 
    validStatuses: [4, 5], 
    message: 'Only in "Settled" or "Start Pumping" status',
    action: () => { 
      alert('Edit action');
    }
  },
  { 
    name: 'Signature', 
    validStatuses: [6], 
    message: '"Finished" status required; after signing – "Order already signed" message is displayed',
    action: () => { 
      alert('Signature action');
     }
  },
  { 
    name: 'Map', 
    validStatuses: [2], 
    message: 'Only when status is "Get Started"',
    action: (navigate) => { 
      navigate('/map-tracking'); 
     }
  },
];

const TransportButtons: React.FC<{status:number}> = ({ status }) => {
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate(); 

  const handleButtonClick = (messageText: string, action?: (navigate: any) => void) => {
    if (action) {
      action(navigate);
    } else {
      setMessage(messageText);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="mt-5 flex flex-col items-center space-y-2">
        {buttonConfigs.map(({ name, validStatuses, message: msg, action }) => {
          const isDisabled = !validStatuses.includes(status);
          return (
            <TransportButton
              name={name} 
              onClick={() => {
                handleButtonClick(msg, isDisabled ? undefined : action);
              }} 
              className={`${
                isDisabled 
                  ? 'bg-gray-300 text-gray opacity-50 rounded-xl' 
                  : 'bg-green-600 text-white rounded-xl'
              } p-2`} 
            />
          );
        })}
      </div>
      {message && <div>{message}</div>}
    </div>
  );
};

export default TransportButtons;
