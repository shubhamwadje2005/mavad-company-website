import { baseApi } from './baseApi';
import type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  ApiResponse,
  Admin,
} from '@/types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation<ApiResponse<AuthResponse>, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // Register (Admin)
    register: builder.mutation<ApiResponse<AuthResponse>, RegisterData>({
      query: (data) => ({
        url: '/auth/register',
        method: 'POST',
        body: data,
      }),
    }),

    // Get current user profile
    getMe: builder.query<ApiResponse<{ admin: Admin }>, void>({
      query: () => '/auth/me',
    }),

    // Update profile
    updateProfile: builder.mutation<
      ApiResponse<{ admin: Admin }>,
      Partial<Pick<Admin, 'name' | 'email'>>
    >({
      query: (data) => ({
        url: '/auth/update-profile',
        method: 'PUT',
        body: data,
      }),
    }),

    // Change password
    changePassword: builder.mutation<
      ApiResponse,
      { currentPassword: string; newPassword: string }
    >({
      query: (data) => ({
        url: '/auth/change-password',
        method: 'PUT',
        body: data,
      }),
    }),

    // Logout
    logout: builder.mutation<ApiResponse, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi;
