import { baseApi } from './baseApi';

export interface Job {
  _id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  salary?: string;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface JobFormData {
  title: string;
  slug: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  salary?: string;
  isActive?: boolean;
  order?: number;
}

export const jobApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get all jobs
    getAllJobs: builder.query<any, { isActive?: boolean; department?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.isActive !== undefined) queryParams.append('isActive', String(params.isActive));
        if (params.department) queryParams.append('department', params.department);
        return `/jobs?${queryParams.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data && Array.isArray(result.data.data)
          ? [
              ...result.data.data.map(({ _id }: Job) => ({ type: 'Job' as const, id: _id })),
              { type: 'Job', id: 'LIST' },
            ]
          : [{ type: 'Job', id: 'LIST' }],
    }),

    // Public: Get job by slug
    getJobBySlug: builder.query<any, string>({
      query: (slug) => `/jobs/${slug}`,
      providesTags: (result, error, slug) => [{ type: 'Job', id: slug }],
    }),

    // Admin: Create job
    createJob: builder.mutation<any, JobFormData>({
      query: (data) => ({
        url: '/jobs',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Job', id: 'LIST' }],
    }),

    // Admin: Update job
    updateJob: builder.mutation<any, { id: string; data: Partial<JobFormData> }>({
      query: ({ id, data }) => ({
        url: `/jobs/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Job', id },
        { type: 'Job', id: 'LIST' },
      ],
    }),

    // Admin: Delete job
    deleteJob: builder.mutation<any, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Job', id },
        { type: 'Job', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetAllJobsQuery,
  useGetJobBySlugQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
} = jobApi;
