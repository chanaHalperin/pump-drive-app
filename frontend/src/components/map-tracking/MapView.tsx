import {
    DirectionsRenderer,
    DirectionsService,
    GoogleMap,
    Marker,
} from "@react-google-maps/api";

import type { MapViewProps } from "../../types/interfaces/MapTracking";

const containerStyle = {
    width: "auto",
    height: "100vh",
};

const MapView = (props: MapViewProps) => {
    const { OriginDestination, directions, onDirectionsReady } = props;
    const { origin, destination } = OriginDestination;

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={origin ?? destination}
            zoom={13}
            options={{
                gestureHandling: "greedy",
                scrollwheel: true,
                disableDefaultUI: false,
            }}
        >
            {origin && <Marker position={origin} />}
            <Marker position={destination} />

            {origin && !directions && (
                <DirectionsService
                    options={{
                        origin: origin,
                        destination: destination,
                        travelMode: google.maps.TravelMode.DRIVING,
                    }}
                    callback={onDirectionsReady}
                />
            )}

            {directions && origin && (
                <DirectionsRenderer directions={directions} />
            )}
        </GoogleMap>
    );
};
export default MapView;
