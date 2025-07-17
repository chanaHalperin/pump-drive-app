import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { sendLocationToApi } from "../services/api/Mock";
import type { deliveryTrackingLocation } from "../types/interfaces/Data";
import { useDispatch, useSelector } from "react-redux";
import { updateTransport } from "../redux/slices/TransportList";
import { updateActiveOrder } from "../redux/slices/ActiveOrder";
import type { RootState } from "../redux/store/srore";
import type { AppDispatch } from "../redux/store/srore";

const useDeliveryTracking = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const activeOrder = useSelector((s: RootState) => s.activeOrder.activeOrder);

  const [locationError, setLocationError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [hasRequested, setHasRequested] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const prevPermissionRef = useRef<PermissionState | null>(null);

  const checkPermission = async () => {
    try {
      const status = await navigator.permissions.query({ name: "geolocation" as PermissionName });
      const current = status.state;
      const prev = prevPermissionRef.current;

      if (prev === "granted" && current === "denied")
        setHasRequested(false);

      prevPermissionRef.current = current;
      setHasPermission(current === "granted");

      status.onchange = () => {
        const newState = status.state;
        if (prevPermissionRef.current === "granted" && newState === "denied")
          setHasRequested(false);

        prevPermissionRef.current = newState;
        setHasPermission(newState === "granted");
      };
    } catch {
      setHasPermission(null);
    }
  };

  const requestPermission = () => {
    if (hasRequested) return;

    setHasRequested(true);

    navigator.geolocation.getCurrentPosition(
      () => {
        setHasPermission(true);
      },
      () => {
        setHasPermission(false);
        setLocationError(t("MapTracking.error.noLocation"));
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    if (activeOrder) {
      checkPermission();
    }
  }, [activeOrder]);

  useEffect(() => {
    if (activeOrder && hasPermission === false && !hasRequested) 
      requestPermission();
  }, [activeOrder, hasPermission, hasRequested]);

  useEffect(() => {
    if (!activeOrder || !hasPermission) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const sendLocation = async (pos: GeolocationPosition) => {
      const { latitude, longitude } = pos.coords;

      const locationPayload: deliveryTrackingLocation = {
        OrderId: activeOrder.id,
        PumpTruckId: activeOrder.PumpTruckId ?? 1,
        Lat: latitude,
        Lng: longitude,
        Date: new Date().toISOString(),
      };

      try {
        await sendLocationToApi(locationPayload);
      } catch {
        setLocationError(t("MapTracking.error.generic"));
      }

      dispatch(
        updateTransport({
          id: activeOrder.id,
          Lat: latitude,
          Lng: longitude, })  );
      dispatch(
        updateActiveOrder({
          Lat: latitude,
          Lng: longitude, }) ); };

    const handleError = (error: GeolocationPositionError) => {
      if (error.code === error.PERMISSION_DENIED) {
        setLocationError(t("MapTracking.error.noLocation"));
        setHasPermission(false);
      } else {
        setLocationError(t("MapTracking.error.generic"));
      }
    };

    const getAndSendLocation = () => {
      navigator.geolocation.getCurrentPosition(sendLocation, handleError, {
        enableHighAccuracy: true,
      });
    };

    getAndSendLocation();
    intervalRef.current = setInterval(getAndSendLocation, 5_000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [activeOrder, hasPermission, t, dispatch]);

  return {
    locationError,
    clearLocationError: () => setLocationError(null),
  };
};

export default useDeliveryTracking;
