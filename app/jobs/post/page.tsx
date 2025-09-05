"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoutButton from "@/app/employers/logout/page";
import ProtectedRoute from '@/components/ProtectedRoute';

const initialFormData = {
  role: "",
  company: "",
  location: "",
  salary: {
    stipend: undefined,
    min: undefined,
    max: undefined,
    currency: "",
    type: ""
  },
  duration: "",
  experience: "",
  startDate: "",
  applyBy: "",
  skills: "",
  jobType: "Job",
  postedDate: ""
};

export default function PostJobPage() {
  const [formData, setFormData] = useState(initialFormData);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.startsWith("salary.")) {
      const key = name.split(".")[1];
      const numericValue = ["min", "max", "stipend"].includes(key) ? Number(value) : value;
      setFormData({ ...formData, salary: { ...formData.salary, [key]: numericValue } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          skills: formData.skills.split(", ").map(skill => skill.trim()) // convert to array
        })
      });
      console.log(res);
      if (res.ok) {
        alert("Job/Internship Posted Successfully");
        router.push("/employers/allposts");
      } else {
        console.error("Failed to post job");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <ProtectedRoute requiredRole="employer">
    <div>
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
          <LogoutButton />
        </div>
      </header>
      <h2 className="text-[30px] font-bold mb-4 text-center mt-8">Post a Job / Internship</h2>
      <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-[#d1d7e0] mt-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[#475161] text-[15px] font-medium">Role</label>
            <input name="role" placeholder="Eg. Senior Developer" value={formData.role} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Company Name</label>
            <input name="company" placeholder="Eg. Google" value={formData.company} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Work Location</label>
            <input name="location" placeholder="Eg. Hyderabad" value={formData.location} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Job Type</label>
            <select name="jobType" value={formData.jobType} onChange={handleChange}
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1">
              <option value="Job">Job</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {formData.jobType === "Job" && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[#475161] text-[15px] font-medium" >Minimum Salary</label>
                <input name="salary.min" type="number" placeholder="20000" value={formData.salary.min || ""} onChange={handleChange}
                  className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
              </div>
              <div>
                <label className="text-[#475161] text-[15px] font-medium">Maximum Salary</label>
                <input name="salary.max" type="number" placeholder="200000" value={formData.salary.max || ""} onChange={handleChange}
                  className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
              </div>
            </div>
          )}

          {formData.jobType === "Internship" && (
            <div>
              <label className="text-[#475161] text-[15px] font-medium">Stipend (For Internship)</label>
              <input name="salary.stipend" type="number" placeholder="5000" value={formData.salary.stipend || ""} onChange={handleChange}
                className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
            </div>
          )}

          <div>
            <label className="text-[#475161] text-[15px] font-medium" >Currency Type</label>
            <input name="salary.currency" placeholder="INR (symbol: ₹)" value={formData.salary.currency} onChange={handleChange}
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          {formData.jobType === "Job" && (
            <div>
              <label className="text-[#475161] text-[15px] font-medium" >Salary Type ( Monthly / Yearly )</label>
              <input name="salary.type" placeholder="month / year" value={formData.salary.type} onChange={handleChange}
                className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
            </div>
          )}

          {formData.jobType === "Internship" && (
            <div>
              <label className="text-[#475161] text-[15px] font-medium" >Duration (For Internship)</label>
              <input name="duration" placeholder="0 month(s)" value={formData.duration} onChange={handleChange}
                className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
            </div>
          )}
          {formData.jobType === "Job" && (
            <div>
              <label className="text-[#475161] text-[15px] font-medium" >Experience (In Years)</label>
              <input name="experience" placeholder="0 year(s)" value={formData.experience} onChange={handleChange}
                className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
            </div>
          )}

          <div>
            <label className="text-[#475161] text-[15px] font-medium" >Start Date</label>
            <input name="startDate" placeholder="Immediately" value={formData.startDate} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium" >Apply By</label>
            <input name="applyBy" placeholder="2025-06-10" value={formData.applyBy} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium" >Skills</label>
            <input name="skills" placeholder="HTML, CSS, Python" value={formData.skills} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium" >Posted Date</label>
            <input name="postedDate" placeholder="2025-06-10" value={formData.postedDate} onChange={handleChange} required
              className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
          </div>

          <button type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition">
            Post Job
          </button>
        </form>
      </div>
    </div>
    </ProtectedRoute>
  );
}
