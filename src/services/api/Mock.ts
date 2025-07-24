import axios from "axios";
import type { AxiosResponse } from "axios";

import type { Data } from "../../types/interfaces/Data";

const API_URL = import.meta.env.VITE_API_URL;
const sign = "_";

export const checkLogin = async (
  data: Data["user"],
): Promise<string | false> => {
  try {
    const response: AxiosResponse<{ token: string }> = await axios.post(
      `${API_URL}/drivers${sign}api${sign}pumps${sign}login-check`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return response.data.token;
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

export const getDriverTransportList = async (driverId: string): Promise<AxiosResponse> => {
  return await axios.get(
    `${API_URL}/drivers_api_pumps_driver-transport-list`,
    {
      params: { driverId },
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};


export const getOnWayDelivery = async (id: string): Promise<AxiosResponse> => {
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
