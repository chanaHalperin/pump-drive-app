import type { DriverTransport } from "../../types/interfaces/transport";
import { sendLocationToApi } from "../api/Mock";

export const sendLocation = async ({
    pos,
    order,
    onError,
    onUpdate,
}: {
    pos: GeolocationPosition;
    order: DriverTransport;
    onError: (error: string) => void;
    onUpdate: (latLng: { Lat: number; Lng: number }) => void;
}) => {
    const { latitude, longitude } = pos.coords;

    const locationPayload = {
        OrderId: order.id,
        PumpTruckId: order.PumpTruckId ?? 1,
        Lat: latitude,
        Lng: longitude,
        Date: new Date().toISOString(),
    };

    try {
        await sendLocationToApi(locationPayload);
    } catch (error) {
        if (error instanceof Error) {
            onError(error.message);
        } else {
            onError(String(error));
        }
        return;
    }

    onUpdate({ Lat: latitude, Lng: longitude });
};
