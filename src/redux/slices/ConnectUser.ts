import { createSlice } from '@reduxjs/toolkit';
// import type { PayloadAction } from '@reduxjs/toolkit';

interface User {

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

export const { } = connectUserSlice.actions;

export default connectUserSlice.reducer;
