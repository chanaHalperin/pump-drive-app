import type { AuthState } from '../../types/interfaces/auth';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

const initialState: AuthState = {
  token: null,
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
    try {
      // כאן אמור להיות קריאה ל-API אמיתי, לדוגמה:
      // const response = await fetch('/api/login', {...});
      // const data = await response.json();

      // לדוגמה בלבד, נניח שהתחברות מוצלחת מחזירה טוקן:
      if (credentials.driverId === 'driver123' && credentials.password === 'password') {
        return 'fake-jwt-token-123456';
      } else {
        return thunkAPI.rejectWithValue('Invalid credentials');
      }
    } catch (error) {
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
      })
      .addCase(loginDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
