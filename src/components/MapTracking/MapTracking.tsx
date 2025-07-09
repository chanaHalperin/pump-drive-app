import { useJsApiLoader } from "@react-google-maps/api";
import { useState, useMemo } from "react";

import useTransportCoordinates from "../../hooks/useTransportCoordinates";
import Loading from "../Loading";
import LocationErrorModal from "./LocationErrorModal";
import useCurrentLocation from "../../hooks/useCurrentLocation";
import Details from "./Details";
import MapView from "./MapView";

const MapTracking = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const { origin, destination, destinationName, loading, error } = useTransportCoordinates();
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const { currentLocation, error: geoError } = useCurrentLocation();
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: apiKey });

  const currentPosition = currentLocation ?? origin!;
  const leg = useMemo(() => directions?.routes?.[0]?.legs?.[0], [directions]);
  const destinationAddress = leg?.end_address ?? "";
  const eta = leg?.duration?.text ?? "";

  if (!isLoaded || loading) return <Loading />;
  if (error || !origin || !destination) return <LocationErrorModal message={error} />;

  return (
    <div className="relative">
      <MapView
        origin={currentPosition}
        destination={destination}
        directions={directions}
        onDirectionsReady={(result, status) => {
          if (status === "OK" && result) {
            setDirections(result);
          } else {
            console.error("Directions request failed. Status:", status);
          }
        }}
      />

      {directions && (
        <Details
          destinationName={destinationName}
          destinationAddress={destinationAddress}
          eta={eta}
          origin={currentPosition}
          destination={destination}
        />
      )}
    </div>
  );
};

export default MapTracking;