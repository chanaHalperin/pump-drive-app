import type { AuthState } from '../../types/interfaces/auth';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

const initialState: AuthState = {
  token:  localStorage.getItem('token'),
  loading: false,
  error: null,
};

export const loginDriver = createAsyncThunk<
  string, 
  { driverId: string; password: string }, 
  { rejectValue: string } 
>(
  'auth/loginDriver',
  async (credentials, thunkAPI) => {
    console.log("API URL:", import.meta.env.VITE_API_URL);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users?driverId=${credentials.driverId}&password=${credentials.password}`);
      const data = await response.json();
      
      if (data.length > 0) {
        return data[0].token; 
      } else {
        return thunkAPI.rejectWithValue('Invalid credentials');
      }
      
    } catch (_error) { // eslint-disable-line @typescript-eslint/no-unused-vars
      return thunkAPI.rejectWithValue('Network error');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.error = null;
      state.loading = false;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginDriver.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.token = action.payload;
        localStorage.setItem('token', action.payload);
      })
      .addCase(loginDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
