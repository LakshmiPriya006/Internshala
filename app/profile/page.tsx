export const dynamic = "force-dynamic";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/options";
import { Mail, Phone, MapPin, User, Briefcase, GraduationCap, Languages, Target, Heart } from "lucide-react";
import Link from "next/link";
import LogoutButton from "../../components/LogoutButton";

type Education = {
    collegeName: string;
    course: string;
    stream: string;
    startYear: string;
    endYear: string;
};

type CollegeDetails = {
    name: string;
    course: string;
    stream: string;
    startYear: string;
    endYear: string;
};

type SchoolDetails = {
    classLevel: string;
};

type ProfessionalDetails = {
    yearsOfExperience: string;
    education: Education;
};

type UserSession = {
    id: string;
    firstname: string;
    lastname?: string;
    email: string;
    contact: string;
    city: string;
    gender: "female" | "male" | "others";
    languages: string[];
    type: string;
    areaInterest?: string;
    careerInterest?: string[];
    typeOfWork: string;
    preferredLocation: string;
    collegeDetails?: CollegeDetails;
    schoolDetails?: SchoolDetails;
    professionalDetails?: ProfessionalDetails;
    role: "admin" | "user";
};

const CV_TEMPLATES = {
    graduate: `Dynamic, results-oriented {type} with a strong foundation in {areaInterest}. Recent graduate from {collegeName} with a {course} degree in {stream} ({startYear}-{endYear}). Proficient in {languages} and passionate about {careerInterest}. Seeking opportunities in {typeOfWork} roles in {preferredLocation}. Strong academic background combined with practical project experience makes me an ideal candidate for entry-level positions.`,

    professional: `Accomplished {type} with {yearsOfExperience} years of proven experience in {areaInterest}. Graduate of {collegeName} with expertise in {stream} and specialized knowledge in {careerInterest}. Demonstrated success in {typeOfWork} with a track record of delivering exceptional results. Fluent in {languages} and seeking senior-level opportunities in {preferredLocation}.`,

    student: `Motivated {classLevel} student with strong academic performance and leadership qualities. Actively pursuing education while seeking practical experience in {areaInterest}. Excellent communication skills in {languages} with interests in {careerInterest}. Looking for {typeOfWork} opportunities in {preferredLocation} to gain hands-on experience.`,

    transition: `Versatile {type} transitioning career focus with {yearsOfExperience} years of professional experience. Educational background from {collegeName} in {course} - {stream} ({startYear}-{endYear}) combined with diverse skill set in {areaInterest}. Seeking opportunities in {careerInterest} roles in {preferredLocation}.`
};


const generateCV = (user: UserSession): string => {
    let template = CV_TEMPLATES.graduate; 
    if (user.professionalDetails?.yearsOfExperience && parseInt(user.professionalDetails.yearsOfExperience) > 0) {
        template = CV_TEMPLATES.professional;
    } else if (user.schoolDetails) {
        template = CV_TEMPLATES.student;
    } else if (user.type === 'professional') {
        template = CV_TEMPLATES.transition;
    }

    return template
        .replace(/{firstname}/g, user.firstname)
        .replace(/{lastname}/g, user.lastname || '')
        .replace(/{type}/g, user.type)
        .replace(/{areaInterest}/g, user.areaInterest || 'various fields')
        .replace(/{careerInterest}/g, user.careerInterest?.join(', ') || 'professional growth')
        .replace(/{languages}/g, user.languages?.join(', ') || 'multiple languages')
        .replace(/{typeOfWork}/g, user.typeOfWork)
        .replace(/{preferredLocation}/g, user.preferredLocation)
        .replace(/{collegeName}/g, user.collegeDetails?.name || user.professionalDetails?.education.collegeName || 'University')
        .replace(/{course}/g, user.collegeDetails?.course || user.professionalDetails?.education.course || 'Degree')
        .replace(/{stream}/g, user.collegeDetails?.stream || user.professionalDetails?.education.stream || 'Field')
        .replace(/{startYear}/g, user.collegeDetails?.startYear || user.professionalDetails?.education.startYear || '')
        .replace(/{endYear}/g, user.collegeDetails?.endYear || user.professionalDetails?.education.endYear || '')
        .replace(/{yearsOfExperience}/g, user.professionalDetails?.yearsOfExperience || '0')
        .replace(/{classLevel}/g, user.schoolDetails?.classLevel || '12th Grade');
};

export default async function ProfilePage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <p className="text-gray-600 text-center">Please login to view your resume.</p>
                </div>
            </div>
        );
    }

    const user = session.user as UserSession;

    return (
        <>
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
            <div className="min-h-screen bg-gray-50 py-8 px-4">
                <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-[#66d3f5] to-[#00a5ec] text-white p-8">
                        <div className="flex items-center space-x-6">
                            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                                <User className="w-12 h-12 text-white" />
                            </div>
                            <div className="flex-1">
                                <h1 className="text-3xl font-bold mb-2">
                                    {user.firstname} {user.lastname}
                                </h1>
                                <p className="text-blue-100 text-lg font-medium mb-4 capitalize">
                                    {user.type} Profile
                                </p>
                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <Mail className="w-4 h-4" />
                                        <span>{user.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Phone className="w-4 h-4" />
                                        <span>{user.contact}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <MapPin className="w-4 h-4" />
                                        <span>{user.city}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                           
                            <div className="lg:col-span-1 space-y-6">
                                {/* Personal Information */}
                                <div className="bg-gray-50 rounded-lg p-6">
                                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <User className="w-5 h-5 mr-2 text-[#66d3f5]" />
                                        Personal Information
                                    </h2>
                                    <div className="space-y-3 text-sm">
                                        <div>
                                            <span className="font-medium text-gray-600">Gender:</span>
                                            <span className="ml-2 capitalize">{user.gender}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Preferred Location:</span>
                                            <span className="ml-2">{user.preferredLocation.charAt(0).toUpperCase() + user.preferredLocation.slice(1)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Languages */}
                                {user.languages && user.languages.length > 0 && (
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                            <Languages className="w-5 h-5 mr-2 text-[#66d3f5]" />
                                            Languages
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                            {user.languages.map((language, index) => (
                                                <span
                                                    key={index}
                                                    className="bg-[#cceffc] text-[#00a5ec] px-3 py-1 rounded-full text-sm font-medium"
                                                >
                                                    {language.charAt(0).toUpperCase() + language.slice(1)}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Interests */}
                                <div className="bg-gray-50 rounded-lg p-6">
                                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <Heart className="w-5 h-5 mr-2 text-[#66d3f5]" />
                                        Interests & Preferences
                                    </h2>
                                    <div className="space-y-3 text-sm">
                                        {user.areaInterest && (
                                            <div>
                                                <span className="font-medium text-gray-600">Area of Interest:</span>
                                                <p className="mt-1">{user.areaInterest}</p>
                                            </div>
                                        )}
                                        {user.careerInterest && user.careerInterest.length > 0 && (
                                            <div>
                                                <span className="font-medium text-gray-600">Career Interests:</span>
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {user.careerInterest.map((interest, index) => (
                                                        <span
                                                            key={index}
                                                            className="bg-[#cceffc] text-[#00a5ec] px-3 py-1 rounded-xl text-xs font-medium"
                                                        >
                                                            {interest.charAt(0).toUpperCase() + interest.slice(1)}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        <div>
                                            <span className="font-medium text-gray-600">Type of Work:</span>
                                            <p className="mt-1">{user.typeOfWork.charAt(0).toUpperCase() + user.typeOfWork.slice(1)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-2 space-y-6">
                                {user.professionalDetails && (
                                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                                        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center border-b border-gray-200 pb-2">
                                            <Briefcase className="w-6 h-6 mr-2 text-[#66d3f5]" />
                                            Professional Experience
                                        </h2>
                                        <div className="bg-blue-50 rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-semibold text-gray-800">Professional</h3>
                                                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                                    {user.professionalDetails.yearsOfExperience} years experience
                                                </span>
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                <p><strong>Education:</strong> {user.professionalDetails.education.course} in {user.professionalDetails.education.stream}</p>
                                                <p><strong>Institution:</strong> {user.professionalDetails.education.collegeName}</p>
                                                <p><strong>Duration:</strong> {user.professionalDetails.education.startYear} - {user.professionalDetails.education.endYear}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-white border border-gray-200 rounded-lg p-6">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center border-b border-gray-200 pb-2">
                                        <GraduationCap className="w-6 h-6 mr-2 text-[#66d3f5]" />
                                        Education
                                    </h2>
                                    <div className="space-y-4">
                                        {user.collegeDetails && (
                                            <div className="bg-gradient-to-r from-[#e0f7fb] to-[#f0fbfe] rounded-lg p-4 border-l-4 border-[#00a5ec]">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h3 className="font-semibold text-gray-800">College Education</h3>
                                                    <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                                                        {user.collegeDetails.startYear} - {user.collegeDetails.endYear}
                                                    </span>
                                                </div>
                                                <p className="font-medium text-gray-700">{user.collegeDetails.course.charAt(0).toUpperCase() + user.collegeDetails.course.slice(1)} in {user.collegeDetails.stream}</p>
                                                <p className="text-sm text-gray-600">{user.collegeDetails.name}</p>
                                            </div>
                                        )}

                                        {user.schoolDetails && (
                                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
                                                <h3 className="font-semibold text-gray-800 mb-2">School Education</h3>
                                                <p className="text-gray-700">
                                                    <strong>Class Level:</strong> {user.schoolDetails.classLevel}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white border border-gray-200 rounded-lg p-6">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center border-b border-gray-200 pb-2">
                                        <Target className="w-6 h-6 mr-2 text-[#66d3f5]" />
                                        Professional Summary
                                    </h2>
                                    <div className="bg-gradient-to-r from-[#e0f7fb] to-[#f0fbfe] rounded-lg p-4 border-l-4 border-[#00a5ec]">
                                        <p className="text-gray-700 leading-relaxed">
                                            {generateCV(user)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="bg-gray-100 px-8 py-4 text-center">
                        <p className="text-sm text-gray-600">
                            Resume generated on {new Date().toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}