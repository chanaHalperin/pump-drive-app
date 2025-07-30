export interface PointOnMap {
    lat: number;
    lng: number;
}
export interface OriginDestination {
    origin?: PointOnMap | null;
    destination: PointOnMap;
}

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
        status: google.maps.DirectionsStatus,
    ) => void;
}
