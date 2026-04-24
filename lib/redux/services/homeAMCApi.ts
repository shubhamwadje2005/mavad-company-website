import { baseApi } from './baseApi';

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  bannerImage?: string;
}

export interface HomeService {
  icon: string;
  title: string;
  description: string;
  features: string[];
  order: number;
}

export interface HomePackage {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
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

export interface HomeAMC {
  _id: string;
  heroSection: HeroSection;
  services: HomeService[];
  packages: HomePackage[];
  process: ProcessStep[];
  benefits: Benefit[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const homeAMCApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Public: Get home AMC data
    getHomeAMC: builder.query<any, void>({
      query: () => '/home-amc',
      providesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    // Hero Section Update
    updateHeroSection: builder.mutation<any, Partial<HeroSection>>({
      query: (data) => ({
        url: '/home-amc/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    // Services CRUD
    createHomeService: builder.mutation<any, Partial<HomeService>>({
      query: (data) => ({
        url: '/home-amc/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    updateHomeService: builder.mutation<any, { index: number; data: Partial<HomeService> }>({
      query: ({ index, data }) => ({
        url: `/home-amc/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    deleteHomeService: builder.mutation<any, number>({
      query: (index) => ({
        url: `/home-amc/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    // Packages CRUD
    createHomePackage: builder.mutation<any, Partial<HomePackage>>({
      query: (data) => ({
        url: '/home-amc/packages',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    updateHomePackage: builder.mutation<any, { index: number; data: Partial<HomePackage> }>({
      query: ({ index, data }) => ({
        url: `/home-amc/packages/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    deleteHomePackage: builder.mutation<any, number>({
      query: (index) => ({
        url: `/home-amc/packages/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    // Process CRUD
    createProcessStep: builder.mutation<any, Partial<ProcessStep>>({
      query: (data) => ({
        url: '/home-amc/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    updateProcessStep: builder.mutation<any, { index: number; data: Partial<ProcessStep> }>({
      query: ({ index, data }) => ({
        url: `/home-amc/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    deleteProcessStep: builder.mutation<any, number>({
      query: (index) => ({
        url: `/home-amc/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    // Benefits CRUD
    createBenefit: builder.mutation<any, Partial<Benefit>>({
      query: (data) => ({
        url: '/home-amc/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    updateBenefit: builder.mutation<any, { index: number; data: Partial<Benefit> }>({
      query: ({ index, data }) => ({
        url: `/home-amc/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),

    deleteBenefit: builder.mutation<any, number>({
      query: (index) => ({
        url: `/home-amc/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'HomeAMC', id: 'DATA' }],
    }),
  }),
});

export const {
  useGetHomeAMCQuery,
  useUpdateHeroSectionMutation,
  useCreateHomeServiceMutation,
  useUpdateHomeServiceMutation,
  useDeleteHomeServiceMutation,
  useCreateHomePackageMutation,
  useUpdateHomePackageMutation,
  useDeleteHomePackageMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
} = homeAMCApi;
