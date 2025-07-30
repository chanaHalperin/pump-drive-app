interface Order {
    date: string;
    location: string;
    contact: {
        name: string;
        phone: string;
    };
    customer: {
        name: string;
        phone: string;
    };
    transportNumber: string;
    pumpStatus: string;
    quantityBefore: number;
    quantityPlus: number;
    pumpType: string;
    rubberHose: string;
    concreteType: string;
    waiting: boolean;
    transfer: boolean;
    vibrationAmount: number;
    driverNotes: string;
    operationNotes: string;
}

export interface TransportProps {
    order: Order;
}
