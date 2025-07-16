import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import { useNavigate } from "react-router-dom";

import buttonConfigs from "../../config/buttonConfigs";
import { Button } from "../ui/button";

const TransportButtons: React.FC<{ status: number }> = ({ status }) => {
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "he" ? "rtl" : "ltr";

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
    <div className="flex flex-col items-center space-y-2" style={{ direction }}>
      <div className="mt-5 flex flex-col items-center space-y-2">
        {buttonConfigs.map(({ name, validStatuses, message: msg, action }) => {
          const isDisabled = !validStatuses.includes(status);
          return (
            <Button
              key={name}
              onClick={() => {
                handleButtonClick(t(msg), isDisabled ? undefined : action);
              }}
              className={`${
                isDisabled
                  ? "bg-gray-300 text-gray opacity-50 rounded-xl"
                  : "bg-green-600 text-white rounded-xl"
              } p-2`}
            >
             { t(name)}
            </Button>
          );
        })}
      </div>
      {message && <div>{message}</div>}
    </div>
  );
};

export default TransportButtons;
