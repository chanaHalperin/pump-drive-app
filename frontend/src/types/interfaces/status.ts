export interface Status {
    id: number;
    description: string;
}

export interface Statuses {
    status: {
        statuses: Status[];
    };
}
