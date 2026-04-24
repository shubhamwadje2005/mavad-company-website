'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Home } from 'lucide-react';

export default function HomeEditorManager() {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Home className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Home Page Editor</CardTitle>
            <CardDescription>Manage hero, services, features, and more</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground mb-3">
            Edit all home page sections including:
          </p>
          <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
            <li>Hero section with badges and CTAs</li>
            <li>Services overview</li>
            <li>Features and benefits</li>
            <li>Statistics and testimonials</li>
          </ul>
        </div>
        <Button asChild className="w-full">
          <Link href="/admin/home-editor" className="flex items-center justify-center gap-2">
            Open Home Editor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
