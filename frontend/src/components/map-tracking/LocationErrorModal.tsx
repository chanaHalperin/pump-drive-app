import React from "react";

import type { LocationErrorModalProps } from "../../types/interfaces/MapTracking";

const LocationErrorModal: React.FC<LocationErrorModalProps> = ({
    message,
    action,
}) => (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-sm w-[90%]">
            <p className="text-red-700 mb-4">{message}</p>
            {action && (
                <button
                    onClick={action.onClick}
                    className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                    {action.label}
                </button>
            )}
        </div>
    </div>
);

export default LocationErrorModal;
