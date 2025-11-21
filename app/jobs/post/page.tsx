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
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.role.trim()) newErrors.role = "Job title is required";
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.startDate) newErrors.startDate = "Start date is required";
    if (!formData.applyBy) newErrors.applyBy = "Application deadline is required";
    if (!formData.skills.trim()) newErrors.skills = "At least one skill is required";
    
    if (formData.jobType === "Job") {
      if (!formData.salary.min || formData.salary.min <= 0) {
        newErrors.salaryMin = "Minimum salary is required";
      }
      if (!formData.salary.max || formData.salary.max <= 0) {
        newErrors.salaryMax = "Maximum salary is required";
      }
      if (formData.salary.min && formData.salary.max && formData.salary.min >= formData.salary.max) {
        newErrors.salaryMax = "Maximum salary must be greater than minimum";
      }
    }
    
    if (formData.jobType === "Internship" && (!formData.salary.stipend || formData.salary.stipend < 0)) {
      newErrors.stipend = "Stipend amount is required";
    }
    
    // Date validations
    if (formData.startDate && formData.applyBy) {
      const startDate = new Date(formData.startDate);
      const applyByDate = new Date(formData.applyBy);
      const today = new Date();
      
      if (applyByDate <= today) {
        newErrors.applyBy = "Application deadline must be in the future";
      }
      if (startDate <= applyByDate) {
        newErrors.startDate = "Start date must be after application deadline";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (name.startsWith("salary.")) {
      const key = name.split(".")[1];
      const numericValue = ["min", "max", "stipend"].includes(key) ? Number(value) : value;
      setFormData({ ...formData, salary: { ...formData.salary, [key]: numericValue } });
      
      // Clear salary-related errors
      if (key === "min" && errors.salaryMin) {
        setErrors(prev => ({ ...prev, salaryMin: '' }));
      }
      if (key === "max" && errors.salaryMax) {
        setErrors(prev => ({ ...prev, salaryMax: '' }));
      }
      if (key === "stipend" && errors.stipend) {
        setErrors(prev => ({ ...prev, stipend: '' }));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Show detailed error message listing all validation errors
      const errorList = Object.values(errors).filter(Boolean);
      alert(`Please fix the following errors:\n\n${errorList.join('\n')}`);
      return;
    }
    
    setIsLoading(true);
    
    try {
      const submitData = {
        ...formData,
        skills: formData.skills.split(",").map(skill => skill.trim()).filter(Boolean),
        postedDate: new Date().toISOString().split('T')[0]
      };
      
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData)
      });
      
      const result = await res.json();
      
      if (res.ok) {
        alert("Job/Internship Posted Successfully!");
        router.push("/employers/allposts");
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (error) {
      console.error("Error posting job:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProtectedRoute requiredRole="employer">
    <div>
      <header className="flex items-center justify-between px-6 py-4 shadow-sm">
        <Link href="/">
          <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" alt="Internshala Logo" className="h-[50px]" />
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
            <label className="text-[#475161] text-[15px] font-medium">Role *</label>
            <input 
              name="role" 
              placeholder="Eg. Senior Developer" 
              value={formData.role} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.role ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.role && <p className="text-red-500 text-sm mt-1 ml-1">{errors.role}</p>}
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Company Name *</label>
            <input 
              name="company" 
              placeholder="Eg. Google" 
              value={formData.company} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.company ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.company && <p className="text-red-500 text-sm mt-1 ml-1">{errors.company}</p>}
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Work Location *</label>
            <input 
              name="location" 
              placeholder="Eg. Hyderabad" 
              value={formData.location} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.location ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.location && <p className="text-red-500 text-sm mt-1 ml-1">{errors.location}</p>}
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
                <label className="text-[#475161] text-[15px] font-medium">Minimum Salary *</label>
                <input 
                  name="salary.min" 
                  type="number" 
                  placeholder="20000" 
                  value={formData.salary.min || ""} 
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.salaryMin ? 'border-red-500' : 'border-[#d1d7e0]'}`}
                />
                {errors.salaryMin && <p className="text-red-500 text-sm mt-1 ml-1">{errors.salaryMin}</p>}
              </div>
              <div>
                <label className="text-[#475161] text-[15px] font-medium">Maximum Salary *</label>
                <input 
                  name="salary.max" 
                  type="number" 
                  placeholder="200000" 
                  value={formData.salary.max || ""} 
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.salaryMax ? 'border-red-500' : 'border-[#d1d7e0]'}`}
                />
                {errors.salaryMax && <p className="text-red-500 text-sm mt-1 ml-1">{errors.salaryMax}</p>}
              </div>
            </div>
          )}

          {formData.jobType === "Internship" && (
            <div>
              <label className="text-[#475161] text-[15px] font-medium">Stipend (For Internship) *</label>
              <input 
                name="salary.stipend" 
                type="number" 
                placeholder="5000" 
                value={formData.salary.stipend || ""} 
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.stipend ? 'border-red-500' : 'border-[#d1d7e0]'}`}
              />
              {errors.stipend && <p className="text-red-500 text-sm mt-1 ml-1">{errors.stipend}</p>}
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
            <label className="text-[#475161] text-[15px] font-medium">Start Date *</label>
            <input 
              name="startDate" 
              type="date"
              value={formData.startDate} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.startDate ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.startDate && <p className="text-red-500 text-sm mt-1 ml-1">{errors.startDate}</p>}
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Apply By *</label>
            <input 
              name="applyBy" 
              type="date"
              value={formData.applyBy} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.applyBy ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.applyBy && <p className="text-red-500 text-sm mt-1 ml-1">{errors.applyBy}</p>}
          </div>

          <div>
            <label className="text-[#475161] text-[15px] font-medium">Skills *</label>
            <input 
              name="skills" 
              placeholder="HTML, CSS, Python (separate with commas)" 
              value={formData.skills} 
              onChange={handleChange} 
              className={`w-full p-3 border rounded-lg text-[15px] m-1 ${errors.skills ? 'border-red-500' : 'border-[#d1d7e0]'}`}
            />
            {errors.skills && <p className="text-red-500 text-sm mt-1 ml-1">{errors.skills}</p>}
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Posting...' : 'Post Job/Internship'}
          </button>
        </form>
      </div>
    </div>
    </ProtectedRoute>
  );
}
