export interface DriverTransport {
    id: string;
    PumpTruckId: number;
    Lat: number;
    Lng: number;
    driverId: string;
    statusId: number;
    origin: string;
    destination: string;
    date: string;
}
export interface Transport {
    id: string;
    driverId: string;
    statusId: number;
    quantity: number;
    pump: string;
    rubberHose: string;
    waiting: string;
    transfer: string;
    vibrationAmount: string;
    driverNotes: string;
}

export interface FullTransport extends Transport, DriverTransport {}

export interface Pump {
    id: string;
    name: string;
}

export interface UpdateTransportProps {
    transport: Transport;
    pumps: Pump[];
    onSave: (updatedTransport: Transport) => Promise<void>;
}

export interface TransportLoginFormProps {
    onSuccess?: () => void;
}
export interface TransportState {
    transportList: DriverTransport[];
    selectedDates: {
        start: string | null;
        end: string | null;
    } | null;
    selectedFilter: string;
}

export interface RootState {
    transportList: {
        transportList: DriverTransport[];
    };
    transportFilter: TransportFiltersState;
    options: { status: "today" | "opens" | "archive" };
}
export type DateRange = {
    start: string | null;
    end: string | null;
};

export interface TransportFiltersState {
    selectedDates: DateRange | null;
    selectedFilter: string;
}
export type FilterType = "today" | "tomorrow" | "open" | "archive";
