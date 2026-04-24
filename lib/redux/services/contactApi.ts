import { baseApi } from './baseApi';
import type {
  ContactFormData,
  Contact,
  ApiResponse,
  PaginatedResponse,
  ContactFilters,
} from '@/types';

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Submit contact form (Public)
    submitContact: builder.mutation<
      ApiResponse<{ contact: Contact }>,
      ContactFormData
    >({
      query: (data) => ({
        url: '/contact',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Contact', 'Stats'],
    }),

    // Get single contact
    getContact: builder.query<ApiResponse<{ contact: Contact }>, string>({
      query: (id) => `/contact/${id}`,
      providesTags: (result, error, id) => [{ type: 'Contact', id }],
    }),

    // Admin: Get all contacts with filters
    getAllContacts: builder.query<PaginatedResponse<Contact>, ContactFilters>({
      query: (filters) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            params.append(key, String(value));
          }
        });
        return `/admin/contacts?${params.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data
          ? [
              ...result.data.data.map((contact: any) => ({ type: 'Contact' as const, id: contact._id })),
              { type: 'Contact', id: 'LIST' },
            ]
          : [{ type: 'Contact', id: 'LIST' }],
    }),

    // Admin: Get single contact
    getContactById: builder.query<ApiResponse<{ contact: Contact }>, string>({
      query: (id) => `/admin/contacts/${id}`,
      providesTags: (result, error, id) => [{ type: 'Contact', id }],
    }),

    // Admin: Update contact
    updateContact: builder.mutation<
      ApiResponse<{ contact: Contact }>,
      { id: string; data: Partial<Contact> }
    >({
      query: ({ id, data }) => ({
        url: `/admin/contacts/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Contact', id },
        { type: 'Contact', id: 'LIST' },
        'Stats',
      ],
    }),

    // Admin: Delete contact
    deleteContact: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/admin/contacts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Contact', id },
        { type: 'Contact', id: 'LIST' },
        'Stats',
      ],
    }),
  }),
});

export const {
  useSubmitContactMutation,
  useGetContactQuery,
  useGetAllContactsQuery,
  useGetContactByIdQuery,
  useUpdateContactMutation,
  useDeleteContactMutation,
} = contactApi;
