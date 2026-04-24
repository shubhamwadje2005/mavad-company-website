// "use client"
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import dynamic from 'next/dynamic';
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AnalyticsProvider } from "@/components/providers/analytics-provider";
import { ReduxProvider } from "@/lib/redux/Provider";
import { ConditionalLayout } from "@/components/layout/ConditionalLayout";
import { Toaster } from "@/components/ui/toaster";

// Lazy load heavy components
// const WhatsAppButton = dynamic(
//   () => import("@/components/ui/whatsapp-button").then(mod => ({ default: mod.WhatsAppButton })),
//   { ssr: false }
// );

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mvad.com'),
  title: {
    default: 'MVAD - From Idea to Completion',
    template: '%s | MVAD'
  },
  description: 'MVAD delivers comprehensive business solutions across consulting, construction, events, software development, and maintenance services. Whatever your need, we make it happen - from idea to completion.',
  keywords: [
    'business consulting', 'construction management', 'event planning',
    'software development', 'web development', 'AMC services',
    'maintenance contracts', 'project management', 'MVAD',
    'idea to completion', 'integrated solutions'
  ],
  authors: [{ name: 'MVAD Team', url: 'https://mvad.com' }],
  creator: 'MVAD - From Idea to Completion',
  publisher: 'MVAD',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mvad.com',
    title: 'MVAD - From Idea to Completion',
    description: 'Comprehensive business solutions across multiple industries. We transform ideas into reality.',
    siteName: 'MVAD',
    images: [
      {
        url: '/Gemini_Generated_Image_i88iysi88iysi88i.png',
        width: 1200,
        height: 630,
        alt: 'MVAD - From Idea to Completion Logo',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MVAD - From Idea to Completion',
    description: 'Comprehensive business solutions across multiple industries',
    images: ['/Gemini_Generated_Image_i88iysi88iysi88i.png'],
    creator: '@mvad_official',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: 'https://mvad.com',
    languages: {
      'en-US': 'https://mvad.com',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://images.pexels.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />

        {/* Favicon and app icons */}
        <link rel="icon" href="/Gemini_Generated_Image_i88iysi88iysi88i.png" />
        <link rel="apple-touch-icon" href="/Gemini_Generated_Image_i88iysi88iysi88i.png" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "MVAD",
              "url": "https://mvad.com",
              "logo": "https://mvad.com/Gemini_Generated_Image_i88iysi88iysi88i.png",
              "description": "From Idea to Completion - Comprehensive business solutions across consulting, construction, events, software development, and maintenance services.",
              "foundingDate": "2020",
              "slogan": "From Idea to Completion",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Business District",
                "addressLocality": "City",
                "addressRegion": "State",
                "postalCode": "12345",
                "addressCountry": "US"
              },
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": "+1-555-123-4567",
                  "contactType": "Customer Service",
                  "availableLanguage": ["English"],
                  "areaServed": "US"
                }
              ],
              "sameAs": [
                "https://facebook.com/mvad",
                "https://twitter.com/mvad_official",
                "https://linkedin.com/company/mvad",
                "https://instagram.com/mvad_official"
              ],
              "serviceType": [
                "Business Consulting",
                "Construction Management",
                "Event Management",
                "Software Development",
                "AMC Services"
              ],
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              }
            })
          }}
        />

        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What services does MVAD provide?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "MVAD provides comprehensive business solutions including business consulting, construction management, event management, software development, and AMC services."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How long has MVAD been in business?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "MVAD was founded in 2020 and has been delivering integrated business solutions for over 4 years."
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <ReduxProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <AnalyticsProvider googleAnalyticsId={process.env.NEXT_PUBLIC_GA_ID}>
              <ConditionalLayout>
                {children}
              </ConditionalLayout>
              <Toaster />
            </AnalyticsProvider>
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}