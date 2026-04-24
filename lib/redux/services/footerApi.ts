import { baseApi } from './baseApi';

export interface Footer {
  _id: string;
  companyName: string;
  tagline: string;
  description: string;
  logoUrl?: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
  quickLinks: Array<{
    label: string;
    url: string;
  }>;
  services: Array<{
    label: string;
    url: string;
  }>;
  copyright: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FooterFormData {
  companyName: string;
  tagline?: string;
  description?: string;
  logoUrl?: string;
  email: string;
  phone?: string;
  address?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
  quickLinks?: Array<{
    label: string;
    url: string;
  }>;
  services?: Array<{
    label: string;
    url: string;
  }>;
  copyright?: string;
  isActive?: boolean;
}

export const footerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get active footer
    getFooter: builder.query<any, void>({
      query: () => '/footer',
      providesTags: [{ type: 'Footer', id: 'ACTIVE' }],
    }),

    // Admin: Get all footers
    getAllFooters: builder.query<any, void>({
      query: () => '/footer/all',
      providesTags: (result) =>
        result?.data?.footers && Array.isArray(result.data.footers)
          ? [
              ...result.data.footers.map(({ _id }: Footer) => ({ type: 'Footer' as const, id: _id })),
              { type: 'Footer', id: 'LIST' },
            ]
          : [{ type: 'Footer', id: 'LIST' }],
    }),

    // Admin: Create footer
    createFooter: builder.mutation<any, FooterFormData>({
      query: (data) => ({
        url: '/footer',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [
        { type: 'Footer', id: 'LIST' },
        { type: 'Footer', id: 'ACTIVE' },
      ],
    }),

    // Admin: Update footer
    updateFooter: builder.mutation<any, { id: string; data: Partial<FooterFormData> }>({
      query: ({ id, data }) => ({
        url: `/footer/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Footer', id },
        { type: 'Footer', id: 'LIST' },
        { type: 'Footer', id: 'ACTIVE' },
      ],
    }),

    // Admin: Delete footer
    deleteFooter: builder.mutation<any, string>({
      query: (id) => ({
        url: `/footer/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Footer', id },
        { type: 'Footer', id: 'LIST' },
        { type: 'Footer', id: 'ACTIVE' },
      ],
    }),
  }),
});

export const {
  useGetFooterQuery,
  useGetAllFootersQuery,
  useCreateFooterMutation,
  useUpdateFooterMutation,
  useDeleteFooterMutation,
} = footerApi;
