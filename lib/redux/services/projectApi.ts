import { baseApi } from './baseApi';

export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  client?: string;
  category?: string;
  image: string;
  images?: string[];
  technologies?: string[];
  completedDate?: string;
  projectUrl?: string;
  isActive: boolean;
  isFeatured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFormData {
  title: string;
  slug: string;
  description: string;
  client?: string;
  category?: string;
  image: string;
  images?: string[];
  technologies?: string[];
  completedDate?: string;
  projectUrl?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  order?: number;
}

export const projectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get all projects
    getAllProjects: builder.query<any, { isActive?: boolean; isFeatured?: boolean }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.isActive !== undefined) queryParams.append('isActive', String(params.isActive));
        if (params.isFeatured !== undefined) queryParams.append('isFeatured', String(params.isFeatured));
        return `/projects?${queryParams.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data && Array.isArray(result.data.data)
          ? [
            ...result.data.data.map(({ _id }: Project) => ({ type: 'Project' as const, id: _id })),
            { type: 'Project', id: 'LIST' },
          ]
          : [{ type: 'Project', id: 'LIST' }],
    }),

    // Public: Get project by slug
    getProjectBySlug: builder.query<any, string>({
      query: (slug) => `/projects/${slug}`,
      providesTags: (result, error, slug) => [{ type: 'Project', id: slug }],
    }),

    // Admin: Create project
    createProject: builder.mutation<any, ProjectFormData>({
      query: (data) => ({
        url: '/projects',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Project', id: 'LIST' }],
    }),

    // Admin: Update project
    updateProject: builder.mutation<any, { id: string; data: Partial<ProjectFormData> }>({
      query: ({ id, data }) => ({
        url: `/projects/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Project', id },
        { type: 'Project', id: 'LIST' },
      ],
    }),

    // Admin: Delete project
    deleteProject: builder.mutation<any, string>({
      query: (id) => ({
        url: `/projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Project', id },
        { type: 'Project', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
  useGetProjectBySlugQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectApi;
