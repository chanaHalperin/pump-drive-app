import React, { useState } from "react";
import ExternalNavigation from "./ExternalNavigation";
import type { LatLng } from "../../types/interfaces/LatLng";
import { useTranslation } from "react-i18next";

interface DetailsProps {
  destinationName: string;
  destinationAddress: string;
  eta: string;
  origin: LatLng | null;
  destination: LatLng | null;
}

const Details = React.memo(({ destinationName, destinationAddress, eta, origin, destination }: DetailsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const translatedEta = eta
    .replace(/\bdays?\b/g, match => t(`MapTracking.time.${match}`))
    .replace(/\bhours?\b/g, match => t(`MapTracking.time.${match}`))
    .replace(/\bmins?\b/g, match => t(`MapTracking.time.${match}`));

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-10 text-sm md:text-base" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-blue-600 text-white py-2 rounded-xl shadow-lg hover:bg-blue-700 transition"
      >
        🧭 {t('MapTracking.details.title')}
      </button>

      {isOpen && (
        <div className="mt-2 bg-white shadow-lg rounded-xl p-4 transition-all duration-300 ease-in-out">
          {i18n.language === 'he' && <div><strong>{t("MapTracking.details.name")}:</strong> {destinationName}</div>}
          {i18n.language === 'en' && <div><strong>{t("MapTracking.details.address")}:</strong> {destinationAddress}</div>}
          {i18n.language === 'en' && <div><strong>{t("MapTracking.details.ETA")}:</strong> {eta}</div>}
          {i18n.language === 'he' && <div><strong>{t("MapTracking.details.ETA")}:</strong> {translatedEta}</div>}

          {origin && destination && (
            <div className="mt-4">
              <ExternalNavigation origin={origin} destination={destination} />
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default Details;