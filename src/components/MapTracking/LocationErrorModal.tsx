import { useTranslation } from "react-i18next";
const LocationErrorModal = ({ message }: { message: string }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-red-100 p-4 text-red-800 rounded">
      <p>{message}</p>
      <p>{t('MapTracking.error.noLocation')}</p>
    </div>
  );
};
export default LocationErrorModal;