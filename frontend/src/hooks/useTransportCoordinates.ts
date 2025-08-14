import { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

import type { RootState } from "../redux/store/store";
import type { PointOnMap } from "../types/interfaces/MapTracking";
import getCoordinatesFromAddress from "../utils/mapHelpers";

const useTransportCoordinates = () => {
    const transportId = useSelector((s: RootState) => s.user.user?.transportId);
    const transports = useSelector(
        (s: RootState) => s.transport.driverTransportList,
    );
    const { t } = useTranslation();

    const [destination, setDestination] = useState<PointOnMap | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [destinationName, setDestinationName] = useState("");

    useEffect(() => {
        const fetchCoordinates = async () => {
            try {
                const t = transports.find((t) => t.id === transportId);
                if (!t) return;

                const destCoords = await getCoordinatesFromAddress(
                    t.destination,
                );

                setDestination(destCoords);
                setDestinationName(t.destination || "");
            } catch {
                setError(t("MapTracking.error.failConvertAddress"));
            } finally {
                setLoading(false);
            }
        };

        if (transportId && transports.length) fetchCoordinates();
    }, [transportId, transports]);

    return { destination, destinationName, loading, error };
};
export default useTransportCoordinates;
