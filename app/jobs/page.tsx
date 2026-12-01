export const dynamic = "force-dynamic";
import { connectToDatabase } from "@/app/lib/db";
import Job from "@/app/lib/models/Job.model";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/options";
import LogoutButton from "../../components/LogoutButton";
import ClientJobsFilter from "@/components/ClientJobsFilter";
import { MapPin, Banknote, Briefcase, Hourglass } from "lucide-react";
import ProfileDropdown from "@/components/ProfileDropdown";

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

export default async function JobsPage({ searchParams }: { searchParams: { location?: string; jobType?: string } }) {
    await connectToDatabase();
    const { location, jobType } = searchParams;
    const session = await getServerSession(authOptions);

    const query: any = {};
    if (location) query.location = location;
    if (jobType) query.jobType = jobType;

    const jobsRaw = await Job.find(query).lean();

    const jobs: JobType[] = jobsRaw.map((job: any) => ({
        _id: job._id.toString(),
        role: job.role,
        company: job.company,
        location: job.location,
        salary: job.salary || {},
        duration: job.duration,
        experience: job.experience,
        startDate: job.startDate,
        applyBy: job.applyBy,
        skills: job.skills,
        jobType: job.jobType,
        postedDate: job.postedDate,
    }));

    const displayLocation = location ? `in ${location}` : '';
    const displayJobType = jobType ? (jobType === 'Internship' ? 'Internships' : 'Jobs') : 'Jobs';

    return (
        <div>
            <header className="flex justify-between items-center p-4 shadow">
                <Link href="/">
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" alt="Internshala Logo" className="h-[50px]" />
                </Link>
                <div className="flex items-center space-x-4">
                    {session ? (
                        <>
                            <ProfileDropdown session={session}/>
                            <LogoutButton />
                        </>
                    ) : (
                        <>
                            <Link href="/login"><button className="border px-4 py-1 rounded">Login</button></Link>
                            <Link href="/register"><button className="bg-[#00a5ec] text-white px-4 py-1 rounded">Register</button></Link>
                        </>
                    )}
                </div>
            </header>

            <div className="p-6">
                <div className="text-sm text-gray-500 flex space-x-2 mb-4">
                    <Link href="/" className="hover:underline">Home</Link>
                    <span>›</span>
                    <Link href="/jobs" className="hover:underline">{displayJobType}</Link>
                    {location && (
                        <>
                            <span>›</span>
                            <span>{`${displayJobType} in ${location}`}</span>
                        </>
                    )}
                </div>
                {(location || jobType) && (
                    <h1 className="text-xl mb-4 text-center">
                        {displayJobType} {location && `in ${location}`}
                    </h1>
                )}
                {!location && !jobType ? (
                    <ClientJobsFilter jobs={jobs} />
                ) : (
                    <div className="grid gap-4 w-full">
                        {jobs.length > 0 ? (
                            jobs.map((job) => (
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
                                                <div className="flex items-center gap-1"><Banknote className="w-4 h-4 mr-1" /> ₹ {job.salary.min} - {job.salary.max} {job.salary.currency}/ {job.salary.type}</div>
                                                <div className="flex items-center gap-1"><Briefcase className="w-4 h-4 mr-1" />{job.experience}</div>
                                            </div>
                                            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                                                <div className="flex items-center gap-1"><Hourglass className="w-4 h-4 mr-1" /> {job.postedDate}</div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <p>No jobs found for the selected criteria.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
