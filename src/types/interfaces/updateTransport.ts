export interface Transport {
  id: string;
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