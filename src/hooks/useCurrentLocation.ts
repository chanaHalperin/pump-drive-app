import { useState, useEffect, useCallback } from "react";
import type { LatLng } from "../types/interfaces/MapTracking";
import { useTranslation } from "react-i18next";

export default function useCurrentLocation(defaultPosition: LatLng) {
  const [currentLocation, setCurrentLocation] = useState<LatLng | null>(null);
  const [error, setError] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "requesting" | "granted" | "denied">("idle");
  const { t } = useTranslation();

  const requestPermission = useCallback(() => {
    if (!navigator.geolocation) {
      setError(t("MapTracking.error.noLocation"));
      setStatus("denied");
      return;
    }
    setStatus("requesting");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCurrentLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setStatus("granted");
      },
      () => {
        setError(t("MapTracking.error.noLocation"));
        setStatus("denied");
      },
      { enableHighAccuracy: true }
    );
  }, [t]);

  useEffect(() => {
    if (status === "idle") {
      requestPermission();
    }
  }, [status, requestPermission]);

  return {
    currentLocation: status === "granted" ? currentLocation : null,
    status,
    error,
    requestPermission,
    defaultPosition
  };
}