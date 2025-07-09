import { useState, useEffect } from "react";
import type { LatLng } from "../types/interfaces/LatLng";

export default function useCurrentLocation() {
  const [currentLocation, setCurrentLocation] = useState<LatLng | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("המכשיר אינו תומך בגישה למיקום");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        setCurrentLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      err => {
        setError("יש לאפשר גישה למיקום כדי לראות את המפה");
      },
      { enableHighAccuracy: true }
    );
  }, []);

  return { currentLocation, error };
}