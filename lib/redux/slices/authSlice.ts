import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, Admin, AuthResponse } from '@/types';

// Load from localStorage if available
const loadAuthFromStorage = (): Partial<AuthState> => {
  if (typeof window === 'undefined') return {};

  try {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');
    const user = localStorage.getItem('user');

    if (token && user) {
      return {
        token,
        refreshToken,
        user: JSON.parse(user),
        isAuthenticated: true,
      };
    }
  } catch (error) {
    console.error('Error loading auth from storage:', error);
  }

  return {};
};

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  ...loadAuthFromStorage(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        admin: Admin;
        accessToken: string;
        refreshToken: string;
      }>
    ) => {
      const { admin, accessToken, refreshToken } = action.payload;
      state.user = admin;
      state.token = accessToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = true;

      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(admin));
      }
    },

    updateUser: (state, action: PayloadAction<Admin>) => {
      state.user = action.payload;

      // Update localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(action.payload));
      }
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
      }
    },
  },
});

export const { setCredentials, updateUser, logout } = authSlice.actions;
export default authSlice.reducer;
