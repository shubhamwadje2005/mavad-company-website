import { baseApi } from './baseApi';

export const businessConsultingApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get business consulting data
    getBusinessConsulting: builder.query({
      query: () => '/business-consulting',
      providesTags: ['BusinessConsulting'],
    }),

    // Hero Section
    updateHeroSection: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),

    // Services
    addService: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    updateService: builder.mutation({
      query: ({ index, data }) => ({
        url: `/business-consulting/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    deleteService: builder.mutation({
      query: (index) => ({
        url: `/business-consulting/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),

    // Process
    addProcessStep: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    updateProcessStep: builder.mutation({
      query: ({ index, data }) => ({
        url: `/business-consulting/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    deleteProcessStep: builder.mutation({
      query: (index) => ({
        url: `/business-consulting/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),

    // Benefits
    addBenefit: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    updateBenefit: builder.mutation({
      query: ({ index, data }) => ({
        url: `/business-consulting/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    deleteBenefit: builder.mutation({
      query: (index) => ({
        url: `/business-consulting/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),

    // Industries
    addIndustry: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/industries',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    updateIndustry: builder.mutation({
      query: ({ index, data }) => ({
        url: `/business-consulting/industries/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    deleteIndustry: builder.mutation({
      query: (index) => ({
        url: `/business-consulting/industries/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),

    // Case Studies
    addCaseStudy: builder.mutation({
      query: (data) => ({
        url: '/business-consulting/case-studies',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    updateCaseStudy: builder.mutation({
      query: ({ index, data }) => ({
        url: `/business-consulting/case-studies/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
    deleteCaseStudy: builder.mutation({
      query: (index) => ({
        url: `/business-consulting/case-studies/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['BusinessConsulting'],
    }),
  }),
});

export const {
  useGetBusinessConsultingQuery,
  useUpdateHeroSectionMutation,
  useAddServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useAddProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useAddBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useAddIndustryMutation,
  useUpdateIndustryMutation,
  useDeleteIndustryMutation,
  useAddCaseStudyMutation,
  useUpdateCaseStudyMutation,
  useDeleteCaseStudyMutation,
} = businessConsultingApi;
