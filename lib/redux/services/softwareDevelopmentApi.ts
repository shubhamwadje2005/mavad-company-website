import { baseApi } from './baseApi';

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  bannerImage?: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  order: number;
}

export interface Technology {
  name: string;
  category: string;
  description?: string;
  logo?: string;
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
  techStack: string[];
  featured: boolean;
  order: number;
}

export interface SoftwareDevelopment {
  _id: string;
  heroSection: HeroSection;
  services: Service[];
  technologies: Technology[];
  process: ProcessStep[];
  benefits: Benefit[];
  projects: Project[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const softwareDevelopmentApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Public: Get software development data
    getSoftwareDevelopment: builder.query<any, void>({
      query: () => '/software-development',
      providesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Hero Section Update
    updateHeroSection: builder.mutation<any, Partial<HeroSection>>({
      query: (data) => ({
        url: '/software-development/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Services CRUD
    createService: builder.mutation<any, Partial<Service>>({
      query: (data) => ({
        url: '/software-development/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    updateService: builder.mutation<any, { index: number; data: Partial<Service> }>({
      query: ({ index, data }) => ({
        url: `/software-development/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    deleteService: builder.mutation<any, number>({
      query: (index) => ({
        url: `/software-development/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Technologies CRUD
    createTechnology: builder.mutation<any, Partial<Technology>>({
      query: (data) => ({
        url: '/software-development/technologies',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    updateTechnology: builder.mutation<any, { index: number; data: Partial<Technology> }>({
      query: ({ index, data }) => ({
        url: `/software-development/technologies/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    deleteTechnology: builder.mutation<any, number>({
      query: (index) => ({
        url: `/software-development/technologies/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Process CRUD
    createProcessStep: builder.mutation<any, Partial<ProcessStep>>({
      query: (data) => ({
        url: '/software-development/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    updateProcessStep: builder.mutation<any, { index: number; data: Partial<ProcessStep> }>({
      query: ({ index, data }) => ({
        url: `/software-development/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    deleteProcessStep: builder.mutation<any, number>({
      query: (index) => ({
        url: `/software-development/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Benefits CRUD
    createBenefit: builder.mutation<any, Partial<Benefit>>({
      query: (data) => ({
        url: '/software-development/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    updateBenefit: builder.mutation<any, { index: number; data: Partial<Benefit> }>({
      query: ({ index, data }) => ({
        url: `/software-development/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    deleteBenefit: builder.mutation<any, number>({
      query: (index) => ({
        url: `/software-development/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    // Projects CRUD
    createProject: builder.mutation<any, Partial<Project>>({
      query: (data) => ({
        url: '/software-development/projects',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    updateProject: builder.mutation<any, { index: number; data: Partial<Project> }>({
      query: ({ index, data }) => ({
        url: `/software-development/projects/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),

    deleteProject: builder.mutation<any, number>({
      query: (index) => ({
        url: `/software-development/projects/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'SoftwareDevelopment', id: 'DATA' }],
    }),
  }),
});

export const {
  useGetSoftwareDevelopmentQuery,
  useUpdateHeroSectionMutation,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useCreateTechnologyMutation,
  useUpdateTechnologyMutation,
  useDeleteTechnologyMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = softwareDevelopmentApi;
