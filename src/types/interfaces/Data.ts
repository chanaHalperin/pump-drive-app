export interface User {
    name: string;
    id: string;
    password: string;
    transportId: string;
}
export interface Tracking {
    lat: number;
    lng: number;
    timestamp: string;
}
export interface Order {
    id: string;
    status: string;
    deliveryDate: string;
    deliveryTime: string;
    address: string;
    customerName: string;
    customerPhone: string;
}
export interface Transport {
    id: string;
    driverId: string,
    statusId: number
}

export interface Data {
    user: User;
    tracking: Tracking;
    order: Order;
    transport: Transport;
}