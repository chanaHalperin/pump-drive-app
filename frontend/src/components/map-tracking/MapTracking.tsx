import React, { useMemo, useState } from "react";

import { useJsApiLoader } from "@react-google-maps/api";
import { useTranslation } from "react-i18next";

import useCurrentLocation from "../../hooks/useCurrentLocation";
import useTransportCoordinates from "../../hooks/useTransportCoordinates";
import type { PointOnMap } from "../../types/interfaces/MapTracking";
import Loading from "../Loading";
import Details from "./Details";
import LocationErrorModal from "./LocationErrorModal";
import MapView from "./MapView";

const MapTracking: React.FC = () => {
    const { t, i18n } = useTranslation();
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    const {
        destination,
        destinationName,
        loading: transportLoading,
        error: transportError,
    }: {
        destination: PointOnMap | null;
        destinationName: string;
        loading: boolean;
        error: string | null;
    } = useTransportCoordinates();

    const {
        currentLocation,
        status: geoStatus,
        error: geoError,
    } = useCurrentLocation();

    const [useFallback, setUseFallback] = useState(false);
    const originPosition = currentLocation || null;
    const [directions, setDirections] =
        useState<google.maps.DirectionsResult | null>(null);
    const lan = i18n.language || "en";
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: apiKey,
        language: lan,
    });

    const leg = useMemo(() => directions?.routes?.[0]?.legs?.[0], [directions]);
    const destinationAddress = leg?.end_address ?? "";
    const eta = leg?.duration?.text ?? "";

    if (!isLoaded || transportLoading) return <Loading />;

    if ((geoStatus === "denied" && !useFallback) || transportError) {
        const message = transportError || geoError;
        return (
            <LocationErrorModal
                message={message}
                action={
                    geoStatus === "denied"
                        ? {
                              label: t("MapTracking.error.continueFromDefault"),
                              onClick: () => setUseFallback(true),
                          }
                        : undefined
                }
            />
        );
    }

    return (
        <div className="relative">
            <MapView
                OriginDestination={{
                    origin: originPosition ?? undefined,
                    destination: destination!,
                }}
                directions={directions}
                onDirectionsReady={(result, status) => {
                    if (status === "OK" && result) setDirections(result);
                }}
            />

            <Details
                destinationName={destinationName}
                destinationAddress={destinationAddress}
                eta={eta}
                OriginDestination={{
                    origin: originPosition ?? null,
                    destination: destination!,
                }}
            />
        </div>
    );
};

export default MapTracking;
