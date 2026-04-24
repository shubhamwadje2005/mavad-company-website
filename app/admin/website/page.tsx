'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FooterManager from '@/components/admin/FooterManager';
import HomeEditorManager from '@/components/admin/HomeEditorManager';
import AboutEditorManager from '@/components/admin/AboutEditorManager';
import ContactInfoManager from '@/components/admin/ContactInfoManager';
import ProjectsManager from '@/components/admin/ProjectsManager';
import ClientsManager from '@/components/admin/ClientsManager';
import CareersManager from '@/components/admin/CareersManager';

export default function WebsiteSettingsPage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Website Settings</h1>
            <p className="mt-2 text-gray-600">
              Manage your website content across all pages
            </p>
          </div>

          <Tabs defaultValue="footer" className="space-y-4">
            <TabsList>
              <TabsTrigger value="footer">Footer</TabsTrigger>
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="projects">Recent Work</TabsTrigger>
              <TabsTrigger value="clients">Clients</TabsTrigger>
              <TabsTrigger value="careers">Careers</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
            </TabsList>

            <TabsContent value="footer" className="space-y-4">
              <FooterManager />
            </TabsContent>

            <TabsContent value="home" className="space-y-4">
              <HomeEditorManager />
            </TabsContent>

            <TabsContent value="about" className="space-y-4">
              <AboutEditorManager />
            </TabsContent>

            <TabsContent value="projects" className="space-y-4">
              <ProjectsManager />
            </TabsContent>

            <TabsContent value="clients" className="space-y-4">
              <ClientsManager />
            </TabsContent>

            <TabsContent value="careers" className="space-y-4">
              <CareersManager />
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <ContactInfoManager />
            </TabsContent>
          </Tabs>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
