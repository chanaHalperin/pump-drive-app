import axios from "axios";
import type { AxiosResponse } from "axios";

import type {
    Data,
    deliveryTrackingLocation,
} from "../../types/interfaces/Data";

const API_URL = import.meta.env.VITE_API_URL;
const sign = "_";

export const checkLogin = async (
    data: Data["user"],
): Promise<string | false> => {
    try {
        const response: AxiosResponse<
            {
                name: string;
                id: string;
                password: string;
                transportId: string;
            }[]
        > = await axios.get(`${API_URL}/users`, {
            params: {
                id: data.id,
                password: data.password,
            },
        });

        if (response.data.length > 0) {
            return "mock-token";
        } else {
            return false;
        }
    } catch {
        return false;
    }
};

export const logout = async (): Promise<AxiosResponse> => {
    return await axios.post(
        `${API_URL}/drivers${sign}api${sign}pumps${sign}logout`,
        {},
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};

export const getItemsList = async (): Promise<AxiosResponse> => {
    return await axios.get(
        `${API_URL}/drivers${sign}api${sign}data${sign}items-list`,
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};

export const getDriverTransportList = async (
    transportId?: string,
): Promise<AxiosResponse> => {
    const params = transportId ? { transportId } : {};
    return await axios.get(
        `${API_URL}/drivers_api_pumps_driver-transport-list`,
        {
            params,
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};

export const getOnWayDelivery = async (): Promise<AxiosResponse> => {
    const response = await axios.get(
        `${API_URL}/drivers_api_pumps_get-onWay-delivery`,
    );
    return response.data.isOpen;
};

export const addPumpTrackRow = async (
    data: Data["tracking"],
): Promise<AxiosResponse> => {
    return await axios.post(
        `${API_URL}/drivers_api_pumps_add-pump-track-row`,
        data,
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};

export const changeTransportStatus = async (
    id: string,
    status: string,
): Promise<AxiosResponse> => {
    return await axios.get(
        `${API_URL}/drivers_api_pumps_change-transport-status/${id}/${status}`,
    );
};

export const updateTransport = async (
    id: string,
    data: Data["transport"],
): Promise<AxiosResponse> => {
    return await axios.post(
        `${API_URL}/drivers_api_pumps_update-transport/${id}`,
        data,
    );
};

export const signOnOrder = async (
    data: Data["order"],
): Promise<AxiosResponse> => {
    return await axios.post(
        `${API_URL}/drivers_api_pumps_sign-on-order`,
        data,
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};

export const checkOpenTransports = async (): Promise<AxiosResponse> => {
    return await axios.get(
        `${API_URL}/drivers_api_pumps_check-open-transports`,
    );
};

export const sendLocationToApi = async (
    data: deliveryTrackingLocation,
): Promise<AxiosResponse> => {
    return await axios.post(
        `${API_URL}/drivers_api_pumps_add-pump-track-row`,
        {
            PumpTruckId: data.PumpTruckId,
            OrderId: data.OrderId,
            Lat: data.Lat,
            Lng: data.Lng,
            Date: data.Date,
        },
        {
            headers: {
                "Content-Type": "application/json",
            },
        },
    );
};
