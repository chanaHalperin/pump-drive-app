import { useState } from "react";
import { useTranslation } from "react-i18next";

import StatusSelection from "./StatusSelection";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export default function NavigationTester() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handlePopupClose = () => {
    setIsPopupOpen(false);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => setIsPopupOpen(true)}>
        open status-selection popUp
      </button>
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-xl p-6 shadow-lg animate-popup-fade-in w-full max-w-md">
            <StatusSelection onClose={handlePopupClose} />
          </div>
        </div>
      )}
      <Button
          onClick={() => navigate("/transport/2")}
          className="absolute top-[3vw] ltr:right-[3vw] rtl:left-[3vw] bg-[#3b5998] text-white border-none rounded-[1vw] py-[1vw] px-[3vw] cursor-pointer font-semibold min-w-[12vw] hover:bg-[#2b3a55]"
        >
          {t("StatusSelection.buttons.back")}
        </Button>
    </div>
  );
}
