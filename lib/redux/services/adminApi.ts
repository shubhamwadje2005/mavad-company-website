import { baseApi } from './baseApi';
import type {
  DashboardStats,
  ApiResponse,
  Admin,
  ServiceInquiry,
  PaginatedResponse,
} from '@/types';

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get dashboard statistics
    getDashboardStats: builder.query<ApiResponse<{ stats: DashboardStats }>, void>({
      query: () => '/admin/dashboard/stats',
      providesTags: ['Stats'],
    }),

    // Service Inquiries
    getAllServiceInquiries: builder.query<
      PaginatedResponse<ServiceInquiry>,
      {
        page?: number;
        limit?: number;
        status?: string;
        search?: string;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
      }
    >({
      query: (filters) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            params.append(key, String(value));
          }
        });
        return `/admin/service-inquiries?${params.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data
          ? [
              ...result.data.data.map((inquiry: any) => ({ type: 'ServiceInquiry' as const, id: inquiry._id })),
              { type: 'ServiceInquiry', id: 'LIST' },
            ]
          : [{ type: 'ServiceInquiry', id: 'LIST' }],
    }),

    getServiceInquiryById: builder.query<
      ApiResponse<{ inquiry: ServiceInquiry }>,
      string
    >({
      query: (id) => `/admin/service-inquiries/${id}`,
      providesTags: (result, error, id) => [{ type: 'ServiceInquiry', id }],
    }),

    updateServiceInquiry: builder.mutation<
      ApiResponse<{ inquiry: ServiceInquiry }>,
      { id: string; data: Partial<ServiceInquiry> }
    >({
      query: ({ id, data }) => ({
        url: `/admin/service-inquiries/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'ServiceInquiry', id },
        { type: 'ServiceInquiry', id: 'LIST' },
      ],
    }),

    deleteServiceInquiry: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/admin/service-inquiries/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'ServiceInquiry', id },
        { type: 'ServiceInquiry', id: 'LIST' },
      ],
    }),

    // Admin Management (SuperAdmin only)
    getAllAdmins: builder.query<ApiResponse<{ admins: Admin[] }>, void>({
      query: () => '/admin/admins',
      providesTags: ['Admin'],
    }),

    toggleAdminStatus: builder.mutation<
      ApiResponse<{ admin: { id: string; isActive: boolean } }>,
      string
    >({
      query: (id) => ({
        url: `/admin/admins/${id}/toggle-status`,
        method: 'PUT',
      }),
      invalidatesTags: ['Admin'],
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetAllServiceInquiriesQuery,
  useGetServiceInquiryByIdQuery,
  useUpdateServiceInquiryMutation,
  useDeleteServiceInquiryMutation,
  useGetAllAdminsQuery,
  useToggleAdminStatusMutation,
} = adminApi;
