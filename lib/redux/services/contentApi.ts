import { baseApi } from './baseApi';

export interface PageContent {
  _id: string;
  pageName: string;
  sectionName: string;
  contentType: 'text' | 'image' | 'video' | 'html' | 'json';
  content: any;
  isActive: boolean;
  order: number;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface PageContentFormData {
  pageName: string;
  sectionName: string;
  contentType: 'text' | 'image' | 'video' | 'html' | 'json';
  content: any;
  isActive?: boolean;
  order?: number;
  metadata?: Record<string, any>;
}

export const contentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get page content
    getPageContent: builder.query<any, { pageName: string; sectionName?: string }>({
      query: ({ pageName, sectionName }) => {
        const params = new URLSearchParams({ pageName });
        if (sectionName) params.append('sectionName', sectionName);
        return `/content/page/${pageName}?${params.toString()}`;
      },
      providesTags: (result, error, { pageName }) => [{ type: 'PageContent', id: pageName }],
    }),

    // Admin: Get all content
    getAllContent: builder.query<any, { pageName?: string; sectionName?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.pageName) queryParams.append('pageName', params.pageName);
        if (params.sectionName) queryParams.append('sectionName', params.sectionName);
        return `/content?${queryParams.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data && Array.isArray(result.data.data)
          ? [
              ...result.data.data.map(({ _id }: PageContent) => ({ type: 'PageContent' as const, id: _id })),
              { type: 'PageContent', id: 'LIST' },
            ]
          : [{ type: 'PageContent', id: 'LIST' }],
    }),

    // Admin: Get content by ID
    getContentById: builder.query<any, string>({
      query: (id) => `/content/${id}`,
      providesTags: (result, error, id) => [{ type: 'PageContent', id }],
    }),

    // Admin: Create content
    createContent: builder.mutation<any, PageContentFormData>({
      query: (data) => ({
        url: '/content',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'PageContent', id: 'LIST' }],
    }),

    // Admin: Update content
    updateContent: builder.mutation<any, { id: string; data: Partial<PageContentFormData> }>({
      query: ({ id, data }) => ({
        url: `/content/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'PageContent', id },
        { type: 'PageContent', id: 'LIST' },
      ],
    }),

    // Admin: Delete content
    deleteContent: builder.mutation<any, string>({
      query: (id) => ({
        url: `/content/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'PageContent', id },
        { type: 'PageContent', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetPageContentQuery,
  useGetAllContentQuery,
  useGetContentByIdQuery,
  useCreateContentMutation,
  useUpdateContentMutation,
  useDeleteContentMutation,
} = contentApi;
