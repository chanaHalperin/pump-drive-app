export interface AuthState {
    token: string | null;
    loading: boolean;
    error: string | null;
    driverId: string | null;
}
