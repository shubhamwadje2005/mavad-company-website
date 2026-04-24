import { baseApi } from './baseApi';

export interface ServiceSubSection {
  title: string;
  description: string;
  icon?: string;
  image?: string;
  features?: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon?: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  description?: string;
  heroImage?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface CTASection {
  title: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  icon?: string;
  image?: string;
  colorClass?: string;

  // Hero Section
  heroSection?: HeroSection;

  // Features
  features?: string[];
  servicesSubsections?: ServiceSubSection[];

  // Technologies
  technologies?: string[];

  // Process
  processSteps?: ProcessStep[];

  // Why Choose Us
  whyChooseUs?: WhyChooseItem[];

  // Benefits
  benefits?: string[];

  // Content
  content?: string;

  // Gallery
  gallery?: string[];

  // FAQs
  faqs?: FAQItem[];

  // CTA
  ctaSection?: CTASection;

  // SEO
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];

  // Status
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFormData {
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  icon?: string;
  image?: string;
  colorClass?: string;

  heroSection?: HeroSection;
  features?: string[];
  servicesSubsections?: ServiceSubSection[];
  technologies?: string[];
  processSteps?: ProcessStep[];
  whyChooseUs?: WhyChooseItem[];
  benefits?: string[];
  content?: string;
  gallery?: string[];
  faqs?: FAQItem[];
  ctaSection?: CTASection;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];

  isActive?: boolean;
  order?: number;
}

export const serviceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public: Get all services
    getAllServices: builder.query<any, { isActive?: boolean }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.isActive !== undefined) queryParams.append('isActive', String(params.isActive));
        return `/services?${queryParams.toString()}`;
      },
      providesTags: (result) =>
        result?.data?.data && Array.isArray(result.data.data)
          ? [
              ...result.data.data.map(({ _id }: Service) => ({ type: 'Service' as const, id: _id })),
              { type: 'Service', id: 'LIST' },
            ]
          : [{ type: 'Service', id: 'LIST' }],
    }),

    // Public: Get service by slug
    getServiceBySlug: builder.query<any, string>({
      query: (slug) => `/services/${slug}`,
      providesTags: (result, error, slug) => [{ type: 'Service', id: slug }],
    }),

    // Admin: Create service
    createService: builder.mutation<any, ServiceFormData>({
      query: (data) => ({
        url: '/services',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Service', id: 'LIST' }],
    }),

    // Admin: Update service
    updateService: builder.mutation<any, { id: string; data: Partial<ServiceFormData> }>({
      query: ({ id, data }) => ({
        url: `/services/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Service', id },
        { type: 'Service', id: 'LIST' },
      ],
    }),

    // Admin: Delete service
    deleteService: builder.mutation<any, string>({
      query: (id) => ({
        url: `/services/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Service', id },
        { type: 'Service', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetAllServicesQuery,
  useGetServiceBySlugQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} = serviceApi;
