export interface ButtonConfig {
    name: string;
    validStatuses: number[];
    message: string;
    action?: (navigate: (to: string) => void) => void;
}
