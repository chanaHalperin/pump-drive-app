import { createSlice } from "@reduxjs/toolkit";
import type {User} from "../../types/interfaces/User"

interface UserState {
  user: User | null;
}
//ליצור פונקציוצ של חיבור וניתוק
//להביא נתונים מענן

const initialState: UserState = {
  user: { name: "moshe", id: "105", transportId: "8" },
};

const connectUserSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
});

export default connectUserSlice.reducer;
