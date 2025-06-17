'use client';

import { useEffect, useState } from 'react';
import Link from "next/link";
import ProtectedRoute from '@/components/ProtectedRoute';
import { Briefcase, Calendar, FileText, Clock, LogOut, Search, ChevronDown, FileCheck } from 'lucide-react';

type Application = {
  _id: string;
  userId: string;
  jobId: string;
  coverLetter: string;
  experience: string;
  appliedAt: string;
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('newest');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch('/api/apply');
        const data: Application[] = await res.json();
        setApplications(data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const filteredApplications = applications
    .filter(app =>
      app.jobId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.coverLetter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.experience.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime();
      } else {
        return new Date(a.appliedAt).getTime() - new Date(b.appliedAt).getTime();
      }
    });

  const getStatusColor = (date: string) => {
    const daysAgo = Math.floor((new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (daysAgo <= 7) return 'bg-green-100 text-green-800';
    if (daysAgo <= 30) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (date: string) => {
    const daysAgo = Math.floor((new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (daysAgo === 0) return 'Applied Today';
    if (daysAgo === 1) return 'Applied Yesterday';
    if (daysAgo <= 7) return `Applied ${daysAgo} days ago`;
    if (daysAgo <= 30) return `Applied ${daysAgo} days ago`;
    return `Applied ${Math.floor(daysAgo / 30)} month${Math.floor(daysAgo / 30) > 1 ? 's' : ''} ago`;
  };


  if (loading) {
    return (
      <ProtectedRoute requiredRole="user">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 flex items-center space-x-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="text-xl font-semibold text-gray-700">Loading your applications...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requiredRole="user">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-lg border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-3">
                <img
                  src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749545181/Screenshot_2025-06-10_141525_s9ehsl.png"
                  className="h-[50px]"
                  alt="Logo"
                />
              </Link>

              <div className="flex items-center space-x-3">
                <Link href="/">
                  <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                    {/* <Home className="w-4 h-4" /> */}
                    <span>Home</span>
                  </button>
                </Link>
                <Link href="/employers/logout">
                  <button className="flex justify-between items-center text-[white] bg-[#00a5ec] px-4 py-1 rounded hover:bg-[white] hover:text-[#00a5ec] hover:border hover:border-[#00a5ec]">
                    <LogOut className="w-4 h-4 mr-2" />
                    <span>Logout</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-[#00a5ec] mb-2">My Applications</h1>
              <p className="text-gray-600">Track and manage your job applications</p>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 w-[80%]">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search applications by job ID, cover letter, or experience..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00a5ec] focus:border-transparent outline-none transition-all duration-200"
                  />
                </div>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-[#00a5ec] focus:border-transparent outline-none transition-all duration-200"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 min-w-[200px] mb-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#00a5ec]">{applications.length}</p>
                <p className="text-sm text-gray-500">Total Applications</p>
              </div>
            </div>
          </div>



          {filteredApplications.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <Briefcase className="mx-auto w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {searchTerm ? 'No matching applications found' : 'No applications yet'}
              </h3>
              <p className="text-gray-500">
                {searchTerm ? 'Try adjusting your search terms' : 'Start applying to jobs to see them here'}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {filteredApplications.map((app) => (
                <div
                  key={app._id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1"
                >
                  <div className="bg-gradient-to-r from-[#66d3f5] to-[#00a5ec] p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-white/20 rounded-lg p-2">
                          <FileCheck className="w-5 h-5 text-[white]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">Job Application</h3>
                          <p className="text-blue-100 text-sm">ID: {app.jobId}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.appliedAt)}`}>
                        {getStatusText(app.appliedAt)}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <FileText className="w-4 h-4 text-[#66d3f5]" />
                          <span className="font-medium text-[#66d3f5]">Cover Letter</span>
                        </div>
                        <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                          {app.coverLetter.length > 240
                            ? `${app.coverLetter.substring(0, 240)}...`
                            : app.coverLetter
                          }
                        </p>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Briefcase className='w-4 h-4 text-[#66d3f5]' />
                          <span className="font-medium text-[#66d3f5]">Experience</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          {app.experience}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">
                            {new Date(app.appliedAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">
                            {new Date(app.appliedAt).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {applications.length > 0 && (
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-[#00a5ec] mb-6">Application Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {applications.filter(app => {
                      const daysAgo = Math.floor((new Date().getTime() - new Date(app.appliedAt).getTime()) / (1000 * 60 * 60 * 24));
                      return daysAgo <= 7;
                    }).length}
                  </div>
                  <p className="text-green-700 font-medium">This Week</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {applications.filter(app => {
                      const daysAgo = Math.floor((new Date().getTime() - new Date(app.appliedAt).getTime()) / (1000 * 60 * 60 * 24));
                      return daysAgo <= 30;
                    }).length}
                  </div>
                  <p className="text-blue-700 font-medium">This Month</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {Math.round(applications.reduce((acc, app) => acc + app.coverLetter.length, 0) / applications.length)}
                  </div>
                  <p className="text-purple-700 font-medium">Avg. Cover Letter Length</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute >
  );
}