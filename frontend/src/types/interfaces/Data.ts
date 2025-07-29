export interface User {
    id: string;
    password: string;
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
    driverId: string;
    statusId: number;
}

export interface Data {
    user: User;
    tracking: Tracking;
    order: Order;
    transport: Transport;
}

export interface deliveryTrackingLocation {
    OrderId: string;
    PumpTruckId?: number;
    Lat: number;
    Lng: number;
    Date: string;
}
