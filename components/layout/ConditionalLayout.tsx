'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    // Admin routes: no header, footer, or WhatsApp button
    return <>{children}</>;
  }

  // Public routes: include header, footer, and WhatsApp button
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16" role="main">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
