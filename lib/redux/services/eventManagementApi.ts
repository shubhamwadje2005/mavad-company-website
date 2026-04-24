import { baseApi } from './baseApi';

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  bannerImage?: string;
}

export interface EventService {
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

export interface RecentEvent {
  title: string;
  description: string;
  image: string;
  attendees: number;
  duration: string;
  category: string;
  featured: boolean;
  order: number;
}

export interface EventManagement {
  _id: string;
  heroSection: HeroSection;
  services: EventService[];
  process: ProcessStep[];
  benefits: Benefit[];
  events: RecentEvent[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const eventManagementApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Public: Get event management data
    getEventManagement: builder.query<any, void>({
      query: () => '/event-management',
      providesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    // Hero Section Update
    updateHeroSection: builder.mutation<any, Partial<HeroSection>>({
      query: (data) => ({
        url: '/event-management/hero',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    // Services CRUD
    createService: builder.mutation<any, Partial<EventService>>({
      query: (data) => ({
        url: '/event-management/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    updateService: builder.mutation<any, { index: number; data: Partial<EventService> }>({
      query: ({ index, data }) => ({
        url: `/event-management/services/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    deleteService: builder.mutation<any, number>({
      query: (index) => ({
        url: `/event-management/services/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    // Process CRUD
    createProcessStep: builder.mutation<any, Partial<ProcessStep>>({
      query: (data) => ({
        url: '/event-management/process',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    updateProcessStep: builder.mutation<any, { index: number; data: Partial<ProcessStep> }>({
      query: ({ index, data }) => ({
        url: `/event-management/process/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    deleteProcessStep: builder.mutation<any, number>({
      query: (index) => ({
        url: `/event-management/process/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    // Benefits CRUD
    createBenefit: builder.mutation<any, Partial<Benefit>>({
      query: (data) => ({
        url: '/event-management/benefits',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    updateBenefit: builder.mutation<any, { index: number; data: Partial<Benefit> }>({
      query: ({ index, data }) => ({
        url: `/event-management/benefits/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    deleteBenefit: builder.mutation<any, number>({
      query: (index) => ({
        url: `/event-management/benefits/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    // Events CRUD
    createEvent: builder.mutation<any, Partial<RecentEvent>>({
      query: (data) => ({
        url: '/event-management/events',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    updateEvent: builder.mutation<any, { index: number; data: Partial<RecentEvent> }>({
      query: ({ index, data }) => ({
        url: `/event-management/events/${index}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),

    deleteEvent: builder.mutation<any, number>({
      query: (index) => ({
        url: `/event-management/events/${index}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'EventManagement', id: 'DATA' }],
    }),
  }),
});

export const {
  useGetEventManagementQuery,
  useUpdateHeroSectionMutation,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
} = eventManagementApi;
