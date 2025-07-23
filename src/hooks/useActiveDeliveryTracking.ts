import { useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { updateActiveOrder } from "../redux/slices/ActiveOrder";
import { updateTransport } from "../redux/slices/TransportList";
import type { RootState } from "../redux/store/srore";
import type { AppDispatch } from "../redux/store/srore";
import { sendLocationToApi } from "../services/api/Mock";
import type { deliveryTrackingLocation } from "../types/interfaces/Data";
import type { Transport } from "../types/interfaces/transport";

const useDeliveryTracking = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const activeOrder = useSelector((s: RootState) => s.activeOrder.activeOrder);

  const [shouldTrack, setShouldTrack] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const sendLocation = async (pos: GeolocationPosition, order: Transport) => {
    const { latitude, longitude } = pos.coords;

    const locationPayload: deliveryTrackingLocation = {
      OrderId: order.id,
      PumpTruckId: order.PumpTruckId ?? 1,
      Lat: latitude,
      Lng: longitude,
      Date: new Date().toISOString(),
    };

    try {
      await sendLocationToApi(locationPayload);
    } catch (error) {
      setLocationError(
        t("ActiveDeliveryTracking.LocationError", {
          error: error instanceof Error ? error.message : String(error),
        }),
      );
    }

    dispatch(updateTransport({ ...order, Lat: latitude, Lng: longitude }));
    dispatch(updateActiveOrder({ Lat: latitude, Lng: longitude }));
  };

  const tryGetLocation = () => {
    if (!activeOrder) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => sendLocation(pos, activeOrder),
      (err) => {
        console.warn("Geolocation error:", err);
        setLocationError(err.message);
      },
      { enableHighAccuracy: true },
    );
  };

  useEffect(() => {
    const checkPermission = async () => {
      const permission = await navigator.permissions.query({
        name: "geolocation" as PermissionName,
      });

      const update = () => {
        setShouldTrack(permission.state === "granted" && !!activeOrder);
      };

      update();
      permission.onchange = update;
    };

    checkPermission();
  }, [activeOrder]);

  useEffect(() => {
    if (!shouldTrack) {
      clearTrackingInterval();
      return;
    }

    tryGetLocation();
    intervalRef.current = setInterval(tryGetLocation, 30_000);

    return clearTrackingInterval;
  }, [shouldTrack, activeOrder]);

  const clearTrackingInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return {
    locationError,
    clearLocationError: () => setLocationError(null),
  };
};

export default useDeliveryTracking;
