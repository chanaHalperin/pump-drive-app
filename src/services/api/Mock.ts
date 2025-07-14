import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { Data } from '../../types/interfaces/Data';

const API_URL = import.meta.env.VITE_API_URL;
const sign='_'

// POST /drivers/api/pumps/login/check   🚩
export const checkLogin = async (data: Data['user']): Promise<AxiosResponse> => {
    try {
        return await axios.post(`${API_URL}/drivers_api_pumps_login_check`, data, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
    } catch (error) {
        throw error;
    }
};

// POST /drivers/api/pumps/logout 🚩
export const logout = async (): Promise<AxiosResponse> => {
    return await axios.post(`${API_URL}/drivers_api_pumps_logout`, {}, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};

// GET /drivers/api/data/items-list
export const getItemsList = async (): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/drivers_api_data_items_list`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};

// GET /drivers/api/pumps/driver-transport-list 🚩
export const getDriverTransportList = async (): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/drivers_api_pumps_driver_transport_list`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};

// GET /drivers/api/pumps/get-onWay-delivery
export const getOnWayDelivery = async (id: string): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/drivers_api_pumps_get_onWay_delivery/${id}`);
};

// POST /drivers/api/pumps/add-pump-track-row
export const addPumpTrackRow = async (data: any): Promise<AxiosResponse> => {
    return await axios.post(`${API_URL}/drivers_api_pumps_add_pump_track_row`, data, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};

// GET /drivers/api/pumps/change-transport-status


// POST /drivers/api/pumps/update-transport
export const updateData = async (id: string, data: any): Promise<AxiosResponse> => {
    return await axios.put(`${API_URL}/drivers_api_pumps_update_transport/${id}`, data);
};

// POST /drivers/api/pumps/sign-on-order
export const signOnOrder = async (data: Data): Promise<AxiosResponse> => {
    return await axios.post(`${API_URL}/drivers_api_pumps_sign_on_order`, data, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
};  

// GET /drivers/api/pumps/check-open-transports
export const checkOpenTransports = async (): Promise<AxiosResponse> => {
    return await axios.get(`${API_URL}/drivers_api_pumps_check_open_transports`);
};