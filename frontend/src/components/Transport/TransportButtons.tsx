import React, { useState } from "react";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import buttonConfigs from "../../config/buttonConfigs";
import StatusSelection from "../status-selection/StatusSelection";
import { Button } from "../ui/button";

const TransportButtons: React.FC<{ status: number; transportId: string }> = ({
    status,
    transportId,
}) => {
    const [message, setMessage] = useState<string | null>(null);
    const [Status, setStatus] = useState<number>(status);
    const [isStatusPopupOpen, setIsStatusPopupOpen] = useState(false);

    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const direction = i18n.language === "he" ? "rtl" : "ltr";

    const handleButtonClick = (
        buttonName: string,
        messageText: string,
        action?: (navigate: ReturnType<typeof useNavigate>) => void,
        isDisabled?: boolean,
    ) => {
        if (isDisabled) {
            setMessage(messageText);
            setTimeout(() => setMessage(null), 3000);
            return;
        }

        if (buttonName === "TransportButtons.Change_Status") {
            setIsStatusPopupOpen(true);
            return;
        }

        if (action) action(navigate);
    };

    return (
        <div
            className="flex flex-col items-center space-y-2"
            style={{ direction }}
        >
            <div className="mt-5 flex flex-row items-center space-x-1">
                {buttonConfigs.map(
                    ({ name, validStatuses, message: msg, action }) => {
                        const isDisabled = !validStatuses.includes(Status);
                        return (
                            <Button
                                key={name}
                                disabled={isDisabled}
                                onClick={() => {
                                    if (isDisabled) return;
                                    handleButtonClick(name, t(msg), action);
                                }}
                                className={`${
                                    isDisabled
                                        ? "bg-gray-300 text-gray opacity-50 rounded-xl"
                                        : "bg-green-600 text-white rounded-xl"
                                } p-2`}
                            >
                                {t(name)}
                            </Button>
                        );
                    },
                )}
            </div>

            {message && <div>{message}</div>}

            {isStatusPopupOpen && (
                <StatusSelection
                    transportId={transportId}
                    onClose={(result: "real" | "mock") => {
                        setIsStatusPopupOpen(false);
                        if (result === "real") setStatus(Status + 1);
                        setTimeout(() => setMessage(null), 3000);
                    }}
                />
            )}
        </div>
    );
};

export default TransportButtons;
