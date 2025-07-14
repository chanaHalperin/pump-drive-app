export interface StatusOption {
  id: number;
  description: string;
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