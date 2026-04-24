import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';
import { API_CONFIG } from '@/lib/config';

// Base API URL - centralized configuration
// To change API URL, update NEXT_PUBLIC_API_URL in .env.local or lib/config.ts
const BASE_URL = API_CONFIG.BASE_URL;

// Base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    // Get token from Redux state
    const token = (getState() as RootState).auth.token;

    // If we have a token, add it to headers
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

// Base API with automatic re-authorization
const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  const result = await baseQuery(args, api, extraOptions);

  // If we get a 401, logout the user
  if (result.error && result.error.status === 401) {
    // Dispatch logout action
    api.dispatch({ type: 'auth/logout' });
  }

  return result;
};

// Create base API
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Contact', 'Career', 'ServiceInquiry', 'Admin', 'Stats', 'PageContent', 'Service', 'Project', 'Client', 'Job', 'Footer', 'ContactInfo', 'IndustrialAMC', 'HomeAMC', 'SoftwareDevelopment', 'EventManagement', 'Construction', 'BusinessConsulting'],
  endpoints: () => ({}),
});

export default baseApi;
