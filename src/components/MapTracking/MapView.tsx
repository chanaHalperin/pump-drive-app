import {
  GoogleMap,
  Marker,
  DirectionsService,
  DirectionsRenderer,
} from "@react-google-maps/api";

interface MapViewProps {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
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
    center={origin}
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
          origin,
          destination,
          travelMode: google.maps.TravelMode.DRIVING,
        }}
        callback={onDirectionsReady}
      />
    )}

    {directions && <DirectionsRenderer directions={directions} />}
  </GoogleMap>
);

export default MapView;