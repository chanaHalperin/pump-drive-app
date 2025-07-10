import React, { useState, useMemo } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { useTranslation } from "react-i18next";
import useTransportCoordinates from "../../hooks/useTransportCoordinates";
import useCurrentLocation from "../../hooks/useCurrentLocation";
import Loading from "../Loading";
import LocationErrorModal from "./LocationErrorModal";
import MapView from "./MapView";
import Details from "./Details";

const MapTracking: React.FC = () => {
  const { t } = useTranslation();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const {
    origin: defaultOrigin,
    destination,
    destinationName,
    loading: transportLoading,
    error: transportError,
  } = useTransportCoordinates();

  const {
    currentLocation,
    status: geoStatus,
    error: geoError,
    defaultPosition,
  } = useCurrentLocation(defaultOrigin!);

  const [useFallback, setUseFallback] = useState(false);
  const originPosition = currentLocation || (useFallback ? defaultPosition : null);

  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: apiKey });

  const leg = useMemo(() => directions?.routes?.[0]?.legs?.[0], [directions]);
  const destinationAddress = leg?.end_address ?? "";
  const eta = leg?.duration?.text ?? "";

  if (!isLoaded || transportLoading) return <Loading />;

  if ((geoStatus === 'denied' && !useFallback) || transportError) {
    const message = transportError || geoError;
    return (
      <LocationErrorModal
        message={message}
        action={
          geoStatus === 'denied'
            ? { label: t('MapTracking.error.continueFromDefault'), onClick: () => setUseFallback(true) }
            : undefined
        }
      />
    );
  }

  return (
    <div className="relative">
      <MapView
        OriginDestination={{ origin: originPosition!, destination: destination! }}
        directions={directions}
        onDirectionsReady={(result, status) => {
          if (status === 'OK' && result) setDirections(result);
        }}
      />
      {directions && (
        <Details
          destinationName={destinationName}
          destinationAddress={destinationAddress}
          eta={eta}
          OriginDestination={{ origin: originPosition!, destination: destination! }}
        />
      )}
    </div>
  );
};

export default MapTracking;