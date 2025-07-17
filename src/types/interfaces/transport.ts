export interface Transport {
  id: string; //OrderId
  PumpTruckId: number;
  Lat: number;
  Lng: number;
  driverId: string;
  statusId: number;
  origin: string;
  destination: string;
  date: string; //Date
}
