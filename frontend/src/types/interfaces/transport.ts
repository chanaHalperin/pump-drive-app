export interface Transport {
  id: string;
  PumpTruckId: number;
  Lat: number;
  Lng: number;
  driverId: string;
  statusId: number;
  origin: string;
  destination: string;
  date: string;
<<<<<<< HEAD:src/types/interfaces/transport.ts
}

export interface Transport {
  id: string;
=======
>>>>>>> origin/dev:frontend/src/types/interfaces/transport.ts
  quantity: number;
  pump: string;
  rubberHose: string;
  waiting: string;
  transfer: string;
  vibrationAmount: string;
  driverNotes: string;
}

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
  transportList: TransportList[];
  selectedDates: {
    start: string | null;
    end: string | null;
  } | null;
  selectedFilter: string;
}

export interface RootState {
  transportList: {
    transportList: TransportList[];
  };
  transportFilter: any;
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
export type FilterType = 'today' | 'tomorrow' | 'open' | 'archive';

