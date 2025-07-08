import { useJsApiLoader } from "@react-google-maps/api";
import { useState, useMemo } from "react";

import useTransportCoordinates from "../../hooks/useTransportCoordinates";
import Loading from "../Loading";
import LocationErrorModal from "./LocationErrorModal";
import Details from "./Details";
import MapView from "./MapView";

const MapTracking = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const { origin, destination, destinationName, loading, error } = useTransportCoordinates();
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);

  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: apiKey });

  const leg = useMemo(() => directions?.routes?.[0]?.legs?.[0], [directions]);
  const destinationAddress = leg?.end_address ?? "";
  const eta = leg?.duration?.text ?? "";

  if (!isLoaded || loading) return <Loading />;
  if (error || !origin || !destination) return <LocationErrorModal message={error} />;

  return (
    <div className="relative">
      <MapView
        origin={origin}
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
          origin={origin}
          destination={destination}
        />
      )}
    </div>
  );
};

export default MapTracking;