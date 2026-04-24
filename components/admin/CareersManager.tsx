'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';

export default function CareersManager() {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Careers Management</CardTitle>
            <CardDescription>Manage job postings, company values, and benefits</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground mb-3">
            Manage your careers section including:
          </p>
          <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
            <li>Add, edit, and delete job postings</li>
            <li>Manage company values and culture</li>
            <li>Edit "Why Work With Us?" benefits</li>
            <li>Control job visibility and status</li>
            <li>Update career page content</li>
          </ul>
        </div>
        <Button asChild className="w-full">
          <Link href="/admin/careers-editor" className="flex items-center justify-center gap-2">
            Open Careers Editor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
