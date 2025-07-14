import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { Data } from '../../types/interfaces/Data';

const API_URL = import.meta.env.VITE_API_URL;
const dataName = "transportsList";

export const createData = async (data: Data['order']): Promise<AxiosResponse> => {
    return await axios.post(`${API_URL}/${dataName}`, data, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};


export const getData = async (): Promise<AxiosResponse> => {
    const result = await axios.get(`${API_URL}/${dataName}`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
    if(!result.data || !Array.isArray(result.data.Data)) {
        throw new Error("Invalid data format received from API");
    }
    return result;
};

export const getDataById = async (id: string): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/${dataName}/${id}`);
};

export const updateData = async (id: string, data: Data['order']): Promise<AxiosResponse> => {
    return await axios.put(`${API_URL}/${dataName}/${id}`, data);
};

export const deleteData = async (id: string): Promise<AxiosResponse> => {
    return await axios.delete(`${API_URL}/${dataName}/${id}`);
};
