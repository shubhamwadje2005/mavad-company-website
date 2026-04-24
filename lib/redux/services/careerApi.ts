import { baseApi } from './baseApi';
import type {
  CareerFormData,
  CareerApplication,
  ApiResponse,
  PaginatedResponse,
  CareerFilters,
} from '@/types';

export const careerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Submit job application (Public)
    submitApplication: builder.mutation<
      ApiResponse<{ application: CareerApplication }>,
      CareerFormData
    >({
      query: (data) => ({
        url: '/careers/apply',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Career', 'Stats'],
    }),

    // Get single application
    getApplication: builder.query<
      ApiResponse<{ application: CareerApplication }>,
      string
    >({
      query: (id) => `/careers/application/${id}`,
      providesTags: (result, error, id) => [{ type: 'Career', id }],
    }),

    // Admin: Get all applications with filters
    getAllApplications: builder.query<
      PaginatedResponse<CareerApplication>,
      CareerFilters
    >({
      query: (filters) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            params.append(key, String(value));
          }
        });
        return `/admin/careers?${params.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data
          ? [
              ...result.data.data.map((app: any) => ({ type: 'Career' as const, id: app._id })),
              { type: 'Career', id: 'LIST' },
            ]
          : [{ type: 'Career', id: 'LIST' }],
    }),

    // Admin: Get single application
    getApplicationById: builder.query<
      ApiResponse<{ application: CareerApplication }>,
      string
    >({
      query: (id) => `/admin/careers/${id}`,
      providesTags: (result, error, id) => [{ type: 'Career', id }],
    }),

    // Admin: Update application
    updateApplication: builder.mutation<
      ApiResponse<{ application: CareerApplication }>,
      { id: string; data: Partial<CareerApplication> }
    >({
      query: ({ id, data }) => ({
        url: `/admin/careers/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Career', id },
        { type: 'Career', id: 'LIST' },
        'Stats',
      ],
    }),

    // Admin: Delete application
    deleteApplication: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/admin/careers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Career', id },
        { type: 'Career', id: 'LIST' },
        'Stats',
      ],
    }),
  }),
});

export const {
  useSubmitApplicationMutation,
  useGetApplicationQuery,
  useGetAllApplicationsQuery,
  useGetApplicationByIdQuery,
  useUpdateApplicationMutation,
  useDeleteApplicationMutation,
} = careerApi;
