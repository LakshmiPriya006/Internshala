"use client";
import { useState, useEffect } from "react";
import { MapPin, IndianRupee, MailIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from 'next-auth/react';
import LogoutButton from "@/app/employers/logout/page";
import SingleImageMarquee from "./slider/page";
import ProfileDropdown from "@/components/ProfileDropdown";

export interface Job {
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
  duration?: string;
  experience?: string; // Only for Job
  startDate: string;
  applyBy: string;
  skills: string[];
  jobType: "Job" | "Internship";
  postedDate: string;
}



export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const router = useRouter();
  const [filters, setFilters] = useState({ location: "", jobType: "" });
  const jobsList = jobs.filter(job => job.jobType === 'Job');
  const internshipsList = jobs.filter(job => job.jobType === 'Internship');
  const { data: session } = useSession();
  const userName = session?.user?.email || 'U'; // fallback 'U' if no name
  const firstChar = userName.charAt(0).toUpperCase();


  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    if (!value) {
      return;
    }

    const [jobType, location] = value.split('|');
    setFilters({ jobType, location: location || "" });

    const params = new URLSearchParams();

    params.append('jobType', jobType);

    if (location) {
      params.append('location', location);
    }

    router.push(`/jobs?${params.toString()}`);
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("/api/jobs?limit=10");
        const data = await res.json();
        
        if (data.jobs) {
          setJobs(data.jobs);
        } else {
          // Fallback for old API format
          setJobs(data);
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
      }
    };
    fetchJobs();
  }, []);

  type JobCardProps = {
    job: Job;
  };



  function JobCard({ job }: JobCardProps) {
    return (
      <div className="p-4 shadow-md rounded-xl border border-gray-200 bg-white flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold">{job.role}</h2>
          <p className="text-gray-600">{job.company}</p>

          <div className="flex items-center text-sm text-gray-500 mt-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{job.location}</span>
          </div>

          {job.jobType === "Job" && job.salary.min && (
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <IndianRupee className="w-4 h-4 mr-1" />
              <span>
                ₹ {job.salary.min.toLocaleString()} - {job.salary.max?.toLocaleString()} / {job.salary.type}
              </span>
            </div>
          )}

          {job.jobType === "Internship" && job.duration && (
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <span>Duration: {job.duration}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
            {job.jobType}
          </span>
          <span className="text-blue-600 text-sm font-medium hover:underline">
            View details →
          </span>
        </div>
      </div>
    )
  }


  return (
    <div>
      <header className="flex flex-col md:flex-row items-center justify-between px-4 md:px-6 py-4 shadow-md gap-4">
        {/* Logo */}
        <Link href="/">
          <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749545181/Screenshot_2025-06-10_141525_s9ehsl.png" alt="Internshala Logo" className="h-[40px] md:h-[50px]" />
        </Link>

        {/* Navigation */}
        <div className="flex items-center space-x-4 md:space-x-6 overflow-x-auto">
          <select onChange={handleChange}
            className="px-3 py-1 rounded cursor-pointer text-gray-700 hover:text-blue-500 text-sm md:text-base">
            <option value="">Jobs</option>
            <option value="Job|Work From Home">Work From Home</option>
            <option value="Job|Delhi">Jobs in Delhi</option>
            <option value="Job|Mumbai">Jobs in Mumbai </option>
            <option value="Job|Banglore">Jobs in Banglore</option>
            <option value="Job|Chennai">Jobs in Chennai</option>
            <option value="Job|Hyderabad">Jobs in Hyderabad</option>
          </select>

          <select onChange={handleChange} className="px-3 py-1 rounded cursor-pointer text-gray-700 hover:text-blue-500 text-sm md:text-base">
            <option>Internships</option>
            <option value="Internship|Work From Home">Work From Home</option>
            <option value="Internship|Delhi">Internships in Delhi</option>
            <option value="Internship|Mumbai">Internships in Mumbai </option>
            <option value="Internship|Banglore">Internships in Banglore</option>
            <option value="Internship|Chennai">Internships in Chennai</option>
            <option value="Internship|Hyderabad">Internships in Hyderabad</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {!session ? (
            <>
              <button onClick={() => router.push('/login')}
                className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                Login
              </button>
              <button onClick={() => router.push('/register')}
                className="bg-[#00a5ec] text-white px-4 py-1 rounded hover:bg-[white] hover:text-[#00a5ec] hover:border hover:border-[#0088c7]">
                Register
              </button>
              <Link href={`/employers/register`} className="text-[#00a5ec] font-medium hover:underline border-l border-[#82807f] pl-4">
                For employers ➔
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-2">
                <ProfileDropdown session={session} />
                <LogoutButton />
              </div>
            </>
          )}
        </div>
      </header>

      <section
        className="w-full flex flex-col lg:flex-row justify-between items-center px-4 md:px-10 py-8 md:py-12"
        style={{
          background: "radial-gradient(211.08% 43.65% at 33.13% 61.21%, rgb(29, 90, 170) 0%, rgb(0, 43, 103) 100%)",
        }}
      >
        {/* Left Content */}
        <div className="max-w-xl text-white space-y-4 md:space-y-6 text-center lg:text-left mb-8 lg:mb-0">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            India's <span className="text-yellow-400">#1 platform</span>
          </h1>
          <p className="text-lg md:text-xl">For fresher jobs, internships and courses</p>

          <button onClick={() => router.push('/register')}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-[#2f66c9] text-white text-sm md:text-base font-medium rounded-md border border-[#5d94e9] hover:bg-[#305dc5] transition mx-auto lg:mx-0">
            <MailIcon className="inline-block w-4 h-4 md:w-5 md:h-5 text-white" />
            Continue with Email
          </button>
          <p className="text-sm md:text-md text-white">
            By continuing, you agree to our <span className="underline">T&C.</span>
          </p>
        </div>

        {/* Right Image */}
        <img
          src="https://internshala.com/static/images/homepage/banner/r767_v1.webp"
          alt="Students working on laptops - Find your dream internship"
          className="w-full max-w-[300px] md:max-w-[400px] lg:w-[500px] h-auto object-contain"
        />
      </section>
      <SingleImageMarquee />
      <div className="bg-gradient-to-b from-white to-blue-100 to-blue-200 p-10 pt-16 pb-16">
        <h1 className="text-[30px] font-bold">What are you looking for today?</h1>

        {/* Freshers Jobs */}
        <h3 className="text-[24px] font-bold mt-8 mb-3">Freshers Jobs</h3>
        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex space-x-4 snap-x snap-mandatory px-4">
            {jobsList.map((job) => (
              <Link key={job._id} href={`/jobs/${job._id}`} className="min-w-[300px] snap-center">
                <JobCard job={job} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-white to-blue-100 to-blue-200 p-10 pt-16 pb-16">
        {/* Internships */}
        <h3 className="text-[24px] font-bold mt-8 mb-3">Internships</h3>
        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex space-x-4 snap-x snap-mandatory px-4">
            {internshipsList.map((job) => (
              <Link key={job._id} href={`/jobs/${job._id}`} className="min-w-[300px] snap-center">
                <JobCard job={job} />
              </Link>
            ))}
          </div>
        </div>
      </div>



    </div>

  );
}
