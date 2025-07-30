import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { updateJustLogin } from "../../redux/slices/ActiveOrder";
import type { AppDispatch, RootState } from "../../redux/store/store";
import { watchGeolocationPermission } from "../../utils/watchGeolocationPermission";
import AskLocation from "./AskLocation";
import EnableTracking from "./EnableTracking";
import ShowBanner from "./ShowBanner&Link";

type PermissionStatus = "granted" | "denied" | null;

const ActiveDeliveryTracker: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { activeOrder, justLogin } = useSelector(
        (s: RootState) => s.activeOrder,
    );
    const [permissionStatus, setPermissionStatus] =
        useState<PermissionStatus>(null);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        if (!activeOrder) return setPermissionStatus(null);
        const removeListener = watchGeolocationPermission(setPermissionStatus);
        return () => removeListener?.();
    }, [activeOrder]);

    useEffect(() => {
        if (!activeOrder || !justLogin) return;
        setShowBanner(true);
        const t = setTimeout(() => {
            setShowBanner(false);
            dispatch(updateJustLogin(false));
        }, 8000);
        return () => clearTimeout(t);
    }, [activeOrder, justLogin, dispatch]);

    return (
        <>
            {activeOrder && permissionStatus === null && (
                <AskLocation
                    onStatus={(s) => setPermissionStatus(s as PermissionStatus)}
                />
            )}
            {activeOrder && permissionStatus === "granted" && (
                <EnableTracking />
            )}
            {showBanner && <ShowBanner />}
        </>
    );
};

export default ActiveDeliveryTracker;
