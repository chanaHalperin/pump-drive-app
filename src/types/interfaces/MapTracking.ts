export interface LatLng { lat: number; lng: number; }
export interface OriginDestination { origin?: LatLng | null; destination: LatLng; }

export interface DetailsOnMap {
    destinationName: string;
    destinationAddress: string;
    eta: string;
    OriginDestination: OriginDestination;
}

export interface LocationErrorModalProps {
    message: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export interface MapViewProps {
    OriginDestination: OriginDestination;
    directions: google.maps.DirectionsResult | null;
    onDirectionsReady: (
        result: google.maps.DirectionsResult | null,
        status: google.maps.DirectionsStatus
    ) => void;
}