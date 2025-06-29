import { createSlice } from '@reduxjs/toolkit';

interface User {
    name: string
}

interface UserState {
    user: User | null;
}

const initialState: UserState = {
    user: null,
};

const connectUserSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {

    },
});

export default connectUserSlice.reducer;
