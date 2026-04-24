'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetAllContentQuery,
  useDeleteContentMutation,
} from '@/lib/redux/services/contentApi';
import {
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const PAGES = [
  { id: 'home', name: 'Home', color: 'bg-blue-100 text-blue-800 hover:bg-blue-200' },
  { id: 'about', name: 'About', color: 'bg-purple-100 text-purple-800 hover:bg-purple-200' },
  { id: 'services', name: 'Services', color: 'bg-green-100 text-green-800 hover:bg-green-200' },
  { id: 'recent-work', name: 'Recent Work', color: 'bg-orange-100 text-orange-800 hover:bg-orange-200' },
  { id: 'clients', name: 'Clients', color: 'bg-pink-100 text-pink-800 hover:bg-pink-200' },
  { id: 'careers', name: 'Careers', color: 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200' },
  { id: 'contact', name: 'Contact', color: 'bg-teal-100 text-teal-800 hover:bg-teal-200' },
];

export default function PageContentPage() {
  const [selectedPage, setSelectedPage] = useState('home');
  const { data, isLoading, refetch } = useGetAllContentQuery({
    pageName: selectedPage,
  });

  const [deleteContent] = useDeleteContentMutation();

  const contentList = data?.data?.data || [];

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this content section?')) {
      try {
        await deleteContent(id).unwrap();
        refetch();
      } catch (error) {
        console.error('Failed to delete content:', error);
        alert('Failed to delete content. Please try again.');
      }
    }
  };

  const renderContentPreview = (content: any) => {
    if (typeof content === 'object') {
      return (
        <div className="space-y-2">
          {Object.entries(content).slice(0, 5).map(([key, value]) => (
            <div key={key} className="text-sm">
              <span className="font-medium text-gray-700">{key}:</span>{' '}
              <span className="text-gray-600">
                {typeof value === 'object'
                  ? JSON.stringify(value).substring(0, 60) + '...'
                  : String(value).substring(0, 60) + (String(value).length > 60 ? '...' : '')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return <p className="text-sm text-gray-600">{String(content).substring(0, 200)}</p>;
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Page Content Management</h1>
            <p className="mt-2 text-gray-600">
              Click on a page chip to view and manage its content sections
            </p>
          </div>

          {/* Page Chips */}
          <div className="flex flex-wrap gap-3">
            {PAGES.map((page) => (
              <button
                key={page.id}
                onClick={() => setSelectedPage(page.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${selectedPage === page.id
                    ? page.color + ' ring-2 ring-offset-2 ring-gray-400 shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {page.name}
              </button>
            ))}
          </div>

          {/* Content for Selected Page */}
          <div>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading content...</p>
              </div>
            ) : contentList.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500 text-lg">No content found for {selectedPage} page</p>
                  <p className="text-sm text-gray-400 mt-2">
                    {selectedPage === 'home'
                      ? 'Use the "Home Page Editor" to manage Home content'
                      : 'Create content sections for this page'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {contentList.map((content: any) => (
                  <Card key={content._id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl flex items-center gap-3">
                            <span>{content.sectionName}</span>
                            <Badge variant={content.isActive ? 'default' : 'secondary'}>
                              {content.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                            <Badge variant="outline">{content.contentType}</Badge>
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            Order: {content.order}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              if (selectedPage === 'home') {
                                window.location.href = '/admin/home-editor';
                              } else {
                                alert('Use Home Page Editor for Home content. Other pages coming soon!');
                              }
                            }}
                          >
                            <PencilIcon className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(content._id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <TrashIcon className="h-4 w-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Content Preview:</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            {renderContentPreview(content.content)}
                          </div>
                        </div>

                        {content.metadata && Object.keys(content.metadata).length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Metadata:</h4>
                            <div className="bg-gray-50 p-3 rounded border border-gray-200">
                              <code className="text-xs text-gray-600">
                                {JSON.stringify(content.metadata, null, 2)}
                              </code>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-3 border-t">
                          <div className="text-xs text-gray-500">
                            Last updated: {new Date(content.updatedAt).toLocaleDateString()}
                          </div>
                          {selectedPage === 'home' && (
                            <Button
                              size="sm"
                              onClick={() => (window.location.href = '/admin/home-editor')}
                            >
                              Edit in Home Editor
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Help Text */}
          {selectedPage === 'home' && contentList.length > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="py-4">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tip:</strong> Use the{' '}
                  <button
                    onClick={() => (window.location.href = '/admin/home-editor')}
                    className="underline font-medium hover:text-blue-900"
                  >
                    Home Page Editor
                  </button>{' '}
                  for a simpler way to edit Home page content without JSON.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
