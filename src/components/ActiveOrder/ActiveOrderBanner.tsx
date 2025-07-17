import React from "react";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../../redux/store/srore";

const ActiveDeliveryBanner: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const activeOrderId = useSelector(
    (state: RootState) => state.activeOrder.activeOrder?.id,
  );
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-yellow-400 text-black p-4 flex flex-col items-center space-y-2 shadow-lg z-50">
      <div className="font-semibold text-lg">
        {t("ActiveDeliveryTracking.banner")}
      </div>

      <button
        onClick={() => navigate(`/delivery/${activeOrderId}`)}
        className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
      >
        {t("ActiveDeliveryTracking.navigation")}
      </button>
    </div>
  );
};

export default ActiveDeliveryBanner;
