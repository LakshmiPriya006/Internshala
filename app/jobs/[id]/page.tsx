import { connectToDatabase } from "@/app/lib/db";
import Job from "@/app/lib/models/Job.model";
import { MapPin, PlayCircleIcon, Banknote, Briefcase, Hourglass } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import LogoutButton from "@/app/employers/logout/page";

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
}

export default async function JobDetailsPage({ params }: { params: { id: string } }) {
    await connectToDatabase(); 
    const job = await Job.findById(params.id).lean() as JobType | null;
    const session = await getServerSession(authOptions);

    if (!job) return <div>Job not found</div>;

    return (
        <div>
            <header className="flex items-center justify-between px-6 py-4 shadow-md">
                <Link href="/">
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749545181/Screenshot_2025-06-10_141525_s9ehsl.png" className="h-[50px]" />
                </Link>

                <div className="flex items-center space-x-4">
                    {session ? (
                        <>
                            <div className="w-8 h-8 flex items-center justify-center bg-[#00a5ec] text-white rounded-full text-sm uppercase">
                                {session.user?.email?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <Link href="/">
                                <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                                    Home
                                </button>
                            </Link>
                            <LogoutButton />
                        </>
                    ) : (
                        <>
                            <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                                Login
                            </button>
                            <button className="bg-[#00a5ec] text-white px-4 py-1 rounded hover:bg-[white] hover:text-[#00a5ec] hover:border hover:border-[#0088c7]">
                                Register
                            </button>
                            <a href="#" className="text-[#00a5ec] font-medium hover:underline border-l border-[#82807f] pl-4">For employers ➔</a>
                        </>
                    )}
                </div>
            </header>
            <h1 className="text-[30px] font-bold text-center p-10 px-16">{job.role} <span>
                {job.jobType === "Job" ? "Fresher Job" : "Internship"}
            </span></h1>
            <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg space-y-4 border border-gray-200">
                <h1 className="text-xl font-medium mb-1">{job.role}</h1>
                <p className="text-gray-400 font-medium text-[14px]">{job.company}</p>
                <div className="flex items-center text-sm text-gray-500 mt-2">
                    <MapPin className="w-4 h-4 mr-1" /><span className="text-black">{Array.isArray(job.location) ? job.location.join(", ") : job.location}</span>
                </div>

                <div className="flex space-x-6 text-sm text-gray-500">
                    <div>
                        <div className="flex items-center text-sm text-gray-500 mt-2">
                            <PlayCircleIcon className="w-4 h-4 mr-1" />
                            <span>START DATE </span>
                        </div>
                        {job.startDate}
                    </div>

                    {job.jobType === "Job" ? (
                        <>  <div>
                            <div className="flex items-center text-sm text-gray-500 mt-2">
                                <Banknote className="w-4 h-4 mr-1" />
                                <span>CTC (ANNUAL)</span>
                            </div>
                            ₹{job.salary.min?.toLocaleString()} - ₹{job.salary.max?.toLocaleString()}
                        </div>
                            <div>
                                <div className="flex items-center text-sm text-gray-500 mt-2">
                                    <Briefcase className="w-4 h-4 mr-1" />
                                    <span>EXPERIENCE</span>
                                </div>
                                {job.experience}(s)
                            </div>
                        </>
                    ) : (
                        <>  <div>
                            <div className="flex items-center text-sm text-gray-500 mt-2">
                                <Banknote className="w-4 h-4 mr-1" />
                                <span>STIPEND</span>
                            </div>
                            ₹{job.salary.stipend?.toLocaleString()}
                        </div>
                            <div>
                                <div className="flex items-center text-sm text-gray-500 mt-2">
                                    <Briefcase className="w-4 h-4 mr-1" />
                                    <span>DURATION</span>
                                </div>
                                {job.duration}
                            </div>
                        </>
                    )}
                    <div>
                        <div className="flex items-center text-sm text-gray-500 mt-2">
                            <Hourglass className="w-4 h-4 mr-1" />
                            <span>APPLY BY</span>
                        </div>
                        {job.applyBy}
                    </div>
                </div>

                <div className="flex space-x-2 mt-4">
                    <span className="bg-gray-200 text-gray-800 px-4 py-1 rounded-full text-xs">
                        {job.jobType === "Job" ? "Fresher Job" : "Internship"}
                    </span>
                </div>
                <div className="flex justify-end">
                    <Link href={`/apply/${job._id}`}>
                    <button className="bg-[#00a5ec] text-white px-4 py-2 rounded hover:bg-[white] hover:text-[#00a5ec] hover:border hover:border-[#0088c7]">Apply Now</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
