'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Users } from 'lucide-react';

export default function AboutEditorManager() {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>About Page Editor</CardTitle>
            <CardDescription>Manage company story, mission, vision, and team</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground mb-3">
            Edit all about page sections including:
          </p>
          <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
            <li>Hero section and company story</li>
            <li>Mission, vision, and values</li>
            <li>Timeline and journey</li>
            <li>Team members and achievements</li>
          </ul>
        </div>
        <Button asChild className="w-full">
          <Link href="/admin/about-editor" className="flex items-center justify-center gap-2">
            Open About Editor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
