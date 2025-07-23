import { sendLocationToApi } from "../api/Mock";
import type { Transport } from "../../types/interfaces/transport";

export const sendLocation = async ({
  pos,
  order,
  onError,
  onUpdate,
}: {
  pos: GeolocationPosition;
  order: Transport;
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
  } catch (error: unknown) {
    onError(error instanceof Error ? error.message : String(error));
    return;
  }

  onUpdate({ Lat: latitude, Lng: longitude });
};
