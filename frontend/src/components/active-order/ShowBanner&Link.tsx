import React from "react";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../../redux/store/store";

const ShowBanner: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const activeOrderId = useSelector(
        (state: RootState) => state.activeOrder.activeOrder?.id,
    );

    return (
        <div className="fixed bottom-4 left-4 right-4 bg-green-100 border border-green-400 text-green-900 p-3 rounded-lg shadow-md flex flex-col items-center space-y-2 z-50">
            <div className="text-sm font-medium text-center">
                {t("ActiveDeliveryTracking.banner")}
            </div>

            <button
                onClick={() => navigate(`/transport/${activeOrderId}`)}
                className="bg-green-600 text-white text-sm px-4 py-1.5 rounded-md hover:bg-green-700 transition"
            >
                {t("ActiveDeliveryTracking.navigation")}
            </button>
        </div>
    );
};

export default ShowBanner;
