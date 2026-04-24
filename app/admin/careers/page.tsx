'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetAllApplicationsQuery,
  useUpdateApplicationMutation,
  useDeleteApplicationMutation,
} from '@/lib/redux/services/careerApi';
import {
  BriefcaseIcon,
  EnvelopeIcon,
  PhoneIcon,
  TrashIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';

export default function CareersPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error, refetch } = useGetAllApplicationsQuery({ page, limit: 10 });
  const [updateApplication] = useUpdateApplicationMutation();
  const [deleteApplication] = useDeleteApplicationMutation();
  const [selectedApp, setSelectedApp] = useState<any>(null);

  console.log('Career Page Data:', { data, isLoading, error });
  type Status = "new" | "reviewing" | "shortlisted" | "interview" | "rejected" | "hired";

  const handleStatusChange = async (appId: string, newStatus: Status) => {
    try {
      await updateApplication({ id: appId, data: { status: newStatus } }).unwrap();
      refetch();
    } catch (error) {
      console.error('Failed to update application:', error);
    }
  };

  const handleDelete = async (appId: string) => {
    if (confirm('Are you sure you want to delete this application?')) {
      try {
        await deleteApplication(appId).unwrap();
        refetch();
      } catch (error) {
        console.error('Failed to delete application:', error);
      }
    }
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Career Applications</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage job applications and candidate pipeline
            </p>
          </div>

          {/* Applications table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {error ? (
              <div className="p-8 text-center">
                <p className="text-red-500">Error loading applications: {JSON.stringify(error)}</p>
              </div>
            ) : isLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-500">Loading applications...</p>
              </div>
            ) : data?.data?.data?.length ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Applicant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Position
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Experience
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.data.data.map((app: any) => (
                      <tr key={app._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {app.applicantName}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center mt-1">
                              <EnvelopeIcon className="h-4 w-4 mr-1" />
                              {app.email}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center mt-1">
                              <PhoneIcon className="h-4 w-4 mr-1" />
                              {app.phone}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{app.jobTitle}</div>
                          <div className="text-sm text-gray-500">{app.department}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-900">{app.experience} years</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={app.status}
                            onChange={(e) => handleStatusChange(app._id, e.target.value as Status)}
                            className={`px-2 py-1 text-xs rounded-full font-medium ${app.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : app.status === 'shortlisted'
                                ? 'bg-blue-100 text-blue-800'
                                : app.status === 'interviewed'
                                  ? 'bg-purple-100 text-purple-800'
                                  : app.status === 'hired'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                              }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="interviewed">Interviewed</option>
                            <option value="hired">Hired</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => setSelectedApp(app)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <EyeIcon className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(app._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center">
                <BriefcaseIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No applications found</p>
              </div>
            )}

            {/* Pagination */}
            {data?.data?.pagination && (
              <div className="px-6 py-4 border-t flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {data.data.data.length} of {data.data.pagination.totalItems} results
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2">
                    Page {page} of {data.data.pagination.totalPages}
                  </span>
                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === data.data.pagination.totalPages}
                    className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Application detail modal */}
          {selectedApp && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex items-center justify-center min-h-screen px-4">
                <div
                  className="fixed inset-0 bg-gray-500 bg-opacity-75"
                  onClick={() => setSelectedApp(null)}
                />
                <div className="relative bg-white rounded-lg max-w-2xl w-full p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4">Application Details</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Applicant Name</label>
                      <p className="text-gray-900">{selectedApp.applicantName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900">{selectedApp.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Phone</label>
                      <p className="text-gray-900">{selectedApp.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Job Title</label>
                      <p className="text-gray-900">{selectedApp.jobTitle}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Department</label>
                      <p className="text-gray-900">{selectedApp.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Experience</label>
                      <p className="text-gray-900">{selectedApp.experience} years</p>
                    </div>
                    {selectedApp.coverLetter && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Cover Letter</label>
                        <p className="text-gray-900">{selectedApp.coverLetter}</p>
                      </div>
                    )}
                    {selectedApp.resumeUrl && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Resume</label>
                        <a
                          href={selectedApp.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View Resume
                        </a>
                      </div>
                    )}
                    <div>
                      <label className="text-sm font-medium text-gray-500">Status</label>
                      <p className="text-gray-900">{selectedApp.status}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => setSelectedApp(null)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
