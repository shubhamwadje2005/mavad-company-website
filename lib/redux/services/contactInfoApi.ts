import { baseApi } from './baseApi';

export interface ContactInfo {
  _id: string;
  phones: Array<{
    label: string;
    number: string;
    isPrimary: boolean;
  }>;
  emails: Array<{
    label: string;
    address: string;
    isPrimary: boolean;
  }>;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    fullAddress: string;
  };
  businessHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  whatsapp: {
    number: string;
    message: string;
  };
  mapUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContactInfoFormData {
  phones: Array<{
    label: string;
    number: string;
    isPrimary: boolean;
  }>;
  emails: Array<{
    label: string;
    address: string;
    isPrimary: boolean;
  }>;
  address: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
    fullAddress: string;
  };
  businessHours: {
    weekdays?: string;
    saturday?: string;
    sunday?: string;
  };
  whatsapp: {
    number?: string;
    message?: string;
  };
  mapUrl?: string;
  isActive?: boolean;
}

export const contactInfoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get active contact info
    getContactInfo: builder.query<any, void>({
      query: () => '/contact-info',
      providesTags: [{ type: 'ContactInfo', id: 'ACTIVE' }],
    }),

    // Admin: Get all contact infos
    getAllContactInfos: builder.query<any, void>({
      query: () => '/contact-info/all',
      providesTags: (result) =>
        result?.data?.contactInfos && Array.isArray(result.data.contactInfos)
          ? [
              ...result.data.contactInfos.map(({ _id }: ContactInfo) => ({ type: 'ContactInfo' as const, id: _id })),
              { type: 'ContactInfo', id: 'LIST' },
            ]
          : [{ type: 'ContactInfo', id: 'LIST' }],
    }),

    // Admin: Create contact info
    createContactInfo: builder.mutation<any, ContactInfoFormData>({
      query: (data) => ({
        url: '/contact-info',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [
        { type: 'ContactInfo', id: 'LIST' },
        { type: 'ContactInfo', id: 'ACTIVE' },
      ],
    }),

    // Admin: Update contact info
    updateContactInfo: builder.mutation<any, { id: string; data: Partial<ContactInfoFormData> }>({
      query: ({ id, data }) => ({
        url: `/contact-info/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'ContactInfo', id },
        { type: 'ContactInfo', id: 'LIST' },
        { type: 'ContactInfo', id: 'ACTIVE' },
      ],
    }),

    // Admin: Delete contact info
    deleteContactInfo: builder.mutation<any, string>({
      query: (id) => ({
        url: `/contact-info/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'ContactInfo', id },
        { type: 'ContactInfo', id: 'LIST' },
        { type: 'ContactInfo', id: 'ACTIVE' },
      ],
    }),
  }),
});

export const {
  useGetContactInfoQuery,
  useGetAllContactInfosQuery,
  useCreateContactInfoMutation,
  useUpdateContactInfoMutation,
  useDeleteContactInfoMutation,
} = contactInfoApi;
