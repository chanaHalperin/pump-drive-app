import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import buttonConfigs from "../config/buttonConfigs";
import { Button } from "./ui/button";

const TransportButtons: React.FC<{ status: number }> = ({ status }) => {
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleButtonClick = (
    messageText: string,
    action?: (navigate: ReturnType<typeof useNavigate>) => void,
  ) => {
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
            <Button
              key={name}
              onClick={() => {
                handleButtonClick(msg, isDisabled ? undefined : action);
              }}
              className={`${
                isDisabled
                  ? "bg-gray-300 text-gray opacity-50 rounded-xl"
                  : "bg-green-600 text-white rounded-xl"
              } p-2`}
            >
              {name}
            </Button>
          );
        })}
      </div>
      {message && <div>{message}</div>}
    </div>
  );
};

export default TransportButtons;
