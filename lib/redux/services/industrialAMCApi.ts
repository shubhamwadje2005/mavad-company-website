import { baseApi } from './baseApi';

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  bannerImage?: string;
}

export interface AmcService {
  icon: string;
  title: string;
  description: string;
  features: string[];
  order: number;
}

export interface AmcPackage {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  order: number;
}

export interface Industry {
  name: string;
  description: string;
  image: string;
  order: number;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
  order: number;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  order: number;
}

export interface IndustrialAMC {
  _id: string;
  heroSection: HeroSection;
  services: AmcService[];
  packages: AmcPackage[];
  industries: Industry[];
  benefits: Benefit[];
  process: ProcessStep[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const industrialAMCApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Public: Get industrial AMC data
    getIndustrialAMC: builder.query<any, void>({
      query: () => '/industrial-amc',
      providesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Hero Section Update
    updateHeroSection: builder.mutation<any, Partial<HeroSection>>({
      query: (data) => ({
        url: '/industrial-amc/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Services CRUD
    createAmcService: builder.mutation<any, Partial<AmcService>>({
      query: (data) => ({
        url: '/industrial-amc/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    updateAmcService: builder.mutation<any, { index: number; data: Partial<AmcService> }>({
      query: ({ index, data }) => ({
        url: `/industrial-amc/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    deleteAmcService: builder.mutation<any, number>({
      query: (index) => ({
        url: `/industrial-amc/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Packages CRUD
    createAmcPackage: builder.mutation<any, Partial<AmcPackage>>({
      query: (data) => ({
        url: '/industrial-amc/packages',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    updateAmcPackage: builder.mutation<any, { index: number; data: Partial<AmcPackage> }>({
      query: ({ index, data }) => ({
        url: `/industrial-amc/packages/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    deleteAmcPackage: builder.mutation<any, number>({
      query: (index) => ({
        url: `/industrial-amc/packages/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Industries CRUD
    createIndustry: builder.mutation<any, Partial<Industry>>({
      query: (data) => ({
        url: '/industrial-amc/industries',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    updateIndustry: builder.mutation<any, { index: number; data: Partial<Industry> }>({
      query: ({ index, data }) => ({
        url: `/industrial-amc/industries/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    deleteIndustry: builder.mutation<any, number>({
      query: (index) => ({
        url: `/industrial-amc/industries/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Benefits CRUD
    createBenefit: builder.mutation<any, Partial<Benefit>>({
      query: (data) => ({
        url: '/industrial-amc/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    updateBenefit: builder.mutation<any, { index: number; data: Partial<Benefit> }>({
      query: ({ index, data }) => ({
        url: `/industrial-amc/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    deleteBenefit: builder.mutation<any, number>({
      query: (index) => ({
        url: `/industrial-amc/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    // Process CRUD
    createProcessStep: builder.mutation<any, Partial<ProcessStep>>({
      query: (data) => ({
        url: '/industrial-amc/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    updateProcessStep: builder.mutation<any, { index: number; data: Partial<ProcessStep> }>({
      query: ({ index, data }) => ({
        url: `/industrial-amc/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),

    deleteProcessStep: builder.mutation<any, number>({
      query: (index) => ({
        url: `/industrial-amc/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'IndustrialAMC', id: 'DATA' }],
    }),
  }),
});

export const {
  useGetIndustrialAMCQuery,
  useUpdateHeroSectionMutation,
  useCreateAmcServiceMutation,
  useUpdateAmcServiceMutation,
  useDeleteAmcServiceMutation,
  useCreateAmcPackageMutation,
  useUpdateAmcPackageMutation,
  useDeleteAmcPackageMutation,
  useCreateIndustryMutation,
  useUpdateIndustryMutation,
  useDeleteIndustryMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
} = industrialAMCApi;
