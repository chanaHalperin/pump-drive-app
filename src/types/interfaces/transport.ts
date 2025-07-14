export interface Transport {
    id: string;
    driverId: string,
    statusId: number,
    origin: string,
    destination: string,
    date: Date,
}