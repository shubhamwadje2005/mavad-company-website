import { baseApi } from './baseApi';

export interface Client {
  _id: string;
  name: string;
  logo: string;
  description?: string;
  website?: string;
  industry?: string;
  testimonial?: string;
  testimonialAuthor?: string;
  testimonialRole?: string;
  isActive: boolean;
  isFeatured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ClientFormData {
  name: string;
  logo: string;
  description?: string;
  website?: string;
  industry?: string;
  testimonial?: string;
  testimonialAuthor?: string;
  testimonialRole?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  order?: number;
}

export const clientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get all clients
    getAllClients: builder.query<any, { isActive?: boolean; isFeatured?: boolean }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.isActive !== undefined) queryParams.append('isActive', String(params.isActive));
        if (params.isFeatured !== undefined) queryParams.append('isFeatured', String(params.isFeatured));
        return `/clients?${queryParams.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data && Array.isArray(result.data.data)
          ? [
              ...result.data.data.map(({ _id }: Client) => ({ type: 'Client' as const, id: _id })),
              { type: 'Client', id: 'LIST' },
            ]
          : [{ type: 'Client', id: 'LIST' }],
    }),

    // Admin: Get client by ID
    getClientById: builder.query<any, string>({
      query: (id) => `/clients/${id}`,
      providesTags: (result, error, id) => [{ type: 'Client', id }],
    }),

    // Admin: Create client
    createClient: builder.mutation<any, ClientFormData>({
      query: (data) => ({
        url: '/clients',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Client', id: 'LIST' }],
    }),

    // Admin: Update client
    updateClient: builder.mutation<any, { id: string; data: Partial<ClientFormData> }>({
      query: ({ id, data }) => ({
        url: `/clients/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Client', id },
        { type: 'Client', id: 'LIST' },
      ],
    }),

    // Admin: Delete client
    deleteClient: builder.mutation<any, string>({
      query: (id) => ({
        url: `/clients/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Client', id },
        { type: 'Client', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetAllClientsQuery,
  useGetClientByIdQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
} = clientApi;
