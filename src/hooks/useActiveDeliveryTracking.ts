// import { useEffect, useState } from "react";
// import useCurrentLocation from "./useCurrentLocation";
// import { useTranslation } from "react-i18next";
// import { sendLocationToApi } from "../services/api/Mock";
// import type { deliveryTrackingLocation } from "../types/interfaces/Data";
// import { useDispatch, useSelector } from "react-redux";
// import { updateTransport } from "../redux/slices/TransportList";
// import type { RootState } from "../redux/store/srore";
// import type { AppDispatch } from "../redux/store/srore";

// const useDeliveryTracking = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { t } = useTranslation();
//   const { status, requestPermission } = useCurrentLocation();
//   const [locationError, setLocationError] = useState<string | null>(null);

//   const activeOrder = useSelector((s: RootState) => s.activeOrder.activeOrder);

//   const shouldTrack = status === "granted" && activeOrder !== null;

//   useEffect(() => {
//     if (status === "idle") {
//       requestPermission();
//     }
//   }, [status, requestPermission]);

//   useEffect(() => {
//     console.log("before !shouldTrack || !activeOrder", shouldTrack, activeOrder);
//     if (!shouldTrack || !activeOrder) return;
//     console.log("Tracking active order:", activeOrder.id);

//     const sendLocation = async (pos: GeolocationPosition) => {
//       const { latitude, longitude } = pos.coords;

//       const locationPayload: deliveryTrackingLocation = {
//         OrderId: activeOrder.id,
//         PumpTruckId: activeOrder.PumpTruckId ?? 1,
//         Lat: latitude,
//         Lng: longitude,
//         Date: new Date().toISOString(),
//       };

//       try {
//         await sendLocationToApi(locationPayload);
//         console.log("after sendLocationToApi");

//       } catch (error) {
//         setLocationError(t("MapTracking.error.generic"));
//       }

//       dispatch(
//         updateTransport({
//           id: activeOrder.id,
//           Lat: latitude,
//           Lng: longitude,
//         })
//       );
//     };

//     const handleError = (error: GeolocationPositionError) => {
//       if (error.code === error.PERMISSION_DENIED) {
//         setLocationError(t("MapTracking.error.noLocation"));
//       } else {
//         setLocationError(t("MapTracking.error.generic"));
//       }
//     };

//     const getAndSendLocation = () => {
//       navigator.geolocation.getCurrentPosition(sendLocation, handleError, {
//         enableHighAccuracy: true,
//       });
//     };

//     getAndSendLocation();
//     const intervalId = setInterval(getAndSendLocation, 30_000);

//     return () => clearInterval(intervalId);
//   }, [shouldTrack, activeOrder, t, dispatch]);

//   return {
//     locationError,
//     clearLocationError: () => setLocationError(null),
//   };
// };

// export default useDeliveryTracking;
import { useEffect, useRef, useState } from "react";
import useCurrentLocation from "./useCurrentLocation";
import { useTranslation } from "react-i18next";
import { sendLocationToApi } from "../services/api/Mock";
import type { deliveryTrackingLocation } from "../types/interfaces/Data";
import { useDispatch, useSelector } from "react-redux";
import { updateTransport } from "../redux/slices/TransportList";
import type { RootState } from "../redux/store/srore";
import type { AppDispatch } from "../redux/store/srore";

const useDeliveryTracking = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { status, requestPermission } = useCurrentLocation();
  const [locationError, setLocationError] = useState<string | null>(null);

  const activeOrder = useSelector((s: RootState) => s.activeOrder.activeOrder);
  const shouldTrack = status === "granted" && activeOrder !== null;

  // שמור רפרנס לאינטרוול כדי לעצור אותו כשצריך
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (status === "idle") {
      requestPermission();
    }
  }, [status, requestPermission]);

  useEffect(() => {
    if (!shouldTrack || !activeOrder) {
      // תנאי חדש: אם לא צריך לעקוב — עצור את ה־interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        console.log("Stopped tracking due to condition change");
      }
      return;
    }

    console.log("Started tracking order:", activeOrder.id);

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
        console.log("Location sent:", locationPayload);
      } catch (error) {
        setLocationError(t("MapTracking.error.generic"));
      }

      dispatch(
        updateTransport({
          id: activeOrder.id,
          Lat: latitude,
          Lng: longitude,
        })
      );
    };

    const handleError = (error: GeolocationPositionError) => {
      if (error.code === error.PERMISSION_DENIED) {
        setLocationError(t("MapTracking.error.noLocation"));
      } else {
        setLocationError(t("MapTracking.error.generic"));
      }
    };

    const getAndSendLocation = () => {
      navigator.geolocation.getCurrentPosition(sendLocation, handleError, {
        enableHighAccuracy: true,
      });
    };

    // שליחה ראשונית
    getAndSendLocation();

    // שליחה כל 30 שניות
    intervalRef.current = setInterval(() => {
      console.log("Sending location (interval)...");
      getAndSendLocation();
    }, 30_000);

    // ניקוי כשמשתנה או יוצא מה־component
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        console.log("Cleaned up tracking interval");
      }
    };
  }, [shouldTrack, activeOrder?.id, t, dispatch]);

  return {
    locationError,
    clearLocationError: () => setLocationError(null),
  };
};

export default useDeliveryTracking;

