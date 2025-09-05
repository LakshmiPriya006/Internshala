"use client"
import React, { useState, useEffect } from 'react';
import { Search, Plus, Users, Calendar, MapPin, DollarSign, BanknoteIcon } from 'lucide-react';
import Link from 'next/link';
import LogoutButton from '../logout/page';

interface Job {
  _id: string;
  role: string;
  company: string;
  location: string;
  salary: {
    stipend?: number;
    min?: number;
    max?: number;
    currency?: string;
    type?: string;
  };
  duration: string;
  experience: string;
  startDate: string;
  applyBy: string;
  skills: string[];
  jobType: 'Job' | 'Internship';
  postedDate: string;
  employerEmail: string;
}

const EmployerDashboard: React.FC = () => {
  const [posts, setPosts] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/employers/posts');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
        // Mock data for demo
        setPosts([
          {
            _id: '1',
            role: 'Frontend Developer',
            company: 'TechCorp Solutions',
            location: 'Mumbai, Maharashtra',
            salary: { stipend: 15000, currency: 'INR', type: 'monthly' },
            duration: '3 months',
            experience: 'Fresher',
            startDate: '2024-07-01',
            applyBy: '2024-06-25',
            skills: ['React', 'JavaScript', 'CSS'],
            jobType: 'Internship',
            postedDate: '2024-06-10',
            employerEmail: 'hr@techcorp.com'
          },
          {
            _id: '2',
            role: 'Full Stack Developer',
            company: 'TechCorp Solutions',
            location: 'Bangalore, Karnataka',
            salary: { min: 800000, max: 1200000, currency: 'INR', type: 'yearly' },
            duration: 'Full-time',
            experience: '2-3 years',
            startDate: '2024-07-15',
            applyBy: '2024-06-30',
            skills: ['Node.js', 'React', 'MongoDB'],
            jobType: 'Job',
            postedDate: '2024-06-08',
            employerEmail: 'hr@techcorp.com'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatSalary = (salary: Job['salary']) => {
    if (salary.stipend) {
      return `₹${salary.stipend.toLocaleString()}/month`;
    }
    if (salary.min && salary.max) {
      return `₹${(salary.min / 100000).toFixed(1)}L - ₹${(salary.max / 100000).toFixed(1)}L`;
    }
    return 'Not disclosed';
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <header className="flex items-center justify-between px-6 py-4 shadow-sm">
        <Link href="/">
          <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" className="h-[50px]" />
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/">
            <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
              Home
            </button>
          </Link>
          <LogoutButton/>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your job postings and applications</p>
          </div>
          <Link href="/jobs/post">
          <button className="mt-4 sm:mt-0 bg-[#00a5ec] text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Plus size={20} />
            Post New Job
          </button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="text-blue-600" size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Posts</p>
                <p className="text-2xl font-bold text-gray-900">{posts.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <Calendar className="text-green-600" size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Posts</p>
                <p className="text-2xl font-bold text-gray-900">{posts.filter(p => new Date(p.applyBy) > new Date()).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <DollarSign className="text-purple-600" size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">{posts.filter(p => new Date(p.postedDate).getMonth() === new Date().getMonth()).length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by role or location..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No posts found</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div key={post._id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{post.role}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${post.jobType === 'Internship'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                        }`}>
                        {post.jobType}
                      </span>
                    </div>

                    <p className="text-gray-700 font-medium mb-2">{post.company}</p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {post.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <BanknoteIcon size={16} />
                        {formatSalary(post.salary)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {post.duration}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.skills.map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="text-sm text-gray-500">
                      <span>Apply by: {new Date(post.applyBy).toLocaleDateString()}</span>
                      <span className="mx-2">•</span>
                      <span>Posted: {new Date(post.postedDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* <div className="flex gap-2 mt-4 sm:mt-0">
                    <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">
                      View Applications
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                      Edit
                    </button>
                  </div> */}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;