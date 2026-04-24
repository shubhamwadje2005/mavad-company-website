import { baseApi } from './baseApi';

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  bannerImage?: string;
}

export interface Stat {
  value: string;
  label: string;
  order: number;
}

export interface ConstructionService {
  icon: string;
  title: string;
  description: string;
  features: string[];
  order: number;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  order: number;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
  order: number;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  category: string;
  duration: string;
  featured: boolean;
  order: number;
}

export interface Construction {
  _id: string;
  heroSection: HeroSection;
  stats: Stat[];
  services: ConstructionService[];
  process: ProcessStep[];
  benefits: Benefit[];
  projects: Project[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const constructionApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Public: Get construction data
    getConstruction: builder.query<any, void>({
      query: () => '/construction',
      providesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Hero Section Update
    updateHeroSection: builder.mutation<any, Partial<HeroSection>>({
      query: (data) => ({
        url: '/construction/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Stats CRUD
    createStat: builder.mutation<any, Partial<Stat>>({
      query: (data) => ({
        url: '/construction/stats',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    updateStat: builder.mutation<any, { index: number; data: Partial<Stat> }>({
      query: ({ index, data }) => ({
        url: `/construction/stats/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    deleteStat: builder.mutation<any, number>({
      query: (index) => ({
        url: `/construction/stats/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Services CRUD
    createService: builder.mutation<any, Partial<ConstructionService>>({
      query: (data) => ({
        url: '/construction/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    updateService: builder.mutation<any, { index: number; data: Partial<ConstructionService> }>({
      query: ({ index, data }) => ({
        url: `/construction/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    deleteService: builder.mutation<any, number>({
      query: (index) => ({
        url: `/construction/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Process CRUD
    createProcessStep: builder.mutation<any, Partial<ProcessStep>>({
      query: (data) => ({
        url: '/construction/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    updateProcessStep: builder.mutation<any, { index: number; data: Partial<ProcessStep> }>({
      query: ({ index, data }) => ({
        url: `/construction/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    deleteProcessStep: builder.mutation<any, number>({
      query: (index) => ({
        url: `/construction/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Benefits CRUD
    createBenefit: builder.mutation<any, Partial<Benefit>>({
      query: (data) => ({
        url: '/construction/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    updateBenefit: builder.mutation<any, { index: number; data: Partial<Benefit> }>({
      query: ({ index, data }) => ({
        url: `/construction/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    deleteBenefit: builder.mutation<any, number>({
      query: (index) => ({
        url: `/construction/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    // Projects CRUD
    createProject: builder.mutation<any, Partial<Project>>({
      query: (data) => ({
        url: '/construction/projects',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    updateProject: builder.mutation<any, { index: number; data: Partial<Project> }>({
      query: ({ index, data }) => ({
        url: `/construction/projects/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),

    deleteProject: builder.mutation<any, number>({
      query: (index) => ({
        url: `/construction/projects/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Construction', id: 'DATA' }],
    }),
  }),
});

export const {
  useGetConstructionQuery,
  useUpdateHeroSectionMutation,
  useCreateStatMutation,
  useUpdateStatMutation,
  useDeleteStatMutation,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = constructionApi;
