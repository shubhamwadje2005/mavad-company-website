'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ContactSettingsManager() {
  return (
    <Card>
      <CardContent className="py-12 text-center">
        <h3 className="text-xl font-semibold mb-4">Contact Form Submissions</h3>
        <p className="text-muted-foreground mb-6">
          View and manage contact form submissions
        </p>
        <Button asChild>
          <Link href="/admin/contacts">
            Go to Contacts
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
