export interface Delivery {
  id: string,
  driverId: string,
  location: string,
  color: string,
  status: number,
  origin: string,
  destination: string,
  date: string,
  cargo: string,
  documents: string[],
  mapTracking: { lat: number, lng: number, timestamp: string }[],
}
export interface DeliveryCardProps {
  delivery: Delivery;
}
export interface Status {
    statuses: Status[];
    id: number;
    description: string;
}

export interface Statuses {
    status: Status;
    statuses: Status[];
}
