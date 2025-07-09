import {
  GoogleMap,
  Marker,
  DirectionsService,
  DirectionsRenderer,
} from "@react-google-maps/api";
import type { LatLng } from "../../types/interfaces/LatLng";

interface MapViewProps {
  origin: LatLng;
  destination: LatLng;
  directions: google.maps.DirectionsResult | null;
  onDirectionsReady: (
    result: google.maps.DirectionsResult | null,
    status: google.maps.DirectionsStatus
  ) => void;
}

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const MapView = ({ origin, destination, directions, onDirectionsReady }: MapViewProps) => (
  <GoogleMap
    mapContainerStyle={containerStyle}
    center={origin!}
    zoom={13}
    options={{
      gestureHandling: "greedy",
      scrollwheel: true,
      disableDefaultUI: false,
    }}
  >
    <Marker position={origin} />
    <Marker position={destination} />

    {!directions && (
      <DirectionsService
        options={{
          origin: origin,
          destination: destination,
          travelMode: google.maps.TravelMode.DRIVING,
        }}
        callback={onDirectionsReady}
      />
    )}

    {directions && <DirectionsRenderer directions={directions} />}
  </GoogleMap>
);

export default MapView;