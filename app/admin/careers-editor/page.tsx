'use client';

import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Briefcase, ArrowRight } from 'lucide-react';
import HeroEditor from '@/components/admin/careers/HeroEditor';
import ValuesEditor from '@/components/admin/careers/ValuesEditor';
import BenefitsEditor from '@/components/admin/careers/BenefitsEditor';

export default function CareersEditorPage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Careers Page Editor</h1>
            <p className="mt-2 text-gray-600">
              Manage your careers page content, values, benefits, and job postings
            </p>
          </div>

          <Tabs defaultValue="jobs" className="space-y-4">
            <TabsList>
              <TabsTrigger value="jobs">Job Postings</TabsTrigger>
              <TabsTrigger value="hero">Hero Section</TabsTrigger>
              <TabsTrigger value="values">Our Values</TabsTrigger>
              <TabsTrigger value="benefits">Why Work With Us</TabsTrigger>
            </TabsList>

            <TabsContent value="jobs" className="space-y-4">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Job Postings Management</CardTitle>
                      <CardDescription>Add, edit, and delete job openings</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-3">
                      Manage your job postings including:
                    </p>
                    <ul className="text-sm space-y-1 ml-4 list-disc text-muted-foreground">
                      <li>Job title, department, and location</li>
                      <li>Job description and requirements</li>
                      <li>Responsibilities and benefits</li>
                      <li>Salary range and job type</li>
                      <li>Activate/deactivate job listings</li>
                    </ul>
                  </div>
                  <Button asChild className="w-full">
                    <Link href="/admin/jobs" className="flex items-center justify-center gap-2">
                      Manage Job Postings
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hero" className="space-y-4">
              <HeroEditor />
            </TabsContent>

            <TabsContent value="values" className="space-y-4">
              <ValuesEditor />
            </TabsContent>

            <TabsContent value="benefits" className="space-y-4">
              <BenefitsEditor />
            </TabsContent>
          </Tabs>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
