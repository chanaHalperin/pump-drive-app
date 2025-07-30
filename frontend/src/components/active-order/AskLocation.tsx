import { useEffect } from "react";

import { useDispatch } from "react-redux";

import useCurrentLocation from "../../hooks/useCurrentLocation";
import { updateJustLogin } from "../../redux/slices/ActiveOrder";

type AskLocationProps = {
    onStatus: (status: string) => void;
};

const AskLocation = ({ onStatus }: AskLocationProps) => {
    const { status } = useCurrentLocation();
    const dispatch = useDispatch();
    useEffect(() => {
        if (status === "granted" || status === "denied") {
            dispatch(updateJustLogin(false));
            onStatus(status);
        }
    }, [status]);
    return null;
};

export default AskLocation;
