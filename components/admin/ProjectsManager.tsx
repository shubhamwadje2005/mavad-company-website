'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FolderKanban } from 'lucide-react';

export default function ProjectsManager() {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <FolderKanban className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Recent Work / Projects</CardTitle>
            <CardDescription>Manage your portfolio and project showcase</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground mb-3">
            Manage all your projects including:
          </p>
          <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
            <li>Add, edit, and delete projects</li>
            <li>Upload project images and details</li>
            <li>Set categories and technologies</li>
            <li>Control project visibility</li>
          </ul>
        </div>
        <Button asChild className="w-full">
          <Link href="/admin/projects" className="flex items-center justify-center gap-2">
            Manage Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
