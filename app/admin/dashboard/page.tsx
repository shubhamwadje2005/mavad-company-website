'use client';

import { useEffect } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import { useGetDashboardStatsQuery } from '@/lib/redux/services/adminApi';
import {
  EnvelopeIcon,
  BriefcaseIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

export default function AdminDashboard() {
  const { data, isLoading, error } = useGetDashboardStatsQuery();

  const stats = [
    {
      name: 'Total Contacts',
      value: (data?.data as any)?.contacts?.total || 0,
      icon: EnvelopeIcon,
      color: 'bg-blue-500',
      change: `${(data?.data as any)?.contacts?.pending || 0} pending`,
    },
    {
      name: 'Career Applications',
      value: (data?.data as any)?.careers?.total || 0,
      icon: BriefcaseIcon,
      color: 'bg-green-500',
      change: `${(data?.data as any)?.careers?.pending || 0} pending`,
    },
    {
      name: 'Contacted',
      value: (data?.data as any)?.contacts?.contacted || 0,
      icon: CheckCircleIcon,
      color: 'bg-purple-500',
      change: 'Follow-ups',
    },
    {
      name: 'Hired',
      value: (data?.data as any)?.careers?.hired || 0,
      icon: CheckCircleIcon,
      color: 'bg-yellow-500',
      change: 'This month',
    },
  ];


  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Page header */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back! Here's what's happening with your business today.
            </p>
          </div>

          {/* Stats grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">Failed to load dashboard stats</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.name}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
                  >
                    <div className="flex items-center">
                      <div className={`${stat.color} rounded-lg p-3`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-gray-400 mt-1">{stat.change}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Recent activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Contacts */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Recent Contacts</h2>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : (data?.data as any)?.recentContacts?.length ? (
                  <div className="space-y-4">
                    {(data?.data as any).recentContacts.map((contact: any) => (
                      <div key={contact.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                          <p className="text-xs text-gray-500">{contact.email}</p>
                          <p className="text-xs text-gray-400">{contact.service}</p>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${contact.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : contact.status === 'contacted'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                            }`}
                        >
                          {contact.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No recent contacts</p>
                )}
              </div>

            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : (data?.data as any)?.recentApplications?.length ? (
                  <div className="space-y-4">
                    {(data?.data as any).recentApplications.map((app: any) => (
                      <div key={app.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{app.applicantName}</p>
                          <p className="text-xs text-gray-500">{app.jobTitle}</p>
                          <p className="text-xs text-gray-400">{app.department}</p>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${app.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : app.status === 'shortlisted'
                                ? 'bg-blue-100 text-blue-800'
                                : app.status === 'interviewed'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-green-100 text-green-800'
                            }`}
                        >
                          {app.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No recent applications</p>
                )}
              </div>

            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
