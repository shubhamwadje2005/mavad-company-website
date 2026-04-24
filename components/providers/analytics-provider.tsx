"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

interface AnalyticsProviderProps {
  children: React.ReactNode;
  googleAnalyticsId?: string;
}

export function AnalyticsProvider({ children, googleAnalyticsId }: AnalyticsProviderProps) {
  useEffect(() => {
    // Initialize analytics tracking
    if (googleAnalyticsId && typeof window !== 'undefined') {
      window.gtag?.('config', googleAnalyticsId, {
        page_title: document.title,
        page_location: window.location.href,
      });
    }
  }, [googleAnalyticsId]);

  return (
    <>
      {/* Google Analytics */}
      {googleAnalyticsId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}', {
                  page_title: document.title,
                  page_location: window.location.href,
                });
              `,
            }}
          />
        </>
      )}
      
      {/* Performance monitoring */}
      <Script
        id="performance-observer"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            if ('PerformanceObserver' in window) {
              const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                  if (entry.entryType === 'largest-contentful-paint') {
                    console.log('LCP:', entry.startTime);
                  }
                  if (entry.entryType === 'first-input') {
                    console.log('FID:', entry.processingStart - entry.startTime);
                  }
                }
              });
              observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input'] });
            }
          `,
        }}
      />
      
      {children}
    </>
  );
}