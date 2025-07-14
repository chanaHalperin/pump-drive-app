export interface ButtonConfig {
    name: string;
    validStatuses: number[];
    message: string;
    action?: (navigate: any) => void; 
}

