import axios from "axios";
import type { AxiosResponse } from "axios";

import type { Data } from "../../types/interfaces/Data";

const API_URL = import.meta.env.VITE_API_URL;

export const createData = async (
    path: string,
    data: Data["order"],
): Promise<AxiosResponse> => {
    return await axios.post(`${API_URL}/${path}`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

export const getData = async (path: string): Promise<AxiosResponse> => {
    const result = await axios.get(`${API_URL}/${path}`, {
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!result.data || !Array.isArray(result.data.Data)) {
        throw new Error("Invalid data format received from API");
    }
    return result;
};

export const getDataById = async (
    id: string,
    path: string,
): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/${path}/${id}`);
};

export const updateData = async (
    id: string,
    data: Data["order"],
    path: string,
): Promise<AxiosResponse> => {
    return await axios.put(`${API_URL}/${path}/${id}`, data);
};

export const deleteData = async (
    id: string,
    path: string,
): Promise<AxiosResponse> => {
    return await axios.delete(`${API_URL}/${path}/${id}`);
};
