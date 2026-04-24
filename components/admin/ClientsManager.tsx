'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';

export default function ClientsManager() {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Clients Management</CardTitle>
            <CardDescription>Manage client logos, testimonials, and success stories</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground mb-3">
            Manage your clients section including:
          </p>
          <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
            <li>Add, edit, and delete client profiles</li>
            <li>Upload client logos and information</li>
            <li>Manage testimonials and case studies</li>
            <li>Organize by industry categories</li>
            <li>Display statistics and metrics</li>
          </ul>
        </div>
        <Button asChild className="w-full">
          <Link href="/admin/clients" className="flex items-center justify-center gap-2">
            Manage Clients
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
