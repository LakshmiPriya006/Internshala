'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Link from "next/link";
import { Briefcase, MapPin, Star, FileText } from 'lucide-react';

type Job = {
  _id: string;
  role: string;
  company: string;
  location: string;
  skills: string[];
};

export default function ApplyPage() {
  const { jobId } = useParams();
  const router = useRouter();

  const [job, setJob] = useState<Job | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [experience, setExperience] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(`/api/job/${jobId}`);
      const data = await res.json();
      setJob(data);
    };
    fetchJob();
  }, [jobId]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!coverLetter.trim() || coverLetter.length < 20) {
      alert('Please write a cover letter of at least 20 characters.');
      return;
    }
    
    setLoading(true);
    
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          jobId: Array.isArray(jobId) ? jobId[0] : jobId, 
          coverLetter: coverLetter.trim(), 
          experience: experience.trim() 
        })
      });

      const result = await res.json();

      if (res.ok) {
        alert('Application submitted successfully!');
        router.push('/my-applications');
      } else if (res.status === 409) {
        alert('You have already applied for this position.');
      } else {
        alert(result.error || 'Error submitting application.');
      }
    } catch (error) {
      console.error('Application error:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const CV_TEMPLATES = {
    graduate: `Dynamic, results-oriented graduate with a strong foundation in technology. Recent graduate with hands-on project experience. Seeking opportunities in software development roles. Strong academic background combined with practical experience makes me an ideal candidate for entry-level positions.`,

    professional: `Accomplished professional with proven experience in the industry. Demonstrated success with a track record of delivering exceptional results. Strong analytical skills and leadership qualities make me a valuable asset to any organization.`,

    student: `Motivated student with strong academic performance and leadership qualities. Actively pursuing education while seeking practical experience. Excellent communication skills with enthusiasm for learning and contributing to team success.`,

    transition: `Versatile professional transitioning career focus with diverse experience. Strong adaptability and proven ability to excel in new environments. Committed to leveraging transferable skills for organizational growth.`,

    fresherDeveloper: `Aspiring software developer with strong foundation in coding principles and hands-on experience in academic projects. Skilled in JavaScript, Python, and C++. Passionate about building scalable applications and learning new technologies in a professional setting.`,

    fresherDesigner: `Creative and detail-oriented design enthusiast with knowledge of UI/UX principles, Adobe Suite, and Figma. Strong visual storytelling skills coupled with a keen sense of aesthetics. Eager to contribute fresh ideas to innovative design teams.`,

    fresherMarketer: `Energetic and motivated marketing graduate with understanding of digital marketing, social media strategy, and content creation. Possess strong communication and analytical skills, ready to assist in driving brand growth and customer engagement.`,

    fresherDataAnalyst: `Analytical mindset with proficiency in Excel, SQL, and Python for data analysis. Completed data-driven academic projects with focus on extracting insights and visualizing results. Eager to apply analytical skills in real-world business problems.`,

    fresherContentWriter: `Creative wordsmith with flair for writing blogs, articles, and web content. Strong grammar, research abilities, and storytelling techniques. Open to content-driven roles that challenge and nurture communication skills.`,

    fresherGeneral: `Motivated and quick-learning fresher with a strong academic record and versatile skill set. Known for teamwork, adaptability, and problem-solving abilities. Eager to contribute meaningfully to organizational success in an entry-level position.`
  };

  const generateCVPreview = (jobId: string): string => {
    // You can make this more dynamic based on jobId or user data
    const templates = Object.values(CV_TEMPLATES);
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    return randomTemplate;
  };


  if (!job) return <p className="text-center mt-10">Loading...</p>;

  return (
    <ProtectedRoute requiredRole="user">
      <header className="flex items-center justify-between px-6 py-4 shadow-md">
        <Link href="/">
          <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749545181/Screenshot_2025-06-10_141525_s9ehsl.png" alt="Internshala Logo" className="h-[50px]" />
        </Link>

        <div className="flex items-center space-x-4">
          <Link href="/">
            <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
              Home
            </button>
          </Link>
          <Link href="/">
            <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white" onClick={() => { localStorage.clear(); }}>
              Logout
            </button>
          </Link>
        </div>
      </header>
      <div className="flex justify-center items-center mt-10">
        <div className="bg-white/60 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-[#e6f7fd] text-[#00a5ec] px-3 py-1 rounded-full text-xs font-semibold uppercase">
              {job.role}
            </span>
            <div className="w-10 h-10 bg-blue-50 rounded flex items-center justify-center">
              <img src="https://internshala.com/static/images/search/placeholder_logo.svg" />
            </div>
          </div>
          <h1 className="text-xl font-bold mb-2 text-gray-800">{job.company}</h1>
          <p className="flex items-center text-gray-600 mb-4">
            <MapPin className="w-4 h-4 mr-1" /> {job.location}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {job.skills.map((skill, index) => (
              <span key={index} className="bg-[#e6f7fd] text-[#00a5ec] text-xs px-2 py-1 rounded-full">{skill}</span>
            ))}
          </div>

          <form onSubmit={handleApply} className="flex flex-col space-y-4">
            <textarea
              placeholder="📝 Your creative cover letter..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              className="border border-gray-300 p-3 rounded-md resize-none h-24 focus:ring-2 focus:ring-blue-300"
              required
            />
            <input
              type="text"
              placeholder="🗓️ Your experience (e.g., 2 years in React)"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-300"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#66c9f3] to-[#00a5ec] hover:from-blue-600 hover:to-indigo-700 text-white py-2 rounded-md font-semibold transition duration-200 shadow-md"
              disabled={loading}
            >
              {loading ? '🚀 Applying...' : 'Apply Now'}
            </button>
          </form>
          <div className="bg-gradient-to-b to-[#66c9f3] from-[#e6f7fd] rounded-xl p-4 mt-4">
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="w-4 h-4 text-[black]" />
              <span className="text-gray-700">AI Generated CV Preview</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">
              {generateCVPreview(String(jobId))}
            </p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
