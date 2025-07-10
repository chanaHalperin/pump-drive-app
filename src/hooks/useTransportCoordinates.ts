import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from "../redux/store/srore";
import getCoordinatesFromAddress from '../utils/mapHelpers';
import type { LatLng } from '../types/interfaces/MapTracking';
import { useTranslation } from 'react-i18next';

const useTransportCoordinates = () => {
  const transportId = useSelector((s: RootState) => s.user.user?.transportId);
  const transports = useSelector((s: RootState) => s.transports.transportList);
  const { t } = useTranslation();

  const [origin, setOrigin] = useState<LatLng | null>(null);
  const [destination, setDestination] = useState<LatLng | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [destinationName, setDestinationName] = useState("");

  useEffect(() => {
    const fetchCoordinates  = async () => {
      try {
        const t = transports.find(t => t.id === transportId);
        if (!t) return;

        const originCoords = await getCoordinatesFromAddress(t.origin);
        const destCoords = await getCoordinatesFromAddress(t.destination);

        setOrigin(originCoords);
        setDestination(destCoords);
        setDestinationName(t.destination || "");
      } catch {
        setError(t('MapTracking.error.failConvertAddress'));
      } finally {
        setLoading(false);
      }
    };

    if (transportId && transports.length) fetchCoordinates();
  }, [transportId, transports]);

  return { origin, destination, destinationName, loading, error };
};
export default useTransportCoordinates;