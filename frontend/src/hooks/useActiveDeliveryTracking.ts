import { useCallback, useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../redux/store/store";
import type { AppDispatch } from "../redux/store/store";
import { createLocationGetter } from "../services/location/locationSenderHandler";
import { watchGeolocationPermission } from "../utils/watchGeolocationPermission";

const useDeliveryTracking = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { t } = useTranslation();
    const activeOrder = useSelector(
        (s: RootState) => s.activeOrder.activeOrder,
    );

    const [shouldTrack, setShouldTrack] = useState(false);
    const [locationError, setLocationError] = useState<string | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const stopWatching = watchGeolocationPermission((status) => {
            setShouldTrack(status === "granted" && !!activeOrder);
        });
        return () => stopWatching?.();
    }, [activeOrder]);

    const clearTrackingInterval = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    useEffect(() => {
        if (!shouldTrack || !activeOrder) {
            clearTrackingInterval();
            return;
        }

        setLocationError(null);

        const tryGetLocation = createLocationGetter({
            order: activeOrder,
            dispatch,
            t,
            setLocationError,
        });

        tryGetLocation();

        if (!intervalRef.current) {
            intervalRef.current = setInterval(() => {
                tryGetLocation();
            }, 30_000);
        }

        return () => clearTrackingInterval();
    }, [shouldTrack, dispatch, t, clearTrackingInterval]);

    return {
        locationError,
        clearLocationError: () => setLocationError(null),
    };
};

export default useDeliveryTracking;
