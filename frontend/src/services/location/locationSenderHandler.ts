import type { TOptions } from "i18next";

import { updateActiveOrder } from "../../redux/slices/ActiveOrder";
import { updateDriverTransport } from "../../redux/slices/TransportList";
import type { AppDispatch } from "../../redux/store/store";
import type { DriverTransport } from "../../types/interfaces/transport";
import { sendLocation } from "./locationSender";

type CreateLocationGetterArgs = {
    order: DriverTransport;
    dispatch: AppDispatch;
    t: (key: string, options?: TOptions) => string;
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
                        dispatch(
                            updateDriverTransport({ ...order, ...latLng }),
                        );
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
