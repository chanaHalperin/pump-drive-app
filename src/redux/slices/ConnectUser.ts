import { createSlice } from '@reduxjs/toolkit';

interface User {
    name: string,
    id: string,
    transportId: string,
}

interface UserState {
    user: User | null;
}

const initialState: UserState = {
    user: { name: "moshe", id: "105" , transportId: "8" }
};

const connectUserSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {

    },
});

export default connectUserSlice.reducer;
