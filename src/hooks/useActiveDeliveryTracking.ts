import { useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { updateActiveOrder } from "../redux/slices/ActiveOrder";
import { updateTransport } from "../redux/slices/TransportList";
import type { RootState } from "../redux/store/srore";
import type { AppDispatch } from "../redux/store/srore";
import { sendLocationToApi } from "../services/api/Mock";
import type { deliveryTrackingLocation } from "../types/interfaces/Data";

const useDeliveryTracking = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const activeOrder = useSelector((s: RootState) => s.activeOrder.activeOrder);

  const [shouldTrack, setShouldTrack] = useState(false);
  const [locationError, setlocationError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const checkPermissionAndSetShouldTrack = async () => {
      const permission = await navigator.permissions.query({
        name: "geolocation" as PermissionName,
      });
      setShouldTrack(permission.state === "granted" && !!activeOrder);

      permission.onchange = () => {
        setShouldTrack(permission.state === "granted" && !!activeOrder);
      };
    };

    checkPermissionAndSetShouldTrack();
  }, [activeOrder]);

  useEffect(() => {
    if (!shouldTrack) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const sendLocation = async (pos: GeolocationPosition) => {
      const { latitude, longitude } = pos.coords;

      const locationPayload: deliveryTrackingLocation = {
        OrderId: activeOrder!.id,
        PumpTruckId: activeOrder!.PumpTruckId ?? 1,
        Lat: latitude,
        Lng: longitude,
        Date: new Date().toISOString(),
      };

      try {
        await sendLocationToApi(locationPayload);
      } catch (error) {
        setlocationError(
          t("ActiveDeliveryTracking.LocationError", {
            error: error instanceof Error ? error.message : String(error),
          }),
        );
      }

      dispatch(
        updateTransport({
          ...activeOrder!,
          Lat: latitude,
          Lng: longitude,
        }),
      );
      dispatch(updateActiveOrder({ Lat: latitude, Lng: longitude }));
    };

    const tryGetLocation = () => {
      navigator.geolocation.getCurrentPosition(sendLocation, () => {}, {
        enableHighAccuracy: true,
      });
    };

    tryGetLocation();
    intervalRef.current = setInterval(tryGetLocation, 30_000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [shouldTrack]);

  return {
    locationError,
    clearLocationError: () => setlocationError(null),
  };
};

export default useDeliveryTracking;
