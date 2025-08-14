export interface User {
    name: string;
    id?: string;
    transportId?: string;
    pictureUrl?: string;
    tokenIdForSSO?: string;
    userPhone?: string;
    userEmail?: string;
}

export interface UserState {
    user: User | null;
    userID?: string | null;
    loading: boolean;
    error: string | null;
}
