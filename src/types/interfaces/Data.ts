export interface User {
    name: string;
    id: string;
    password: string;
    transportId: string;
}

export interface Data {
    user: User;
}