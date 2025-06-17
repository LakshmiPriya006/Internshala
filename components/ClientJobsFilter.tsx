"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin, PlayCircleIcon, Banknote, Briefcase, Hourglass } from "lucide-react";

type JobType = {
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
    experience?: string;
    startDate: string;
    applyBy: string;
    skills: string[];
    jobType: "Job" | "Internship";
    postedDate: string;
};


export default function ClientJobsFilter({ jobs }: { jobs: JobType[] }) {
    const [filter, setFilter] = useState<'All' | 'Job' | 'Internship'>('All');
    const filteredJobs = filter === 'All' ? jobs : jobs.filter(job => job.jobType === filter);

    return (
        <div>
            <div className="flex space-x-4 mb-4 pl-[550px]">
                {['All', 'Job', 'Internship'].map(type => (
                    <button
                        key={type}
                        onClick={() => setFilter(type as 'All' | 'Job' | 'Internship')}
                        className={`px-4 py-1 rounded ${filter === type ? 'bg-[#00a5ec] text-white' : 'border border-[#00a5ec] text-[#00a5ec]'}`}
                    >
                        {type === 'All' ? 'All' : type + 's'}
                    </button>
                ))}
            </div>
            <div className="grid gap-4">
                {filteredJobs.map((job) => (
                    <Link key={job._id} href={`/jobs/${job._id}`}>
                        <div className="pl-[400px] mb-4">
                            <div className="w-[600px] p-4 bg-white rounded-xl shadow flex flex-col gap-3 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="font-semibold text-lg">{job.role}</h2>
                                        <p className="text-gray-600 text-sm">{job.company}</p>
                                    </div>
                                    <div className="w-10 h-10 bg-blue-50 rounded flex items-center justify-center">
                                        <img src="https://internshala.com/static/images/search/placeholder_logo.svg" />
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-1"><MapPin className="w-4 h-4 mr-1" /> {job.location}</div>

                                    {job.jobType === "Internship" ? (
                                        <>
                                        <div className="flex items-center gap-1"><Banknote className="w-4 h-4 mr-1" /> ₹ {job.salary.stipend} / {job.salary.type}</div>
                                        <div className="flex items-center gap-1"><Briefcase className="w-4 h-4 mr-1" /> {job.duration}</div>
                                        </>
                                    ) : (
                                        <>
                                        <div className="flex items-center gap-1"><Banknote className="w-4 h-4 mr-1" /> ₹ {job.salary.min} - {job.salary.max} {job.salary.currency} / {job.salary.type}</div>
                                        <div className="flex items-center gap-1"><Briefcase className="w-4 h-4 mr-1" /> {job.experience}</div>
                                        </>
                                    )}
                                    
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                                    <div className="flex items-center gap-1"><Hourglass className="w-4 h-4 mr-1" /> {job.postedDate}</div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
