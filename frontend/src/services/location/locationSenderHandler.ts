import { updateActiveOrder } from "../../redux/slices/ActiveOrder";
import { updateTransport } from "../../redux/slices/TransportList";
import type { AppDispatch } from "../../redux/store/store";
import type { Transport } from "../../types/interfaces/transport";
import { sendLocation } from "./locationSender";

type CreateLocationGetterArgs = {
    order: Transport;
    dispatch: AppDispatch;
    t: (key: string, options?: any) => string;
    setLocationError: (msg: string) => void;
};

export const createLocationGetter = ({
    order,
    dispatch,
    t,
    setLocationError,
}: CreateLocationGetterArgs) => {
    return () => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                sendLocation({
                    pos,
                    order,
                    onError: (err) => {
                        setLocationError(
                            t("ActiveDeliveryTracking.LocationError", {
                                error: err,
                            }),
                        );
                    },
                    onUpdate: (latLng) => {
                        dispatch(updateTransport({ ...order, ...latLng }));
                        dispatch(updateActiveOrder(latLng));
                    },
                });
            },
            (err) => {
                console.warn("Geolocation error:", err);
                setLocationError(err.message);
            },
            { enableHighAccuracy: true },
        );
    };
};
