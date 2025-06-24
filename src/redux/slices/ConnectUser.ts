import { createSlice } from '@reduxjs/toolkit';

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

//After there are functions, remove the indentation.
// export const { } = connectUserSlice.actions;

export default connectUserSlice.reducer;
